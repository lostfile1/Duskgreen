package town

import (
	"fmt"
	"math"
	"strings"
	"time"

	"duskgreen/lua"
)

// Computers run programs people write. A program lives in one home, can only
// touch things in that home that its builders named, and gets a small share of
// time that it cannot exceed. It never sees private messages or ordinary talk:
// only words that start with ! reach it.

const (
	maxComputers = 4
	maxSource    = 8000
	useRange     = 2.6
	earRange     = 8.0
	nearRange    = 4.0
	townSteps    = 200000 // for all computers together, each tick: about 2 ms
)

type Prog struct {
	Name string         `json:"name"`
	Src  string         `json:"src"`
	On   bool           `json:"on"`
	Data map[string]any `json:"data,omitempty"`
	Till int            `json:"till,omitempty"`
}

type over [6]int // dx, dy, dz, turn, hidden, colour+1

type happening struct {
	kind string
	fn   lua.Value
	a    []lua.Value
}

type timer struct {
	at    float64
	every float64
	fn    lua.Value
	id    int
}

type owed struct {
	h  string
	n  int
	fn lua.Value
	at int64
}

type computer struct {
	h      *Home
	id     int
	p      *Prog
	vm     *lua.VM
	queue  []happening
	timers []timer
	nextID int
	screen [8]string
	col    int
	near   map[string]bool
	log    []string
	err    string
	owes   map[int]owed
	moved  map[int]bool
	dirty  bool
	last   float64 // when anyone was last around
	asked  map[string]int64

	bSay, bTone, bMove, bScreen, bSteps, bAsk bucket
}

func compKey(h *Home, id int) [2]int { return [2]int{h.ID, id} }

// computerAt finds a computer piece and its program, if it has one.
func (h *Home) computerAt(id int) (Piece, bool) {
	i := h.find(id)
	if i < 0 || h.Pieces[i][1] != kComputer {
		return Piece{}, false
	}
	return h.Pieces[i], true
}

func (t *Town) seconds() float64 { return float64(t.Now().UnixMilli()) / 1000 }

func (t *Town) startComputer(h *Home, id int) {
	p := h.Progs[id]
	if _, ok := h.computerAt(id); !ok || p == nil || !p.On || t.St.NoScripts || t.comps[compKey(h, id)] != nil {
		return
	}
	c := &computer{h: h, id: id, p: p, near: map[string]bool{}, owes: map[int]owed{}, moved: map[int]bool{}, asked: map[string]int64{}, last: t.seconds(), dirty: true, col: 8}
	c.vm = lua.New(lua.Default, func(s string) { c.note(s) })
	t.api(c)
	t.comps[compKey(h, id)] = c
	if err := c.vm.Run(p.Src); err != nil {
		t.fault(c, err)
	}
}

// stopComputer ends a run and puts back whatever the program moved.
func (t *Town) stopComputer(h *Home, id int) {
	k := compKey(h, id)
	c := t.comps[k]
	if c == nil {
		return
	}
	delete(t.comps, k)
	for pid := range c.moved {
		if t.overs[h.ID] != nil {
			delete(t.overs[h.ID], pid)
			t.toHome(h, obj{"t": "ov", "id": h.ID, "r": pid})
		}
	}
	t.toHome(h, obj{"t": "scr", "id": h.ID, "r": id, "on": false})
}

func (c *computer) note(s string) {
	s = clean(s, 200)
	c.log = append(c.log, s)
	if len(c.log) > 40 {
		c.log = c.log[len(c.log)-40:]
	}
}

func (t *Town) fault(c *computer, err error) {
	c.err = clean(err.Error(), 300)
	c.note("Stopped. " + c.err)
	c.queue, c.timers, c.dirty = nil, nil, true
	for i := range c.screen {
		c.screen[i] = ""
	}
	c.screen[2], c.screen[3], c.col = "This program", "has stopped.", 4
	for _, o := range t.clients {
		if t.mayBuild(o, c.h) {
			t.send(o, obj{"t": "progerr", "id": c.h.ID, "r": c.id, "n": c.p.Name, "m": c.err})
		}
	}
}

func (c *computer) push(kind string, fn lua.Value, a ...lua.Value) {
	if fn == nil || c.err != "" {
		return
	}
	if len(c.queue) >= 24 { // falling behind: the oldest news goes first
		c.queue = c.queue[1:]
	}
	c.queue = append(c.queue, happening{kind, fn, a})
}

func (c *computer) handler(kind string) lua.Value { return c.vm.Keep.Get(kind) }

func (t *Town) spotOf(c *computer) (x, y, z float64, ok bool) {
	p, found := c.h.computerAt(c.id)
	s, placed := homeSpot(c.h)
	if !found || !placed {
		return 0, 0, 0, false
	}
	x, z = s.world(float64(p[2])/2, float64(p[4])/2)
	return x, float64(p[3]) / 4, z, true
}

func whoIs(o *Client) *lua.Table {
	w := lua.NewTable()
	w.Set("name", o.P.Name)
	w.Set("id", o.H[:8])
	return w
}

// stepComputers wakes, feeds and rests every program that has company.
func (t *Town) stepComputers() {
	now := t.seconds()
	if t.tickN%5 == 0 {
		t.wakeComputers(now)
	}
	if len(t.comps) == 0 {
		return
	}
	order := make([]*computer, 0, len(t.comps))
	for _, id := range t.homeIDs() {
		for _, p := range t.Homes[id].Pieces {
			if p[1] == kComputer {
				if c := t.comps[compKey(t.Homes[id], p[0])]; c != nil {
					order = append(order, c)
				}
			}
		}
	}
	left, began := townSteps, time.Now() // counted steps, and a real clock in case they mislead
	for i := range order {               // a different one goes first each time
		c := order[(i+t.tickN)%len(order)]
		if c.err == "" {
			for j := 0; j < len(c.timers); j++ {
				tm := &c.timers[j]
				if now < tm.at {
					continue
				}
				c.push("timer", tm.fn)
				if tm.every > 0 {
					tm.at = math.Max(tm.at+tm.every, now)
				} else {
					c.timers = append(c.timers[:j], c.timers[j+1:]...)
					j--
				}
			}
			for tok, o := range c.owes {
				if int64(now)-o.at > 60 {
					delete(c.owes, tok)
				}
			}
		}
		for len(c.queue) > 0 && left > 0 && time.Since(began) < 8*time.Millisecond && c.err == "" && c.bSteps.take(t.Now(), 100000, 60000, 1) {
			ev := c.queue[0]
			c.queue = c.queue[1:]
			_, err := c.vm.Call(ev.fn, ev.a...)
			used := c.vm.Used()
			left -= used + 200
			c.bSteps.tok -= float64(used) // may go below zero: then it waits
			if err != nil {
				t.fault(c, err)
			}
		}
		if c.dirty && c.bScreen.take(t.Now(), 5, 5, 1) {
			c.dirty = false
			t.toHome(c.h, t.screenView(c))
		}
	}
}

func (t *Town) screenView(c *computer) obj {
	return obj{"t": "scr", "id": c.h.ID, "r": c.id, "on": true, "s": c.screen, "c": c.col, "n": c.p.Name, "use": c.handler("use") != nil && c.err == ""}
}

// wakeComputers notices who is close. Programs only run while someone is around.
func (t *Town) wakeComputers(now float64) {
	around := map[int][]*Client{}
	for _, o := range t.clients {
		seen := map[int]bool{}
		for _, dx := range []float64{-14, 0, 14} {
			for _, dz := range []float64{-14, 0, 14} {
				if h := t.homeAt(o.x+dx, o.z+dz, 0); h != nil && len(h.Progs) > 0 && !seen[h.ID] {
					seen[h.ID] = true
					around[h.ID] = append(around[h.ID], o)
				}
			}
		}
	}
	for id := range around {
		for r := range t.Homes[id].Progs {
			t.startComputer(t.Homes[id], r)
		}
	}
	for _, c := range t.comps {
		os := around[c.h.ID]
		x, y, z, ok := t.spotOf(c)
		if len(os) > 0 {
			c.last = now
		}
		if !ok || now-c.last > 60 {
			t.stopComputer(c.h, c.id)
			continue
		}
		here := map[string]bool{}
		for _, o := range os {
			if t.place_(o) != c.h.ID || math.Hypot(o.x-x, o.z-z) > nearRange || math.Abs(o.y-y) > 3 {
				continue
			}
			here[o.H] = true
			if !c.near[o.H] {
				c.push("near", c.handler("near"), whoIs(o))
			}
		}
		for h := range c.near {
			if !here[h] {
				if p := t.People[h]; p != nil {
					w := lua.NewTable()
					w.Set("name", p.Name)
					w.Set("id", h[:8])
					c.push("leave", c.handler("leave"), w)
				}
			}
		}
		c.near = here
	}
}

// hearCommand passes on nearby talk that was meant for a computer.
func (t *Town) hearCommand(o *Client, msg string) {
	if !strings.HasPrefix(msg, "!") || len(msg) < 2 {
		return
	}
	pl := t.place_(o)
	for _, c := range t.comps {
		if x, _, z, ok := t.spotOf(c); ok && c.h.ID == pl && math.Hypot(o.x-x, o.z-z) < earRange {
			c.push("say", c.handler("say"), whoIs(o), strings.TrimSpace(msg[1:]))
		}
	}
}

// person finds someone the program can see: in this home and close by.
func (t *Town) person(c *computer, vm *lua.VM, name string, v lua.Value) *Client {
	id := v
	if w, ok := v.(*lua.Table); ok {
		id = w.Get("id")
	}
	s, ok := id.(string)
	if !ok {
		vm.Fail("%s needs a person, like the one an event gives you", name)
	}
	vm.Step(20 + 2*len(t.clients))
	x, _, z, _ := t.spotOf(c)
	for _, o := range t.clients {
		if o.H[:8] == s && t.place_(o) == c.h.ID && math.Hypot(o.x-x, o.z-z) < 12 {
			return o
		}
	}
	return nil
}

func none() []lua.Value            { return nil }
func give(v lua.Value) []lua.Value { return []lua.Value{v} }

func (t *Town) api(c *computer) {
	vm := c.vm
	h := c.h
	vm.G.Set("home", h.Name)
	if p := t.People[t.holder(h)]; p != nil {
		vm.G.Set("owner", p.Name)
	}
	// txt is a value as text, cut short before any work is done on it
	txt := func(vm *lua.VM, a []lua.Value, i, n int) string {
		if i >= len(a) {
			return ""
		}
		s := vm.ToString(a[i])
		s = s[:min(len(s), n)]
		vm.Step(100 + 2*len(s)) // tidying text is slow work, letter by letter
		return strings.ToValidUTF8(s, "?")
	}
	kinds := map[string]bool{"use": true, "near": true, "leave": true, "say": true, "message": true}
	vm.Def("on", func(vm *lua.VM, a []lua.Value) []lua.Value {
		k := vm.ArgStr("on", a, 0)
		if !kinds[k] {
			vm.Fail("on() knows \"use\", \"near\", \"leave\", \"say\" and \"message\", not %q", k[:min(len(k), 20)])
		}
		vm.Keep.Set(k, vm.ArgFunc("on", a, 1))
		c.dirty = true
		return none()
	})
	addTimer := func(name string, repeat bool) func(*lua.VM, []lua.Value) []lua.Value {
		return func(vm *lua.VM, a []lua.Value) []lua.Value {
			s := vm.ArgNum(name, a, 0)
			if !(s >= 0.2) || s > 86400 {
				vm.Fail("%s takes seconds, from 0.2 up to a day", name)
			}
			if len(c.timers) >= 16 {
				vm.Fail("a program can have 16 timers at once")
			}
			c.nextID++
			tm := timer{at: t.seconds() + s, fn: vm.ArgFunc(name, a, 1), id: c.nextID}
			if repeat {
				tm.every = s
			}
			c.timers = append(c.timers, tm)
			t.keepTimers(c)
			return give(float64(c.nextID))
		}
	}
	vm.Def("every", addTimer("every", true))
	vm.Def("after", addTimer("after", false))
	vm.Def("cancel", func(vm *lua.VM, a []lua.Value) []lua.Value {
		id := int(vm.ArgNum("cancel", a, 0))
		for i := range c.timers {
			if c.timers[i].id == id {
				c.timers = append(c.timers[:i], c.timers[i+1:]...)
				break
			}
		}
		t.keepTimers(c)
		return none()
	})
	vm.Def("time", func(vm *lua.VM, a []lua.Value) []lua.Value { return give(math.Floor(t.seconds())) })
	vm.Def("clock", func(vm *lua.VM, a []lua.Value) []lua.Value { return give(vm.Str(t.Now().Format("15:04"))) })
	vm.Def("date", func(vm *lua.VM, a []lua.Value) []lua.Value { return give(vm.Str(t.Now().Format("2006-01-02"))) })

	// the screen: eight lines of 22 letters
	line := func(s string) string { return clean(s, 22) }
	vm.Def("write", func(vm *lua.VM, a []lua.Value) []lua.Value {
		n := int(math.Max(-1, math.Min(99, vm.ArgNum("write", a, 0))))
		if n < 1 || n > 8 {
			vm.Fail("the screen has lines 1 to 8")
		}
		c.screen[n-1] = line(txt(vm, a, 1, 100))
		c.dirty = true
		return none()
	})
	vm.Def("show", func(vm *lua.VM, a []lua.Value) []lua.Value { // wraps text over the whole screen
		s := txt(vm, a, 0, 600)
		c.screen = [8]string{}
		n := 0
		for _, para := range strings.Split(s, "\n") {
			cur := ""
			for _, w := range strings.Fields(para) {
				if len([]rune(cur))+len([]rune(w))+1 > 22 && cur != "" {
					if n < 8 {
						c.screen[n] = line(cur)
					}
					n++
					cur = ""
				}
				cur = strings.TrimSpace(cur + " " + w)
			}
			if n < 8 {
				c.screen[n] = line(cur)
			}
			if n++; n >= 8 {
				break
			}
		}
		c.dirty = true
		return none()
	})
	vm.Def("clear", func(vm *lua.VM, a []lua.Value) []lua.Value { c.screen = [8]string{}; c.dirty = true; return none() })
	vm.Def("color", func(vm *lua.VM, a []lua.Value) []lua.Value {
		names := map[string]int{"white": 3, "red": 4, "orange": 5, "yellow": 6, "green": 7, "mint": 8, "blue": 11, "purple": 12, "pink": 13}
		k := vm.ArgStr("color", a, 0)
		n, ok := names[k]
		if !ok {
			vm.Fail("color() knows white, red, orange, yellow, green, mint, blue, purple and pink")
		}
		c.col, c.dirty = n, true
		return none()
	})

	vm.Def("say", func(vm *lua.VM, a []lua.Value) []lua.Value {
		s := clean(txt(vm, a, 0, 600), 160)
		if p := t.People[t.holder(h)]; s == "" || hasLink(s) || (p != nil && p.Muted > t.Now().Unix()) || !c.bSay.take(t.Now(), 0.6, 4, 1) {
			return give(false)
		}
		x, _, z, ok := t.spotOf(c)
		if !ok {
			return give(false)
		}
		t.lines = append(t.lines, heard{x, z, h.ID, t.Now().Unix(), "(computer) " + c.p.Name + " at " + h.Name + ": " + s})
		b := enc(obj{"t": "csay", "id": h.ID, "r": c.id, "n": c.p.Name, "m": s})
		for _, o := range t.clients {
			if t.place_(o) == h.ID && !o.P.Blocks[t.holder(h)] {
				t.raw(o, b, false)
			}
		}
		return give(true)
	})
	vm.Def("play", func(vm *lua.VM, a []lua.Value) []lua.Value {
		tr := map[string]int{"drums": 0, "bass": 1, "keys": 2, "bells": 3}
		k := vm.ArgStr("play", a, 0)
		i, ok := tr[k]
		n := vm.ArgNum("play", a, 1)
		if !ok || !(n >= 1 && n <= 8) {
			vm.Fail("play() takes \"drums\", \"bass\", \"keys\" or \"bells\", then a note from 1 to 8")
		}
		if c.bTone.take(t.Now(), 8, 16, 1) {
			t.toHome(h, obj{"t": "tone", "id": h.ID, "r": c.id, "i": i, "v": int(n) - 1})
		}
		return none()
	})
	vm.Def("people", func(vm *lua.VM, a []lua.Value) []lua.Value {
		vm.Step(20 + 2*len(t.clients))
		l := vm.Table()
		n := 0
		x, _, z, _ := t.spotOf(c)
		for _, o := range t.all() {
			if t.place_(o) == h.ID && math.Hypot(o.x-x, o.z-z) < 12 && n < 50 {
				n++
				vm.Step(40)
				vm.Mem(300)
				l.Set(float64(n), whoIs(o))
			}
		}
		return give(l)
	})
	vm.Def("send", func(vm *lua.VM, a []lua.Value) []lua.Value { // to the other computers in this home
		s := vm.ArgStr("send", a, 0)
		if len(s) > 500 {
			vm.Fail("a message can have 500 letters")
		}
		vm.Step(20 + len(t.comps))
		for _, o := range t.comps {
			if o != c && o.h == h {
				o.push("message", o.handler("message"), s, c.p.Name)
			}
		}
		return none()
	})

	// remembering
	vm.Def("save", func(vm *lua.VM, a []lua.Value) []lua.Value {
		k := vm.ArgStr("save", a, 0)
		vm.Step(100 + len(c.p.Data)*4)
		if len(k) > 40 {
			vm.Fail("a name for save() can have 40 letters")
		}
		var v lua.Value
		if len(a) > 1 {
			v = a[1]
		}
		switch x := v.(type) {
		case nil, bool, string:
		case float64:
			if x != x || math.IsInf(x, 0) {
				vm.Fail("save() cannot keep a number that is not finite")
			}
		default:
			vm.Fail("save() keeps text, numbers and true or false, not a %s", lua.TypeOf(v))
		}
		size := len(k) + 16
		if s, ok := v.(string); ok {
			if s = strings.ToValidUTF8(s, "?"); len(s) > 1000 {
				vm.Fail("one saved text can have 1000 letters")
			}
			v = s
			size += len(s)
		}
		k = strings.ToValidUTF8(k, "?")
		if v == nil {
			delete(c.p.Data, k)
		} else {
			if c.p.Data == nil {
				c.p.Data = map[string]any{}
			}
			for q, w := range c.p.Data {
				if q != k {
					size += len(q) + 16
					if s, ok := w.(string); ok {
						size += len(s)
					}
				}
			}
			if size > 8000 {
				vm.Fail("this computer's memory is full (8000 letters)")
			}
			c.p.Data[k] = v
		}
		t.touchHome(h)
		return none()
	})
	vm.Def("load", func(vm *lua.VM, a []lua.Value) []lua.Value {
		if v, ok := c.p.Data[vm.ArgStr("load", a, 0)]; ok {
			if s, isS := v.(string); isS {
				return give(vm.Str(s))
			}
			return give(v)
		}
		if len(a) > 1 {
			return give(a[1])
		}
		return give(nil)
	})

	// things in the home that have a name
	vm.Def("thing", func(vm *lua.VM, a []lua.Value) []lua.Value {
		name := clean(txt(vm, a, 0, 100), 20)
		vm.Step(200 + 2*len(h.Labels))
		vm.Mem(1500)
		var ids []int
		for id, n := range h.Labels {
			if n == name {
				ids = append(ids, id)
			}
		}
		if len(ids) == 0 {
			vm.Fail("nothing here is called %q. While building, choose Change, tap a piece, then Name", name)
		}
		o := vm.Table()
		change := func(f func(v *over)) {
			for _, id := range ids {
				if h.find(id) < 0 || !c.bMove.take(t.Now(), 30, 60, 1) {
					continue
				}
				m := t.overs[h.ID]
				if m == nil {
					m = map[int]over{}
					t.overs[h.ID] = m
				}
				v := m[id]
				was := v
				f(&v)
				if v == was {
					continue
				}
				m[id] = v
				c.moved[id] = true
				t.toHome(h, obj{"t": "ov", "id": h.ID, "r": id, "o": v})
			}
		}
		meth := func(n string, f func(vm *lua.VM, a []lua.Value)) {
			o.Set(n, &lua.Go{Name: n, F: func(vm *lua.VM, a []lua.Value) []lua.Value {
				if len(a) == 0 || a[0] != lua.Value(o) {
					vm.Fail("write thing:%s() with a colon", n)
				}
				vm.Step(10 + len(ids))
				f(vm, a[1:])
				return give(o)
			}})
		}
		meth("hide", func(vm *lua.VM, a []lua.Value) { change(func(v *over) { v[4] = 1 }) })
		meth("show", func(vm *lua.VM, a []lua.Value) { change(func(v *over) { v[4] = 0 }) })
		meth("reset", func(vm *lua.VM, a []lua.Value) { change(func(v *over) { *v = over{} }) })
		meth("turn", func(vm *lua.VM, a []lua.Value) {
			n := int(math.Max(-1e6, math.Min(1e6, vm.OptNum("turn", a, 0, 1))))
			change(func(v *over) { v[3] = ((v[3]+n)%4 + 4) % 4 })
		})
		meth("paint", func(vm *lua.VM, a []lua.Value) {
			n := vm.ArgNum("paint", a, 0)
			if !(n >= 1 && n <= 24) {
				vm.Fail("paint() takes a colour from 1 to 24, counted along the palette")
			}
			change(func(v *over) { v[5] = int(n) })
		})
		meth("move", func(vm *lua.VM, a []lua.Value) { // metres from where it was built
			var d [3]int
			for i := range d {
				m := vm.OptNum("move", a, i, 0)
				if !(m >= -20 && m <= 20) {
					vm.Fail("move() takes metres, up to 20 each way")
				}
				d[i] = int(math.Round(m * []float64{2, 4, 2}[i]))
			}
			change(func(v *over) { v[0], v[1], v[2] = d[0], d[1], d[2] })
		})
		o.Set("hidden", &lua.Go{Name: "hidden", F: func(vm *lua.VM, a []lua.Value) []lua.Value { return give(t.overs[h.ID][ids[0]][4] == 1) }})
		return give(o)
	})

	// candles. Money a program takes goes into its own till, and it can only
	// pay out what is in there, so a mistake can never empty the owner's purse.
	vm.Def("till", func(vm *lua.VM, a []lua.Value) []lua.Value { return give(float64(c.p.Till)) })
	vm.Def("charge", func(vm *lua.VM, a []lua.Value) []lua.Value {
		var w lua.Value
		if len(a) > 0 {
			w = a[0]
		}
		o := t.person(c, vm, "charge", w)
		n := vm.ArgNum("charge", a, 1)
		what := clean(txt(vm, a, 2, 300), 60)
		fn := vm.ArgFunc("charge", a, 3)
		if !(n >= 1 && n <= 999) || n != math.Trunc(n) {
			vm.Fail("charge() takes a whole price from 1 to 999")
		}
		if o == nil || len(c.owes) >= 20 || t.Now().Unix()-c.asked[o.H] < 5 || o.P.Blocks[t.holder(h)] {
			return give(false)
		}
		for _, x := range c.owes {
			if x.h == o.H {
				return give(false) // one question at a time
			}
		}
		c.asked[o.H] = t.Now().Unix()
		if len(c.asked) > 200 {
			c.asked = map[string]int64{o.H: t.Now().Unix()}
		}
		t.payTok++
		c.owes[t.payTok] = owed{o.H, int(n), fn, t.Now().Unix()}
		vm.Keep.Set(fmt.Sprintf("owe%d", t.payTok%20), fn)
		t.send(o, obj{"t": "pay", "id": h.ID, "r": c.id, "tok": t.payTok, "n": int(n), "what": what, "by": c.p.Name, "home": h.Name})
		return give(true)
	})
	vm.Def("pay", func(vm *lua.VM, a []lua.Value) []lua.Value {
		var w lua.Value
		if len(a) > 0 {
			w = a[0]
		}
		o := t.person(c, vm, "pay", w)
		n := vm.ArgNum("pay", a, 1)
		if !(n >= 1 && n <= 999) || n != math.Trunc(n) {
			vm.Fail("pay() takes a whole number from 1 to 999")
		}
		if o == nil || c.p.Till < int(n) {
			return give(false)
		}
		c.p.Till -= int(n)
		o.P.Coins += int(n)
		t.touchHome(h)
		t.touch(o.P)
		t.coins(o, int(n), "from "+c.p.Name)
		return give(true)
	})
}

// keepTimers lets the memory check see the functions timers hold.
func (t *Town) keepTimers(c *computer) {
	l := lua.NewTable()
	for i, x := range c.timers {
		l.Set(float64(i+1), x.fn)
	}
	c.vm.Keep.Set("timers", l)
}

// ---- what people send about computers ----

func (t *Town) comp(c *Client, m *in) {
	h := t.Homes[m.ID]
	if h == nil {
		return
	}
	cp := t.comps[compKey(h, m.R)]
	switch m.A {
	case "use":
		if cp == nil || !c.bChat.take(t.Now(), 3, 8, 0.4) {
			return
		}
		if x, _, z, ok := t.spotOf(cp); ok && t.place_(c) == h.ID && math.Hypot(c.x-x, c.z-z) < useRange {
			cp.push("use", cp.handler("use"), whoIs(c))
		}
		return
	case "pay":
		if cp == nil {
			return
		}
		o, ok := cp.owes[m.V]
		if !ok || o.h != c.H {
			return
		}
		delete(cp.owes, m.V)
		if m.On && c.P.Coins >= o.n && t.Now().Unix()-o.at <= 60 && cp.err == "" {
			c.P.Coins -= o.n
			cp.p.Till += o.n
			t.touch(c.P)
			t.touchHome(h)
			t.coins(c, -o.n, "")
			cp.push("paid", o.fn, whoIs(c), true)
		} else {
			cp.asked[c.H] = t.Now().Unix() + 25 // said no: leave them alone for a while
			cp.push("paid", o.fn, whoIs(c), false)
		}
		return
	}
	if !t.mayBuild(c, h) && !(c.P.Role != "" && (m.A == "get" || m.A == "power" && !m.On)) {
		return
	}
	if _, ok := h.computerAt(m.R); !ok {
		return
	}
	p := h.Progs[m.R]
	switch m.A {
	case "get":
	case "put":
		if len(m.M) > maxSource {
			t.toast(c, "A program can have %d letters. This one has %d.", maxSource, len(m.M))
			return
		}
		if p == nil {
			if h.Progs == nil {
				h.Progs = map[int]*Prog{}
			}
			p = &Prog{}
			h.Progs[m.R] = p
		}
		t.recordProg(h, c, m.R, p)
		p.Src, p.On = strings.ToValidUTF8(m.M, "?"), true
		if p.Name = clean(m.N, 24); p.Name == "" {
			p.Name = "Computer"
		}
		c.P.Trace = true
		t.stopComputer(h, m.R)
		t.startComputer(h, m.R)
		t.logAct(c, "programmed", p.Name+" at "+h.Name)
	case "power":
		if p == nil {
			return
		}
		p.On = m.On
		t.stopComputer(h, m.R)
		t.startComputer(h, m.R)
	case "till":
		if p == nil || !t.runs(c, h) || p.Till == 0 {
			return
		}
		n := p.Till
		p.Till = 0
		if h.Public { // what a public place earns goes towards what the town is building
			if t.fund("", n) > 0 {
				t.toast(c, "%d candles went towards what the town is building.", n)
			}
			return
		}
		c.P.Coins += n
		t.touch(c.P)
		t.coins(c, n, "from the till")
	default:
		return
	}
	if m.A != "get" {
		t.touchHome(h)
	}
	v := obj{"t": "prog", "id": h.ID, "r": m.R, "name": "", "src": "", "on": false, "till": 0, "log": []string{}, "err": "", "off": t.St.NoScripts}
	if p != nil {
		v["name"], v["src"], v["on"], v["till"] = p.Name, p.Src, p.On, p.Till
	}
	if cp := t.comps[compKey(h, m.R)]; cp != nil {
		v["log"], v["err"] = append([]string{}, cp.log...), cp.err
	}
	t.send(c, v)
}

// label gives a piece a name that programs can use. Several may share one.
func (t *Town) label(c *Client, m *in) {
	h := t.Homes[m.ID]
	if h == nil || !t.mayBuild(c, h) || h.find(m.R) < 0 {
		return
	}
	n := clean(m.N, 20)
	if n == "" {
		delete(h.Labels, m.R)
	} else {
		if h.Labels == nil {
			h.Labels = map[int]string{}
		}
		h.Labels[m.R] = n
	}
	t.touchHome(h)
	t.toHome(h, obj{"t": "label", "id": h.ID, "r": m.R, "n": n})
}

// pieceGone tidies up after a removed piece. A till's candles go to the owner.
func (t *Town) pieceGone(h *Home, id int) {
	delete(h.Labels, id)
	if t.overs[h.ID] != nil {
		delete(t.overs[h.ID], id)
	}
	p := h.Progs[id]
	if p == nil {
		return
	}
	t.stopComputer(h, id)
	if o := t.People[t.holder(h)]; o != nil && p.Till > 0 {
		o.Coins += p.Till
		t.touch(o)
		if oc := t.byH[t.holder(h)]; oc != nil {
			t.coins(oc, p.Till, "from the till")
		}
	}
	delete(h.Progs, id)
}

func (h *Home) computers() int {
	n := 0
	for _, p := range h.Pieces {
		if p[1] == kComputer {
			n++
		}
	}
	return n
}

// welcomeProgram comes with the workshop home, to be taken apart.
const welcomeProgram = `-- A friendly doorbell. Change it and press Run.
color("mint")
show("Hello! I am a small computer.\n\nPress me.")

local visits = load("visits", 0)

on("near", function(who)
  visits = visits + 1
  save("visits", visits)
  write(7, "Visitors: " .. visits)
  say("Welcome, " .. who.name .. "!")
end)

on("use", function(who)
  play("bells", math.random(1, 8))
  show(who.name .. " rolled a " .. math.random(1, 6) .. "\n\nTry saying\n!hello")
end)

on("say", function(who, words)
  say(who.name .. " said " .. words)
end)
`
