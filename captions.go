package main

import (
	"bytes"
	"encoding/binary"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log"
	"mime/multipart"
	"net/http"
	"net/url"
	"strings"
	"time"
)

// captions sends phrases to a speech program the host runs, one after the
// other. It speaks the interface of whisper.cpp's server: a WAV file goes in,
// {"text": "..."} comes back.
func (s *server) captions(addr string) error {
	u, err := url.Parse(addr)
	if err != nil || (u.Scheme != "http" && u.Scheme != "https") || u.Host == "" {
		return errors.New("-captions needs an address like http://127.0.0.1:8080/inference")
	}
	type job struct {
		fr   [][]byte
		done func(string)
		at   time.Time
	}
	q := make(chan job, 64)
	s.t.Listen = func(fr [][]byte, done func(string)) {
		select {
		case q <- job{fr, done, time.Now()}:
		default:
			go done("")
		}
	}
	cl := &http.Client{Timeout: 25 * time.Second}
	go func() {
		var moaned time.Time
		for j := range q {
			if time.Since(j.at) > 20*time.Second { // too late to be any use
				j.done("")
				continue
			}
			text, err := transcribe(cl, addr, j.fr)
			if err != nil && time.Since(moaned) > time.Minute {
				moaned = time.Now()
				log.Printf("captions: %v", err)
			}
			j.done(text)
		}
	}()
	return nil
}

func transcribe(cl *http.Client, addr string, fr [][]byte) (string, error) {
	var b bytes.Buffer
	w := multipart.NewWriter(&b)
	for k, v := range map[string]string{"response_format": "json", "temperature": "0", "language": "auto"} {
		w.WriteField(k, v)
	}
	f, err := w.CreateFormFile("file", "voice.wav")
	if err != nil {
		return "", err
	}
	f.Write(wav(unpackVoice(fr)))
	w.Close()
	r, err := cl.Post(addr, w.FormDataContentType(), &b)
	if err != nil {
		return "", err
	}
	defer r.Body.Close()
	body, err := io.ReadAll(io.LimitReader(r.Body, 64<<10))
	if err != nil {
		return "", err
	}
	var v struct{ Text, Error string }
	if r.StatusCode != 200 || json.Unmarshal(body, &v) != nil || v.Error != "" {
		return "", fmt.Errorf("the speech program answered %s: %.120s", r.Status, body)
	}
	return strings.TrimSpace(v.Text), nil
}

func wav(pcm []int16) []byte {
	n := uint32(len(pcm) * 2)
	b := append([]byte("RIFF"), binary.LittleEndian.AppendUint32(nil, 36+n)...)
	b = append(b, "WAVEfmt "...)
	for _, v := range []any{uint32(16), uint16(1), uint16(1), uint32(16000), uint32(32000), uint16(2), uint16(16)} {
		b, _ = binary.Append(b, binary.LittleEndian, v)
	}
	b = binary.LittleEndian.AppendUint32(append(b, "data"...), n)
	b, _ = binary.Append(b, binary.LittleEndian, pcm)
	return b
}

var adStep = [89]int{7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794, 32767}
var adIdx = [8]int{-1, -1, -1, -1, 2, 4, 6, 8}

// unpackVoice turns voice messages back into sound, the same way the browser
// does (web/src/sound.js).
func unpackVoice(fr [][]byte) []int16 {
	var out []int16
	for _, b := range fr {
		if len(b) < 4 {
			continue
		}
		p, i := int(int16(binary.LittleEndian.Uint16(b))), min(88, int(b[2]))
		for _, x := range b[3:] {
			for _, n := range [2]byte{x & 15, x >> 4} {
				q := adStep[i]
				v := q >> 3
				if n&4 != 0 {
					v += q
				}
				if n&2 != 0 {
					v += q >> 1
				}
				if n&1 != 0 {
					v += q >> 2
				}
				if n&8 != 0 {
					v = -v
				}
				p = max(-32768, min(32767, p+v))
				i = max(0, min(88, i+adIdx[n&7]))
				out = append(out, int16(p))
			}
		}
	}
	return out
}
