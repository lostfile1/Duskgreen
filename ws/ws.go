// Package ws is a small WebSocket server (RFC 6455): no extensions, no
// dependencies, strict about everything a hostile client might try.
package ws

import (
	"bufio"
	"crypto/sha1"
	"encoding/base64"
	"encoding/binary"
	"errors"
	"io"
	"net"
	"net/http"
	"strings"
	"sync"
	"time"
	"unicode/utf8"
)

type Conn struct {
	c   net.Conn
	r   *bufio.Reader
	max int
	mu  sync.Mutex
	w   *bufio.Writer
}

var errProto = errors.New("websocket protocol error")

func has(h, want string) bool {
	for _, p := range strings.Split(h, ",") {
		if strings.EqualFold(strings.TrimSpace(p), want) {
			return true
		}
	}
	return false
}

// Upgrade takes over an HTTP request. max is the largest message accepted.
func Upgrade(w http.ResponseWriter, r *http.Request, max int) (*Conn, error) {
	key := r.Header.Get("Sec-WebSocket-Key")
	if k, err := base64.StdEncoding.DecodeString(key); r.Method != "GET" || !has(r.Header.Get("Connection"), "upgrade") ||
		!has(r.Header.Get("Upgrade"), "websocket") || r.Header.Get("Sec-WebSocket-Version") != "13" || err != nil || len(k) != 16 {
		http.Error(w, "expected a WebSocket", http.StatusBadRequest)
		return nil, errProto
	}
	hj, ok := w.(http.Hijacker)
	if !ok {
		http.Error(w, "cannot upgrade", http.StatusInternalServerError)
		return nil, errProto
	}
	c, rw, err := hj.Hijack()
	if err != nil {
		return nil, err
	}
	sum := sha1.Sum([]byte(key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"))
	c.SetDeadline(time.Now().Add(10 * time.Second))
	_, err = io.WriteString(c, "HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: "+
		base64.StdEncoding.EncodeToString(sum[:])+"\r\n\r\n")
	if err != nil {
		c.Close()
		return nil, err
	}
	c.SetDeadline(time.Time{})
	return &Conn{c: c, r: rw.Reader, max: max, w: bufio.NewWriterSize(c, 4096)}, nil
}

const (
	opCont, opText, opBin   = 0, 1, 2
	opClose, opPing, opPong = 8, 9, 10
)

// Read returns the next message. It answers pings itself and gives up on a
// client that has been silent for longer than idle.
func (c *Conn) Read(idle time.Duration) (msg []byte, binary_ bool, err error) {
	var buf []byte
	op := -1
	for {
		c.c.SetReadDeadline(time.Now().Add(idle))
		var h [2]byte
		if _, err = io.ReadFull(c.r, h[:]); err != nil {
			return nil, false, err
		}
		fin, o := h[0]&0x80 != 0, int(h[0]&15)
		if h[0]&0x70 != 0 || h[1]&0x80 == 0 { // reserved bits, or not masked
			return nil, false, errProto
		}
		n := uint64(h[1] & 0x7f)
		if o >= 8 && (n > 125 || !fin) {
			return nil, false, errProto
		}
		switch n {
		case 126:
			var b [2]byte
			if _, err = io.ReadFull(c.r, b[:]); err != nil {
				return nil, false, err
			}
			n = uint64(binary.BigEndian.Uint16(b[:]))
		case 127:
			var b [8]byte
			if _, err = io.ReadFull(c.r, b[:]); err != nil {
				return nil, false, err
			}
			n = binary.BigEndian.Uint64(b[:])
		}
		if n > uint64(c.max) || uint64(len(buf))+n > uint64(c.max) {
			return nil, false, errProto
		}
		var mask [4]byte
		if _, err = io.ReadFull(c.r, mask[:]); err != nil {
			return nil, false, err
		}
		p := make([]byte, n)
		if _, err = io.ReadFull(c.r, p); err != nil {
			return nil, false, err
		}
		for i := range p {
			p[i] ^= mask[i&3]
		}
		switch o {
		case opPing:
			if err = c.write(opPong, p); err != nil {
				return nil, false, err
			}
			continue
		case opPong:
			continue
		case opClose:
			c.write(opClose, nil)
			return nil, false, io.EOF
		case opText, opBin:
			if op != -1 {
				return nil, false, errProto
			}
			op = o
		case opCont:
			if op == -1 {
				return nil, false, errProto
			}
		default:
			return nil, false, errProto
		}
		buf = append(buf, p...)
		if fin {
			if op == opText && !utf8.Valid(buf) {
				return nil, false, errProto
			}
			return buf, op == opBin, nil
		}
	}
}

func (c *Conn) frame(op int, p []byte) error {
	h := []byte{0x80 | byte(op)}
	switch {
	case len(p) < 126:
		h = append(h, byte(len(p)))
	case len(p) < 1<<16:
		h = binary.BigEndian.AppendUint16(append(h, 126), uint16(len(p)))
	default:
		h = binary.BigEndian.AppendUint64(append(h, 127), uint64(len(p)))
	}
	c.w.Write(h)
	_, err := c.w.Write(p)
	return err
}

func (c *Conn) write(op int, p []byte) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.c.SetWriteDeadline(time.Now().Add(10 * time.Second))
	c.frame(op, p)
	return c.w.Flush()
}

type Out struct {
	B   []byte
	Bin bool
}

// WriteAll sends several messages with one trip to the kernel.
func (c *Conn) WriteAll(ms []Out) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.c.SetWriteDeadline(time.Now().Add(15 * time.Second))
	for _, m := range ms {
		op := opText
		if m.Bin {
			op = opBin
		}
		if err := c.frame(op, m.B); err != nil {
			return err
		}
	}
	return c.w.Flush()
}

func (c *Conn) Ping() error  { return c.write(opPing, nil) }
func (c *Conn) Close() error { c.write(opClose, nil); return c.c.Close() }
