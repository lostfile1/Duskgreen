package main

import (
	"encoding/binary"
	"encoding/json"
	"io"
	"math"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
	"time"
)

// packVoice is the browser's half: 40 ms frames of ADPCM.
func packVoice(pcm []int16) (out [][]byte) {
	p, i := 0, 0
	for len(pcm) >= 640 {
		b := make([]byte, 3+320)
		binary.LittleEndian.PutUint16(b, uint16(int16(p)))
		b[2] = byte(i)
		for k, s := range pcm[:640] {
			d, n, q := int(s)-p, 0, adStep[i]
			v := q >> 3
			if d < 0 {
				n, d = 8, -d
			}
			for bit := 4; bit > 0; bit >>= 1 {
				if d >= q {
					n |= bit
					d -= q
					v += q
				}
				q >>= 1
			}
			if n&8 != 0 {
				v = -v
			}
			p = max(-32768, min(32767, p+v))
			i = max(0, min(88, i+adIdx[n&7]))
			b[3+k/2] |= byte(n << (4 * (k & 1)))
		}
		out, pcm = append(out, b), pcm[640:]
	}
	return
}

func TestVoiceSurvives(t *testing.T) {
	in := make([]int16, 16000)
	for i := range in {
		in[i] = int16(9000 * math.Sin(float64(i)/9))
	}
	got := unpackVoice(packVoice(in))
	if len(got) != 16000 {
		t.Fatal(len(got))
	}
	var e float64
	for i := 100; i < len(got); i++ {
		e += math.Abs(float64(got[i]) - float64(in[i]))
	}
	if e/16000 > 300 {
		t.Fatal("the sound came back wrong, off by", e/16000)
	}
	unpackVoice([][]byte{nil, {1}, {1, 2, 255, 7}})
}

func TestTranscribe(t *testing.T) {
	bad := false
	s := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if bad {
			http.Error(w, "no", 500)
			return
		}
		f, _, err := r.FormFile("file")
		if err != nil {
			t.Error(err)
			return
		}
		b, _ := io.ReadAll(f)
		if string(b[:4]) != "RIFF" || int(binary.LittleEndian.Uint32(b[4:])) != len(b)-8 || int(binary.LittleEndian.Uint32(b[40:])) != len(b)-44 || r.FormValue("response_format") != "json" {
			t.Error("not a proper WAV")
		}
		json.NewEncoder(w).Encode(map[string]string{"text": " hello \n"})
	}))
	defer s.Close()
	cl := &http.Client{Timeout: 5 * time.Second}
	fr := packVoice(make([]int16, 6400))
	if x, err := transcribe(cl, s.URL, fr); x != "hello" || err != nil {
		t.Fatal(x, err)
	}
	bad = true
	if x, err := transcribe(cl, s.URL, fr); x != "" || err == nil {
		t.Fatal(x, err)
	}
}

// Against a real speech program: CAPTIONS=address SPEECH=file.wav go test -run RealSpeech
func TestRealSpeech(t *testing.T) {
	addr, file := os.Getenv("CAPTIONS"), os.Getenv("SPEECH")
	if addr == "" {
		t.Skip("needs CAPTIONS and SPEECH")
	}
	b, err := os.ReadFile(file)
	if err != nil {
		t.Fatal(err)
	}
	pcm := make([]int16, (len(b)-44)/2)
	for i := range pcm {
		pcm[i] = int16(binary.LittleEndian.Uint16(b[44+2*i:]))
	}
	x, err := transcribe(&http.Client{Timeout: 60 * time.Second}, addr, packVoice(pcm))
	if err != nil {
		t.Fatal(err)
	}
	t.Log(x)
	if w := os.Getenv("EXPECT"); !strings.Contains(strings.ToLower(x), w) {
		t.Fatalf("expected %q", w)
	}
}
