package ws

import (
	"bufio"
	"io"
	"net"
	"testing"
	"time"
)

func FuzzRead(f *testing.F) {
	f.Add([]byte{0x81, 0x82, 1, 2, 3, 4, 'h' ^ 1, 'i' ^ 2})
	f.Add([]byte{0x01, 0x81, 0, 0, 0, 0, 'a', 0x80, 0x81, 0, 0, 0, 0, 'b'})
	f.Add([]byte{0x82, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 1, 2, 3, 4})
	f.Fuzz(func(t *testing.T, b []byte) {
		a, z := net.Pipe()
		go io.Copy(io.Discard, a)
		go func() { a.SetWriteDeadline(time.Now().Add(time.Second)); a.Write(b); a.Close() }()
		c := &Conn{c: z, r: bufio.NewReader(z), w: bufio.NewWriter(z), max: 1000}
		for i := 0; i < 100; i++ {
			m, _, err := c.Read(time.Second)
			if err != nil {
				break
			}
			if len(m) > 1000 {
				t.Fatal("too long")
			}
		}
		z.Close()
	})
}
