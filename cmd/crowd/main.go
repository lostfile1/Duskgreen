// crowd fills a town with simulated people who walk, talk, build, draw and
// drop their connections, and reports how the town copes.
package main

import (
	"bufio"
	"crypto/ed25519"
	"crypto/rand"
	"encoding/binary"
	"encoding/hex"
	"encoding/json"
	"flag"
	"fmt"
	"io"
	"math"
	mr "math/rand"
	"net"
	"os"
	"sort"
	"strings"
	"sync"
	"sync/atomic"
	"time"
)

var (
	addr   = flag.String("addr", "localhost:8420", "town to fill")
	n      = flag.Int("n", 200, "people")
	dur    = flag.Duration("for", time.Minute, "how long")
	flaky  = flag.Bool("flaky", true, "sometimes drop connections without warning")
	crowd  = flag.Bool("together", false, "everyone stays on the green")
	in, nm atomic.Int64
	drops  atomic.Int64
	fails  atomic.Int64
	mu     sync.Mutex
	pings  []float64
)

type conn struct {
	c net.Conn
	r *bufio.Reader
	m sync.Mutex
}

func (c *conn) write(op byte, b []byte) error {
	h := []byte{0x80 | op}
	if len(b) < 126 {
		h = append(h, 0x80|byte(len(b)))
	} else {
		h = append(h, 0x80|126, byte(len(b)>>8), byte(len(b)))
	}
	h = append(h, 0, 0, 0, 0)
	c.m.Lock()
	defer c.m.Unlock()
	c.c.SetWriteDeadline(time.Now().Add(10 * time.Second))
	_, err := c.c.Write(append(h, b...))
	return err
}

func (c *conn) read() (byte, []byte, error) {
	var h [2]byte
	c.c.SetReadDeadline(time.Now().Add(45 * time.Second))
	if _, err := io.ReadFull(c.r, h[:]); err != nil {
		return 0, nil, err
	}
	l := int(h[1] & 127)
	if l == 126 {
		var b [2]byte
		io.ReadFull(c.r, b[:])
		l = int(binary.BigEndian.Uint16(b[:]))
	} else if l == 127 {
		var b [8]byte
		io.ReadFull(c.r, b[:])
		l = int(binary.BigEndian.Uint64(b[:]))
	}
	b := make([]byte, l)
	_, err := io.ReadFull(c.r, b)
	in.Add(int64(l + 2))
	nm.Add(1)
	return h[0] & 15, b, err
}

func person(i int, stop <-chan struct{}) {
	_, priv, _ := ed25519.GenerateKey(rand.Reader)
	for {
		if !visit(i, priv, stop) {
			return
		}
		select {
		case <-stop:
			return
		default:
		}
		time.Sleep(time.Duration(200+mr.Intn(800)) * time.Millisecond)
	}
}

func visit(i int, priv ed25519.PrivateKey, stop <-chan struct{}) bool {
	nc, err := net.DialTimeout("tcp", *addr, 10*time.Second)
	if err != nil {
		fails.Add(1)
		return true
	}
	defer nc.Close()
	c := &conn{c: nc, r: bufio.NewReader(nc)}
	fmt.Fprintf(nc, "GET /ws HTTP/1.1\r\nHost: %s\r\nOrigin: http://%s\r\nX-Forwarded-For: 10.%d.%d.%d\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Version: 13\r\nSec-WebSocket-Key: AAAAAAAAAAAAAAAAAAAAAA==\r\n\r\n", *addr, *addr, i>>16&255, i>>8&255, i&255)
	for {
		l, err := c.r.ReadString('\n')
		if err != nil {
			fails.Add(1)
			return true
		}
		if l == "\r\n" {
			break
		}
	}
	_, b, err := c.read()
	var hello struct{ Nonce string }
	if err != nil || json.Unmarshal(b, &hello) != nil {
		fails.Add(1)
		return true
	}
	look := []int{i % 6, 1 + i%7, i % 12, i % 6, i % 5, i % 12, (i * 7) % 12, i % 6, i % 4, i % 7}
	m, _ := json.Marshal(map[string]any{"t": "enter", "key": hex.EncodeToString(priv.Public().(ed25519.PublicKey)), "name": fmt.Sprintf("Visitor %d", i), "look": look,
		"sig": hex.EncodeToString(ed25519.Sign(priv, []byte("duskgreen|"+*addr+"|"+hello.Nonce)))})
	c.write(1, m)
	var home atomic.Int64
	var x, z float64
	var pos sync.Mutex
	ready := make(chan struct{})
	dead := make(chan struct{})
	go func() {
		defer close(dead)
		started := false
		for {
			op, b, err := c.read()
			if err != nil || op == 8 {
				return
			}
			if op == 9 {
				c.write(10, b)
				continue
			}
			if op != 1 {
				continue
			}
			s := string(b[:min(40, len(b))])
			switch {
			case strings.Contains(s, `"bye"`) || strings.HasPrefix(string(b), `{"m":`) && strings.Contains(string(b), `"t":"bye"`):
				fmt.Fprintln(os.Stderr, "sent away:", string(b))
			}
			var v struct {
				T      string
				W      int64
				X, Z   float64
				Home   int64
				ID     json.Number
				People []struct {
					ID   json.Number
					X, Z float64
				}
			}
			if !strings.Contains(string(b), `"t":"welcome"`) && !strings.Contains(string(b), `"t":"pong"`) && !strings.Contains(string(b), `"t":"put"`) && !strings.Contains(string(b), `"t":"claimed"`) {
				continue
			}
			json.Unmarshal(b, &v)
			switch v.T {
			case "welcome":
				home.Store(v.Home)
				for _, p := range v.People {
					if p.ID == v.ID {
						x, z = p.X, p.Z
					}
				}
				if !started {
					started = true
					close(ready)
				}
			case "put":
				pos.Lock()
				x, z = v.X, v.Z
				pos.Unlock()
			case "claimed":
				id, _ := v.ID.Int64()
				home.Store(id)
			case "pong":
				mu.Lock()
				pings = append(pings, float64(time.Now().UnixMicro()-v.W)/1000)
				mu.Unlock()
			}
		}
	}()
	select {
	case <-ready:
	case <-dead:
		fails.Add(1)
		return true
	case <-time.After(20 * time.Second):
		fails.Add(1)
		return true
	}
	js := func(f string, a ...any) { c.write(1, []byte(fmt.Sprintf(f, a...))) }
	tk := time.NewTicker(100 * time.Millisecond)
	defer tk.Stop()
	a, k := mr.Float64()*6.28, 0
	for {
		select {
		case <-stop:
			return false
		case <-dead:
			drops.Add(1)
			return true
		case <-tk.C:
		}
		k++
		if k%25 == 0 {
			a += mr.Float64()*3 - 1.5
		}
		pos.Lock()
		if math.Hypot(x, z) > 40 && *crowd {
			a = math.Atan2(-z, -x)
		}
		x += math.Cos(a) * .55
		z += math.Sin(a) * .55
		if math.Hypot(x, z) > 300 {
			a += 3.14
		}
		b := make([]byte, 9)
		b[0] = 1
		binary.LittleEndian.PutUint16(b[1:], uint16(int16(x*50)))
		binary.LittleEndian.PutUint16(b[5:], uint16(int16(z*50)))
		pos.Unlock()
		b[7], b[8] = byte(a*40), 2
		if c.write(2, b) != nil {
			return true
		}
		if k%20 == i%20 {
			js(`{"t":"ping","w":%d}`, time.Now().UnixMicro())
		}
		switch r := mr.Intn(1200); {
		case r < 8:
			js(`{"t":"say","k":"near","m":"hello from %d"}`, i)
		case r < 10:
			js(`{"t":"say","k":"town","m":"anyone about? %d"}`, k)
		case r < 14:
			js(`{"t":"draw","c":%d,"r":1,"pts":[%d,%d,%d,%d]}`, mr.Intn(16), mr.Intn(192), mr.Intn(96), mr.Intn(192), mr.Intn(96))
		case r < 16:
			js(`{"t":"claim","v":%d}`, mr.Intn(3))
		case r < 40 && home.Load() > 0:
			js(`{"t":"piece","id":%d,"a":"add","p":[0,%d,%d,0,%d,%d,%d]}`, home.Load(), mr.Intn(45), mr.Intn(40)-20, mr.Intn(40)-20, mr.Intn(4), mr.Intn(24))
		case r < 46:
			js(`{"t":"load","id":%d}`, 1+mr.Intn(100))
		case r < 48:
			js(`{"t":"music","a":"note","c":%d,"r":%d,"v":%d,"on":%v}`, mr.Intn(4), mr.Intn(16), mr.Intn(8), k%2 == 0)
		case r < 60:
			js(`{"t":"emote","v":%d}`, mr.Intn(8))
		case r == 60 && *flaky:
			nc.Close() // walked into a lift
			<-dead
			return true
		}
	}
}

func main() {
	flag.Parse()
	stop := make(chan struct{})
	var wg sync.WaitGroup
	for i := 0; i < *n; i++ {
		wg.Add(1)
		go func() { defer wg.Done(); person(i+1, stop) }()
		time.Sleep(8 * time.Millisecond)
	}
	t0, b0 := time.Now(), in.Load()
	time.Sleep(*dur)
	secs := time.Since(t0).Seconds()
	got := float64(in.Load() - b0)
	close(stop)
	wg.Wait()
	sort.Float64s(pings)
	at := func(q float64) float64 {
		if len(pings) == 0 {
			return -1
		}
		return pings[min(len(pings)-1, int(q*float64(len(pings))))]
	}
	fmt.Printf("%d people for %.0fs: reply time median %.1f ms, 99%% %.1f ms, worst %.0f ms; %.1f KB/s each; unexpected drops %d, failed joins %d\n",
		*n, secs, at(.5), at(.99), at(1), got/secs/float64(*n)/1024, drops.Load(), fails.Load())
}
