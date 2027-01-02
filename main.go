// Duskgreen: a small online town you run yourself.
package main

import (
	"bytes"
	"compress/gzip"
	"context"
	"crypto/ed25519"
	"crypto/rand"
	"crypto/sha256"
	"crypto/tls"
	"embed"
	"encoding/hex"
	"encoding/json"
	"flag"
	"fmt"
	"html"
	"io"
	"io/fs"
	"log"
	"net"
	"net/http"
	"net/smtp"
	"net/url"
	"os"
	"os/signal"
	"path"
	"path/filepath"
	"strings"
	"sync"
	"sync/atomic"
	"syscall"
	"time"

	"duskgreen/push"
	"duskgreen/town"
	"duskgreen/ws"
)

//go:embed web/dist
var web embed.FS

var version = "dev"

type server struct {
	t      *town.Town
	proxy  bool
	domain string
	here   atomic.Int64
	name   atomic.Value
	perIP  int
	mu     sync.Mutex
	ips    map[string]int
	total  int
	max    int
	files  map[string]*asset

	ask     chan string // towns to look at
	told    map[string]time.Time
	listLAN bool
}

type asset struct {
	b, gz []byte
	typ   string
	tag   string
}

func main() {
	addr := flag.String("addr", ":8420", "address to listen on")
	data := flag.String("data", "duskgreen-data", "folder where the town is kept")
	name := flag.String("name", "", "name of the town (can be changed later, inside)")
	cert := flag.String("cert", "", "TLS certificate file (needed for voice unless a proxy adds HTTPS)")
	key := flag.String("key", "", "TLS key file")
	proxy := flag.Bool("proxy", false, "trust X-Forwarded-For and X-Forwarded-Host from a proxy in front")
	domain := flag.String("domain", "", "only accept sign-ins for this host name, such as town.example.org")
	perIP := flag.Int("per-ip", 12, "most connections from one address")
	max := flag.Int("max", 500, "most people here at once")
	listLan := flag.Bool("list-lan", false, "let the list of towns include private addresses (for trying it at home)")
	capts := flag.String("captions", "", "speech program for live captions, such as whisper.cpp's server at http://127.0.0.1:8080/inference")
	modelMB := flag.Int("model-mb", 16, "biggest model a person may bring, in megabytes; 0 turns own models off")
	modelSpace := flag.Int("model-space-mb", 2048, "room for everybody's models together, in megabytes")
	hook := flag.String("alert-webhook", "", "address to tell when a report is waiting and no host or helper is in town (Discord, Slack and similar webhooks)")
	mailTo := flag.String("alert-mail-to", "", "email address to tell when a report is waiting; needs -smtp")
	mailFrom := flag.String("alert-mail-from", "", "address the alert emails come from; the same as -alert-mail-to if empty")
	smtpAt := flag.String("smtp", "", "mail server for alert emails, as host:port; its name and password are read from DUSKGREEN_SMTP_USER and DUSKGREEN_SMTP_PASS")
	ver := flag.Bool("version", false, "print the version")
	flag.Parse()
	if *ver {
		fmt.Println("duskgreen", version)
		return
	}
	d := disk{*data}
	if err := os.MkdirAll(*data, 0o700); err != nil {
		log.Fatal(err)
	}
	lk, err := lock(*data)
	if err != nil {
		log.Fatalf("Another Duskgreen is already using %s.", *data)
	}
	defer lk.Close()
	t, err := town.New(d, time.Now)
	if err != nil {
		log.Fatal(err)
	}
	if *name != "" {
		t.St.Name = *name
	}
	if al := (&alerts{hook: *hook, smtp: *smtpAt, user: os.Getenv("DUSKGREEN_SMTP_USER"), pass: os.Getenv("DUSKGREEN_SMTP_PASS"), from: *mailFrom, to: *mailTo, every: 2 * time.Minute, send: smtp.SendMail, client: &http.Client{Timeout: 15 * time.Second}}); al.on() {
		if al.from == "" {
			al.from = al.to
		}
		t.Alert = al.tell
	}
	s := &server{t: t, proxy: *proxy, domain: *domain, perIP: *perIP, max: *max, ips: map[string]int{}, ask: make(chan string, 64), told: map[string]time.Time{}, listLAN: *listLan}
	t.Meet = func(u string) bool {
		select {
		case s.ask <- u:
			return true
		default:
			return false
		}
	}
	s.name.Store(t.St.Name)
	s.loadFiles()
	if k, err := push.LoadKey(filepath.Join(*data, "push.pem")); err != nil {
		log.Printf("notifications are off: %v", err)
	} else {
		s.notifications(k)
	}

	if *capts != "" {
		if err := s.captions(*capts); err != nil {
			log.Fatal(err)
		}
	}

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()
	townDone := make(chan struct{})
	go func() { t.Run(ctx); close(townDone) }()
	go func() {
		for {
			if err := d.backup(time.Now()); err != nil {
				log.Printf("backup failed: %v", err)
			}
			t.Do(func() { s.name.Store(t.St.Name) })
			select {
			case <-time.After(time.Minute):
			case <-ctx.Done():
				return
			}
		}
	}()

	go s.watchGates(ctx)
	go s.watchTowns(ctx)
	mux := http.NewServeMux()
	mux.HandleFunc("/ws", s.socket)
	mux.HandleFunc("/status", s.status)
	mux.HandleFunc("/towns", s.townList)
	if *modelMB > 0 {
		if err := s.models(ctx, mux, filepath.Join(*data, "models"), *modelMB, *modelSpace); err != nil {
			log.Fatal(err)
		}
	}
	mux.HandleFunc("/", s.file)
	hs := &http.Server{Addr: *addr, Handler: mux, ReadHeaderTimeout: 10 * time.Second, IdleTimeout: 2 * time.Minute, MaxHeaderBytes: 16 << 10,
		ErrorLog: log.New(quiet{}, "", 0)}
	ln, err := net.Listen("tcp", *addr)
	if err != nil {
		log.Fatal(err)
	}
	scheme := "http"
	if *cert != "" {
		scheme = "https"
		hs.TLSConfig = &tls.Config{MinVersion: tls.VersionTLS12, NextProtos: []string{"http/1.1"}, GetCertificate: reloading(*cert, *key)}
		if _, err := hs.TLSConfig.GetCertificate(nil); err != nil {
			log.Fatal(err)
		}
		ln = tls.NewListener(ln, hs.TLSConfig)
	}
	_, port, _ := net.SplitHostPort(ln.Addr().String())
	fmt.Printf("\n  %s is open.\n\n  On this computer:   %s://localhost:%s\n", t.St.Name, scheme, port)
	for _, ip := range lan() {
		fmt.Printf("  On your network:    %s://%s:%s\n", scheme, ip, port)
	}
	fmt.Printf("\n  To become the host, go in, open You, choose Host, and enter this code:  %s\n\n", t.HostCode)

	go func() {
		<-ctx.Done()
		<-townDone
		c, cancel := context.WithTimeout(context.Background(), 3*time.Second)
		defer cancel()
		hs.Shutdown(c)
	}()
	if err := hs.Serve(ln); err != http.ErrServerClosed {
		log.Fatal(err)
	}
	fmt.Println("Everything is saved. Goodnight.")
}

type quiet struct{}

func (quiet) Write(b []byte) (int, error) { return len(b), nil }

func reloading(cert, key string) func(*tls.ClientHelloInfo) (*tls.Certificate, error) {
	var mu sync.Mutex
	var cur *tls.Certificate
	var at time.Time
	return func(*tls.ClientHelloInfo) (*tls.Certificate, error) {
		mu.Lock()
		defer mu.Unlock()
		if cur == nil || time.Since(at) > time.Hour {
			c, err := tls.LoadX509KeyPair(cert, key)
			if err != nil && cur == nil {
				return nil, err
			}
			if err == nil {
				cur = &c
			}
			at = time.Now()
		}
		return cur, nil
	}
}

func lan() []string {
	var out []string
	as, _ := net.InterfaceAddrs()
	for _, a := range as {
		if n, ok := a.(*net.IPNet); ok && n.IP.IsPrivate() && n.IP.To4() != nil {
			out = append(out, n.IP.String())
		}
	}
	return out
}

// ---- files ----

func (s *server) loadFiles() {
	s.files = map[string]*asset{}
	types := map[string]string{".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
		".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json", ".txt": "text/plain; charset=utf-8"}
	fs.WalkDir(web, "web/dist", func(p string, e fs.DirEntry, err error) error {
		if err != nil || e.IsDir() {
			return err
		}
		b, _ := web.ReadFile(p)
		a := &asset{b: b, typ: types[path.Ext(p)]}
		h := sha256.Sum256(b)
		a.tag = `"` + hex.EncodeToString(h[:8]) + `"`
		if path.Ext(p) != ".woff2" && path.Ext(p) != ".png" {
			var z bytes.Buffer
			w, _ := gzip.NewWriterLevel(&z, 9)
			w.Write(b)
			w.Close()
			a.gz = z.Bytes()
		}
		s.files[strings.TrimPrefix(p, "web/dist/")] = a
		return nil
	})
}

func (s *server) file(w http.ResponseWriter, r *http.Request) {
	if r.Method != "GET" && r.Method != "HEAD" {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	p := strings.TrimPrefix(r.URL.Path, "/")
	if p == "" {
		p = "index.html"
	}
	a := s.files[p]
	if a == nil {
		http.NotFound(w, r)
		return
	}
	h := w.Header()
	h.Set("Content-Type", a.typ)
	h.Set("X-Content-Type-Options", "nosniff")
	h.Set("Referrer-Policy", "no-referrer")
	h.Set("Permissions-Policy", "camera=(), geolocation=(), microphone=(self)")
	h.Set("Content-Security-Policy", "default-src 'none'; script-src 'self' blob: 'wasm-unsafe-eval'; worker-src 'self' blob:; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self' ws: wss: blob: data:; manifest-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'")
	h.Set("Cache-Control", "no-cache")
	if p == "index.html" || p == "app.webmanifest" { // the town's own name in the title, link previews and home screen
		name := html.EscapeString(s.name.Load().(string))
		if p != "index.html" {
			j, _ := json.Marshal(s.name.Load())
			name = strings.Trim(string(j), `"`)
		}
		b := bytes.ReplaceAll(a.b, []byte("{{TOWN}}"), []byte(name))
		http.ServeContent(w, r, "", time.Time{}, bytes.NewReader(b))
		return
	}
	h.Set("ETag", a.tag)
	h.Set("Vary", "Accept-Encoding")
	if r.Header.Get("If-None-Match") == a.tag {
		w.WriteHeader(http.StatusNotModified)
		return
	}
	b := a.b
	if a.gz != nil && strings.Contains(r.Header.Get("Accept-Encoding"), "gzip") {
		h.Set("Content-Encoding", "gzip")
		b = a.gz
	}
	h.Set("Content-Length", fmt.Sprint(len(b)))
	if r.Method == "GET" {
		w.Write(b)
	}
}

// watchGates asks the towns this host linked to how many people are there.
func (s *server) watchGates(ctx context.Context) {
	cl := &http.Client{Timeout: 6 * time.Second, CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	for {
		var urls []string
		s.t.Wait(func() {
			for _, g := range s.t.St.Gates {
				urls = append(urls, g.URL)
			}
		})
		for _, u := range urls {
			var v struct {
				Name    string `json:"name"`
				Here    int    `json:"here"`
				Version string `json:"version"`
			}
			up := false
			if req, err := http.NewRequestWithContext(ctx, "GET", u+"status", nil); err == nil {
				if r, err := cl.Do(req); err == nil {
					up = r.StatusCode == 200 && json.NewDecoder(io.LimitReader(r.Body, 4096)).Decode(&v) == nil && v.Version != ""
					r.Body.Close()
				}
			}
			s.t.Do(func() { s.t.GateNews(u, v.Name, v.Here, up) })
		}
		select {
		case <-time.After(20 * time.Second):
		case <-ctx.Done():
			return
		}
	}
}

// notifications sends from a queue, so a slow push service never holds up the
// town. If the queue is full the news is dropped: late news is not worth having.
func (s *server) notifications(k *push.Key) {
	type job struct {
		h   string
		sub town.Sub
		msg []byte
	}
	q := make(chan job, 1000)
	subject := "https://github.com/lostfile1/duskgreen"
	if s.domain != "" {
		subject = "https://" + s.domain
	}
	s.t.VAPID = k.Public
	s.t.CheckSub = func(x town.Sub) bool { return push.Allowed(x.E) && push.ValidKeys(x.P, x.A) }
	s.t.Push = func(h string, x town.Sub, msg []byte) {
		select {
		case q <- job{h, x, msg}:
		default:
		}
	}
	for range 4 {
		go func() {
			for j := range q {
				gone, err := k.Send(context.Background(), j.sub.E, j.sub.P, j.sub.A, subject, j.msg)
				if gone {
					s.t.Do(func() { s.t.DropSub(j.h, j.sub.E) })
				} else if err != nil {
					log.Printf("a notification was not delivered: %v", err)
				}
			}
		}()
	}
}

func (s *server) status(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "no-store")
	v := map[string]any{"name": s.name.Load(), "here": s.here.Load(), "version": version}
	s.t.Wait(func() {
		if s.t.St.Listed {
			v["listed"], v["url"], v["about"] = true, s.t.St.URL, s.t.St.About
		}
	})
	json.NewEncoder(w).Encode(v)
}

// ---- people ----

type peer struct {
	c    *ws.Conn
	q    chan ws.Out
	over chan string
	once sync.Once
}

func (p *peer) Send(b []byte, bin bool) bool {
	if bin && len(p.q) > cap(p.q)/2 {
		return true // positions and voice are only worth having fresh
	}
	select {
	case p.q <- ws.Out{B: b, Bin: bin}:
		return true
	default:
		return false
	}
}

func (p *peer) Kick(why string) { p.once.Do(func() { p.over <- why }) }

func (p *peer) writer() {
	defer p.c.Close()
	ping := time.NewTicker(20 * time.Second)
	defer ping.Stop()
	batch := make([]ws.Out, 0, 64)
	drain := func() {
		for len(batch) < 64 {
			select {
			case m := <-p.q:
				batch = append(batch, m)
			default:
				return
			}
		}
	}
	for {
		batch = batch[:0]
		select {
		case m := <-p.q:
			batch = append(batch, m)
			drain()
			if p.c.WriteAll(batch) != nil {
				return
			}
		case <-ping.C:
			if p.c.Ping() != nil {
				return
			}
		case why := <-p.over:
			drain()
			if why != "" {
				b, _ := json.Marshal(map[string]string{"t": "bye", "m": why})
				batch = append(batch, ws.Out{B: b})
			}
			p.c.WriteAll(batch)
			return
		}
	}
}

func (s *server) ip(r *http.Request) string {
	if s.proxy {
		if f := r.Header.Get("X-Forwarded-For"); f != "" {
			parts := strings.Split(f, ",") // the last entry is the one our own proxy wrote
			return strings.TrimSpace(parts[len(parts)-1])
		}
	}
	h, _, _ := net.SplitHostPort(r.RemoteAddr)
	return h
}

func (s *server) origin(r *http.Request) (string, bool) {
	u, err := url.Parse(r.Header.Get("Origin"))
	if err != nil || u.Host == "" {
		return "", false
	}
	if s.domain != "" {
		return u.Host, strings.EqualFold(u.Hostname(), s.domain)
	}
	if strings.EqualFold(u.Host, r.Host) {
		return u.Host, true
	}
	return u.Host, s.proxy && strings.EqualFold(u.Host, r.Header.Get("X-Forwarded-Host"))
}

func (s *server) enter(ip string) string {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.total >= s.max {
		return "The town is full right now. Try again in a few minutes."
	}
	if s.ips[ip] >= s.perIP {
		return "Too many windows are open from your connection."
	}
	s.ips[ip]++
	s.total++
	return ""
}

func (s *server) exit(ip string) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.total--
	if s.ips[ip]--; s.ips[ip] <= 0 {
		delete(s.ips, ip)
	}
}

func (s *server) socket(w http.ResponseWriter, r *http.Request) {
	host, good := s.origin(r)
	if !good {
		http.Error(w, "wrong origin", http.StatusForbidden)
		return
	}
	c, err := ws.Upgrade(w, r, 128<<10)
	if err != nil {
		return
	}
	p := &peer{c: c, q: make(chan ws.Out, 512), over: make(chan string, 1)}
	go p.writer()
	bye := func(m string) { p.Kick(m) }
	ip := s.ip(r)
	if why := s.enter(ip); why != "" {
		bye(why)
		return
	}
	defer s.exit(ip)
	nb := make([]byte, 16)
	rand.Read(nb)
	nonce := hex.EncodeToString(nb)
	var wall, rules string
	s.t.Wait(func() { wall, rules = s.t.Peek(), s.t.St.Rules })
	hello, _ := json.Marshal(map[string]any{"t": "hello", "nonce": nonce, "town": s.name.Load(), "here": s.here.Load(), "wall": wall, "rules": rules, "v": version})
	p.Send(hello, false)

	b, bin, err := c.Read(20 * time.Second)
	var j struct {
		T, Key, Sig, Name, Invite string
		Look                      town.Look
		Pass                      *town.Signed
		At                        int
		Keep                      bool
		Spot                      []float64
	}
	if err != nil || bin || json.Unmarshal(b, &j) != nil || j.T != "enter" {
		bye("That did not look like a Duskgreen client.")
		return
	}
	pub, e1 := hex.DecodeString(j.Key)
	sig, e2 := hex.DecodeString(j.Sig)
	if e1 != nil || e2 != nil || len(pub) != ed25519.PublicKeySize || !ed25519.Verify(pub, []byte("duskgreen|"+host+"|"+nonce), sig) {
		bye("Your key did not match.")
		return
	}
	var me *town.Client
	var why string
	s.t.Wait(func() {
		me, why = s.t.Join(p, town.JoinReq{Key: hex.EncodeToString(pub), Name: j.Name, Look: j.Look, Invite: j.Invite, Keep: j.Keep, At: j.At, Spot: j.Spot, IP: ip, Host: host, Pass: j.Pass})
	})
	if me == nil {
		if why == "" {
			why = "The town is restarting."
		}
		bye(why)
		return
	}
	s.here.Add(1)
	defer s.here.Add(-1)
	defer s.t.Wait(func() { s.t.Leave(me) })
	defer p.Kick("")
	for {
		b, bin, err := c.Read(70 * time.Second)
		if err != nil {
			return
		}
		s.t.Do(func() { s.t.Handle(me, b, bin) })
	}
}
