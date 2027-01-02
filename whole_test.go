package main

import (
	"bufio"
	"bytes"
	"crypto/ed25519"
	"encoding/binary"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"io"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"runtime"
	"strings"
	"testing"
	"time"
)

// The real program, from the outside, on whatever system this is: start it,
// come in, take a home, pull the plug, start it again, and look for the home.

type prog struct {
	cmd  *exec.Cmd
	port string
	code string
}

func start(t *testing.T, bin, data string) *prog {
	t.Helper()
	c := exec.Command(bin, "-addr", "127.0.0.1:0", "-data", data, "-name", "Test town")
	out, err := c.StdoutPipe()
	if err != nil {
		t.Fatal(err)
	}
	var errs bytes.Buffer
	c.Stderr = &errs
	if err := c.Start(); err != nil {
		t.Fatal(err)
	}
	p := &prog{cmd: c}
	lines := make(chan string, 100)
	go func() {
		s := bufio.NewScanner(out)
		for s.Scan() {
			lines <- s.Text()
		}
		close(lines)
	}()
	limit := time.After(20 * time.Second)
	for p.code == "" {
		select {
		case l, ok := <-lines:
			if !ok {
				c.Wait()
				t.Fatalf("it did not start: %s", errs.String())
			}
			if m := regexp.MustCompile(`localhost:(\d+)`).FindStringSubmatch(l); m != nil {
				p.port = m[1]
			}
			if _, x, ok := strings.Cut(l, "enter this code:"); ok {
				p.code = strings.TrimSpace(x)
			}
		case <-limit:
			c.Process.Kill()
			t.Fatal("it took too long to start")
		}
	}
	go func() {
		for range lines {
		}
	}()
	t.Cleanup(func() { c.Process.Kill(); c.Wait() })
	return p
}

type visitor struct {
	c net.Conn
	r *bufio.Reader
}

func (v *visitor) send(op byte, b []byte) {
	h := []byte{0x80 | op}
	if len(b) < 126 {
		h = append(h, 0x80|byte(len(b)))
	} else {
		h = binary.BigEndian.AppendUint16(append(h, 0x80|126), uint16(len(b)))
	}
	v.c.Write(append(append(h, 0, 0, 0, 0), b...))
}

// until reads messages until one of kind t, then returns it.
func (v *visitor) until(t *testing.T, kind string) map[string]any {
	t.Helper()
	v.c.SetReadDeadline(time.Now().Add(15 * time.Second))
	for {
		var h [2]byte
		if _, err := io.ReadFull(v.r, h[:]); err != nil {
			t.Fatalf("waiting for %s: %v", kind, err)
		}
		n := int(h[1] & 127)
		if n == 126 {
			var b [2]byte
			io.ReadFull(v.r, b[:])
			n = int(binary.BigEndian.Uint16(b[:]))
		} else if n == 127 {
			var b [8]byte
			io.ReadFull(v.r, b[:])
			n = int(binary.BigEndian.Uint64(b[:]))
		}
		b := make([]byte, n)
		if _, err := io.ReadFull(v.r, b); err != nil {
			t.Fatal(err)
		}
		var m map[string]any
		if h[0]&15 == 1 && json.Unmarshal(b, &m) == nil {
			if m["t"] == kind {
				return m
			}
			if m["t"] == "bye" {
				t.Fatal("sent away: ", m["m"])
			}
		}
	}
}

func visit(t *testing.T, port string, key ed25519.PrivateKey) *visitor {
	t.Helper()
	host := "127.0.0.1:" + port
	c, err := net.Dial("tcp", host)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { c.Close() })
	v := &visitor{c, bufio.NewReader(c)}
	fmt.Fprintf(c, "GET /ws HTTP/1.1\r\nHost: %s\r\nOrigin: http://%s\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Version: 13\r\nSec-WebSocket-Key: AAAAAAAAAAAAAAAAAAAAAA==\r\n\r\n", host, host)
	for {
		l, err := v.r.ReadString('\n')
		if err != nil {
			t.Fatal(err)
		}
		if l == "\r\n" {
			break
		}
	}
	nonce := v.until(t, "hello")["nonce"].(string)
	m, _ := json.Marshal(map[string]any{"t": "enter", "key": hex.EncodeToString(key.Public().(ed25519.PublicKey)), "name": "Tess", "look": make([]int, 10),
		"sig": hex.EncodeToString(ed25519.Sign(key, []byte("duskgreen|"+host+"|"+nonce)))})
	v.send(1, m)
	return v
}

func TestWholeProgram(t *testing.T) {
	bin := filepath.Join(t.TempDir(), "duskgreen")
	if runtime.GOOS == "windows" {
		bin += ".exe"
	}
	if out, err := exec.Command("go", "build", "-o", bin, ".").CombinedOutput(); err != nil {
		t.Fatalf("%v\n%s", err, out)
	}
	data := filepath.Join(t.TempDir(), "town")
	p := start(t, bin, data)
	get := func(path string) string {
		r, err := http.Get("http://127.0.0.1:" + p.port + path)
		if err != nil {
			t.Fatal(err)
		}
		defer r.Body.Close()
		b, _ := io.ReadAll(r.Body)
		if r.StatusCode != 200 {
			t.Fatal(path, r.Status)
		}
		return string(b)
	}
	if !strings.Contains(get("/status"), "Test town") || !strings.Contains(get("/"), "<title>Test town</title>") || len(get("/app.js")) < 100000 || len(get("/sw.js")) == 0 {
		t.Fatal("pages are wrong")
	}

	key := ed25519.NewKeyFromSeed(bytes.Repeat([]byte{7}, 32))
	v := visit(t, p.port, key)
	if v.until(t, "welcome")["new"] != true {
		t.Fatal("should be new")
	}
	v.send(1, []byte(`{"t":"claim","v":1}`))
	id := v.until(t, "claimed")["id"].(float64)
	v.send(1, []byte(`{"t":"say","k":"near","m":"hello"}`))
	v.until(t, "say")

	// a second copy must not touch the same town
	if out, err := exec.Command(bin, "-addr", "127.0.0.1:0", "-data", data).CombinedOutput(); err == nil || !strings.Contains(string(out), "already using") {
		t.Fatalf("two at once: %v %s", err, out)
	}

	time.Sleep(6 * time.Second) // it saves every five
	p.cmd.Process.Kill()        // no goodbye
	p.cmd.Wait()

	p = start(t, bin, data)
	v = visit(t, p.port, key)
	w := v.until(t, "welcome")
	if w["new"] != false || w["home"] != id {
		t.Fatal("the home did not survive", w["new"], w["home"])
	}
	v.send(1, []byte(fmt.Sprintf(`{"t":"host","a":"claim","m":"%s"}`, p.code)))
	if v.until(t, "staff")["role"] != "host" {
		t.Fatal("host code")
	}
	if _, err := os.Stat(filepath.Join(data, "backups")); err != nil {
		t.Fatal("no backups")
	}
	if fs, _ := filepath.Glob(filepath.Join(data, "backups", "*.tar.gz")); len(fs) == 0 {
		t.Fatal("no backup was made")
	}
	// a model of one's own: asked for, sent, checked, kept, served
	file := glb(triangle, 36)
	post := func(token string, body []byte) int {
		r, err := http.Post("http://127.0.0.1:"+p.port+"/model?t="+token, "application/octet-stream", bytes.NewReader(body))
		if err != nil {
			t.Fatal(err)
		}
		r.Body.Close()
		return r.StatusCode
	}
	want := func() string {
		v.send(1, []byte(fmt.Sprintf(`{"t":"model","a":"want","h":"%s","v":%d}`, modelName(file), len(file))))
		for {
			if m := v.until(t, "model"); m["a"] == "send" {
				return m["k"].(string)
			}
		}
	}
	if c := post("made-up", file); c != 403 {
		t.Fatal("an upload nobody asked for got", c)
	}
	other := bytes.Clone(file)
	other[len(other)-1] = 1
	if c := post(want(), other); c < 400 {
		t.Fatal("a file that is not the one named got", c)
	}
	k := want()
	if c := post(k, file); c != 204 {
		t.Fatal("upload", c)
	}
	if c := post(k, file); c != 403 {
		t.Fatal("a token worked twice", c)
	}
	for {
		if m := v.until(t, "model"); m["a"] == "set" {
			if m["h"] != modelName(file) {
				t.Fatal("wearing", m["h"])
			}
			break
		}
	}
	if got := get("/model/" + modelName(file)); got != string(file) {
		t.Fatal("the model came back different")
	}
	if r, _ := http.Get("http://127.0.0.1:" + p.port + "/model/" + strings.Repeat("0", 64)); r.StatusCode != 404 {
		t.Fatal("a model nobody has:", r.Status)
	}
	if runtime.GOOS != "windows" { // Windows has no polite way to ask from here
		v.send(1, []byte(`{"t":"claim","v":1}`))
		p.cmd.Process.Signal(os.Interrupt)
		if err := p.cmd.Wait(); err != nil {
			t.Fatal("did not close cleanly", err)
		}
	}
}
