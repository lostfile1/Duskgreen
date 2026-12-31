//go:build js

// The same town, compiled to run inside one browser tab. Nothing leaves the tab.
package main

import (
	"context"
	"encoding/json"
	"fmt"
	"syscall/js"
	"time"

	"porchlight/town"
)

type tab struct{ save js.Value }

func (s tab) Load() (map[string][]byte, error) {
	out := map[string]string{}
	json.Unmarshal([]byte(s.save.Get("load").Invoke().String()), &out)
	m := map[string][]byte{}
	for k, v := range out {
		m[k] = []byte(v)
	}
	return m, nil
}

func (s tab) Save(put map[string][]byte, del []string) error {
	o := map[string]string{}
	for k, v := range put {
		o[k] = string(v)
	}
	b, _ := json.Marshal(map[string]any{"put": o, "del": del})
	s.save.Get("save").Invoke(string(b))
	return nil
}

type peer struct{ send, bye js.Value }

func (p peer) Send(b []byte, bin bool) bool {
	if bin {
		a := js.Global().Get("Uint8Array").New(len(b))
		js.CopyBytesToJS(a, b)
		p.send.Invoke(a.Get("buffer"))
	} else {
		p.send.Invoke(string(b))
	}
	return true
}
func (p peer) Kick(w string) { p.bye.Invoke(w) }

func main() {
	st := tab{js.Global().Get("PorchlightSave")}
	t, err := town.New(st, time.Now)
	if err != nil {
		t, _ = town.New(fresh{st}, time.Now)
	}
	t.Logf = func(f string, a ...any) { fmt.Printf(f+"\n", a...) }
	t.AddExamples()
	go t.Run(context.Background())
	js.Global().Set("PorchlightTown", js.FuncOf(func(_ js.Value, a []js.Value) any {
		p := peer{a[1], a[2]}
		var j struct {
			Key, Name string
			Look      town.Look
		}
		json.Unmarshal([]byte(a[0].String()), &j)
		var me *town.Client
		t.Do(func() {
			c, why := t.Join(p, town.JoinReq{Key: j.Key, Name: j.Name, Look: j.Look})
			if me = c; c == nil {
				p.Kick(why)
			}
		})
		return js.FuncOf(func(_ js.Value, a []js.Value) any {
			if len(a) == 0 {
				t.Do(func() {
					if me != nil {
						t.Leave(me)
					}
				})
				return nil
			}
			var b []byte
			bin := a[0].Type() == js.TypeObject
			if bin {
				u := js.Global().Get("Uint8Array").New(a[0])
				b = make([]byte, u.Length())
				js.CopyBytesToGo(b, u)
			} else {
				b = []byte(a[0].String())
			}
			t.Do(func() {
				if me != nil {
					t.Handle(me, b, bin)
				}
			})
			return nil
		})
	}))
	js.Global().Set("PorchlightWall", t.Peek())
	js.Global().Get("PorchlightReady").Invoke()
	select {}
}

// fresh ignores a damaged save rather than refusing to open the demo.
type fresh struct{ tab }

func (fresh) Load() (map[string][]byte, error) { return map[string][]byte{}, nil }
