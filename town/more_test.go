package town

import (
	"crypto/ed25519"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"os"
	"strings"
	"testing"
	"time"
)

// lab gives ann a home with one computer in front of her.
func lab(w *world) (*actor, *Home, int) {
	a := w.join("ann")
	a.say(`{"t":"claim","v":0}`)
	h := w.Homes[a.c.P.Home]
	a.say(`{"t":"piece","id":%d,"a":"add","p":[0,45,8,0,14,0,3]}`, h.ID)
	r := h.Next
	s, _ := homeSpot(h)
	a.c.x, a.c.z = s.world(4, 8)
	return a, h, r
}

func (a *actor) program(h *Home, r int, src string) {
	m, _ := json.Marshal(map[string]any{"t": "comp", "a": "put", "id": h.ID, "r": r, "n": "Test", "m": src})
	a.say("%s", string(m))
}

func (w *world) ticks(n int) {
	for i := 0; i < n; i++ {
		w.now = w.now.Add(100 * time.Millisecond)
		w.Step()
	}
}

func TestComputerBasics(t *testing.T) {
	w := setup(t)
	a, h, r := lab(w)
	a.program(h, r, `local n = load("n", 0)
on("use", function(who) n = n + 1 save("n", n) write(1, "hi " .. who.name) show("Pressed " .. n) end)
on("say", function(who, words) say("you said " .. words) end)
on("near", function(who) print("near", who.name) end)
every(1, function() write(8, clock()) end)`)
	w.ticks(8)
	a.say(`{"t":"comp","a":"use","id":%d,"r":%d}`, h.ID, r)
	w.ticks(8)
	c := w.comps[compKey(h, r)]
	if c == nil || c.err != "" || c.screen[0] != "Pressed 1" || c.log[0] != "near ann" {
		t.Fatalf("%+v", c)
	}
	a.say(`{"t":"say","k":"near","m":"ordinary talk"}`)
	a.say(`{"t":"say","k":"near","m":"!secret words"}`)
	w.ticks(5)
	if a.f.saw("you said ordinary") || !a.f.saw("you said secret words") {
		t.Fatal("computers should hear only what starts with !")
	}
	if c.screen[7] == "" {
		t.Fatal("timer")
	}
	// it rests when everyone has gone, and remembers
	w.Leave(a.c)
	w.ticks(700)
	if len(w.comps) != 0 {
		t.Fatal("still running with nobody there")
	}
	w.Flush(true)
	w.open()
	if w.Homes[h.ID].Progs[r].Data["n"] != 1.0 {
		t.Fatal("forgot")
	}
}

func TestStrangersCannotProgram(t *testing.T) {
	w := setup(t)
	a, h, r := lab(w)
	a.program(h, r, `x = 1`)
	b := w.join("bob")
	b.program(h, r, `x = 2`)
	b.say(`{"t":"comp","a":"power","id":%d,"r":%d,"on":false}`, h.ID, r)
	b.say(`{"t":"comp","a":"get","id":%d,"r":%d}`, h.ID, r)
	b.say(`{"t":"label","id":%d,"r":1,"n":"mine"}`, h.ID)
	b.say(`{"t":"hist","id":%d}`, h.ID)
	b.say(`{"t":"log"}`)
	if h.Progs[r].Src != "x = 1" || !h.Progs[r].On || b.f.last("prog") != nil || len(h.Labels) != 0 || b.f.last("hist") != nil || b.f.last("log") != nil {
		t.Fatal("a stranger got in")
	}
}

func TestDoorsMoveAndComeBack(t *testing.T) {
	w := setup(t)
	a, h, r := lab(w)
	door := h.Pieces[20]
	a.say(`{"t":"label","id":%d,"r":%d,"n":"door"}`, h.ID, door[0])
	a.program(h, r, `local d = thing("door") on("use", function() if d:hidden() then d:show() else d:hide():move(0, 1, 0):paint(5) end end)`)
	w.ticks(6)
	if c := w.comps[compKey(h, r)]; c.err != "" {
		t.Fatal(c.err)
	}
	a.say(`{"t":"comp","a":"use","id":%d,"r":%d}`, h.ID, r)
	w.ticks(2)
	if w.overs[h.ID][door[0]] != (over{0, 4, 0, 0, 1, 5}) || h.Pieces[20] != door {
		t.Fatal(w.overs[h.ID])
	}
	a.say(`{"t":"comp","a":"power","id":%d,"r":%d,"on":false}`, h.ID, r)
	if len(w.overs[h.ID]) != 0 {
		t.Fatal("the door stayed gone")
	}
}

func (w *world) candles() int {
	n := total(w)
	for _, h := range w.Homes {
		for _, p := range h.Progs {
			n += p.Till
		}
	}
	return n
}

func TestVendingMachine(t *testing.T) {
	w := setup(t)
	a, h, r := lab(w)
	b := w.join("bob")
	b.c.x, b.c.z = a.c.x, a.c.z
	before := w.candles()
	a.program(h, r, `on("use", function(who) charge(who, 7, "a cold drink", function(who, paid) if paid then say("Enjoy!") pay(who, 2) pay(who, 500) else say("Maybe later") end end) end)`)
	w.ticks(6)
	use := func() { b.say(`{"t":"comp","a":"use","id":%d,"r":%d}`, h.ID, r); w.ticks(2) }
	use()
	p := b.f.last("pay")
	if p == nil || p["n"] != 7.0 || b.c.P.Coins != 20 {
		t.Fatal("must ask first", p)
	}
	yes := func(x *actor) {
		x.say(`{"t":"comp","a":"pay","id":%d,"r":%d,"v":%v,"on":true}`, h.ID, r, p["tok"])
		w.ticks(3)
	}
	yes(a) // someone else cannot agree for him
	yes(b)
	yes(b) // nor can he be charged twice for one yes
	if b.c.P.Coins != 15 || h.Progs[r].Till != 5 || w.candles() != before {
		t.Fatal(b.c.P.Coins, h.Progs[r].Till)
	}
	b.say(`{"t":"comp","a":"till","id":%d,"r":%d}`, h.ID, r)
	w.ticks(60)
	use()
	p = b.f.last("pay")
	b.say(`{"t":"comp","a":"pay","id":%d,"r":%d,"v":%v,"on":false}`, h.ID, r, p["tok"])
	n := len(b.f.got)
	w.ticks(60)
	use()
	for _, m := range b.f.got[n:] {
		if m["t"] == "pay" {
			t.Fatal("asked again straight after a no")
		}
	}
	a.say(`{"t":"piece","id":%d,"a":"del","p":[%d,0,0,0,0,0,0]}`, h.ID, r) // the till goes to the owner
	if a.c.P.Coins != 25 || w.candles() != before {
		t.Fatal(a.c.P.Coins)
	}
}

// Programs that try to make the town slow, wrong or full.
var greedy = []string{
	`while true do end`,
	`every(0.2, function() while true do end end)`,
	`for i = 1, 100 do every(0.2, function() end) end`,
	`on("near", function() local s = "x" while true do s = s .. s end end)`,
	`every(0.2, function() for i = 1, 1e9 do people() end end)`,
	`every(0.2, function() local s = ("x"):rep(65000) while true do show(s) end end)`,
	`every(0.2, function() local s = ("x"):rep(65000) while true do write(1, s) end end)`,
	`every(0.2, function() local s = ("x"):rep(65000) while true do print(s) end end)`,
	`every(0.2, function() local s = ("x "):rep(30000) while true do say(s) end end)`,
	`every(0.2, function() while true do pcall(thing, ("x"):rep(60000)) end end)`,
	`every(0.2, function() local t, s = {}, ("k"):rep(60000) while true do t[s] = 1 end end)`,
	`every(0.2, function() local a, b = ("k"):rep(60000), ("k"):rep(60000) local x while true do x = a == b end end)`,
	`every(0.2, function() while true do save("k", 1) end end)`,
	`for i = 1, 1000 do save("k" .. i, ("x"):rep(900)) end`,
	`save("n", 0/0)`, `save("n", 1/0)`, `save("t", {})`, `save("bad", "\255\254")  show("\255\254") say("\255") print("\255")`,
	`every(0.2, function() while true do send(("x"):rep(400)) end end) on("message", function(m) send(m) end)`,
	`every(0.2, function() while true do play("bells", 3) end end)`,
	`on("near", function(w) while true do charge(w, 1, "x", function() end) end end)`,
	`pay({id = 5}, 1)`, `pay({id = "zzzzzzzz"}, 1)`, `charge(nil, 1, "x", print)`, `charge({id="x"}, -5, "x", print)`, `charge({id="x"}, 1.5, "x", print)`,
	`thing("nope")`, `thing()`, `on("boom", print)`, `every(0, print)`, `every(0/0, print)`, `every(1/0, print)`, `write(0/0, "x")`, `write(1e300, "x")`, `color("ultraviolet")`,
	`local d = thing("floor") every(0.2, function() for i = 1, 1e6 do d:turn(i):move(0/0, 1) end end)`,
	`local d = thing("floor") d.turn(1)`, `local d = thing("floor") d:turn(1/0) d:turn(0/0) d:paint(99)`,
	`on("say", function() error({}) end)`, `on("use", 5)`, `cancel(1e300)`, `cancel(0/0)`, `after(1, nil)`,
}

func TestGreedyPrograms(t *testing.T) {
	w := setup(t)
	a, h, r := lab(w)
	rs := []int{r}
	for i := 0; i < 3; i++ {
		a.say(`{"t":"piece","id":%d,"a":"add","p":[0,45,%d,0,16,0,3]}`, h.ID, 2+i*2)
		rs = append(rs, h.Next)
	}
	a.say(`{"t":"piece","id":%d,"a":"add","p":[0,45,-2,0,16,0,3]}`, h.ID)
	if h.computers() != maxComputers {
		t.Fatal("too many computers", h.computers())
	}
	a.say(`{"t":"label","id":%d,"r":%d,"n":"floor"}`, h.ID, h.Pieces[21][0])
	b := w.join("bob")
	b.c.x, b.c.z = a.c.x, a.c.z
	a.f.quiet, b.f.quiet = true, true
	var worst time.Duration
	for _, src := range greedy {
		for _, x := range rs {
			a.program(h, x, src)
		}
		b.say(`{"t":"say","k":"near","m":"!go"}`)
		slow := 0 // one slow tick may be this machine's doing; several are the program's
		for i := 0; i < 40; i++ {
			w.now = w.now.Add(100 * time.Millisecond)
			s := time.Now()
			w.Step()
			d := time.Since(s)
			worst = max(worst, d)
			if d > 30*time.Millisecond*raceFactor {
				slow++
			}
			a.f.bin, b.f.bin = nil, nil
		}
		if slow > 3 {
			t.Errorf("%d slow ticks: %s", slow, src)
		}
	}
	t.Log("slowest tick", worst)
	if w.Panics != 0 {
		t.Fatal("panic")
	}
	w.Flush(true) // whatever they saved must still be valid JSON
	w.open()
	if len(w.Homes[h.ID].Progs) != maxComputers {
		t.Fatal("lost programs")
	}
}

func TestProgramsTravel(t *testing.T) {
	w := setup(t)
	a, b := w.join("ann"), w.join("bob")
	doc, _ := json.Marshal(map[string]any{"porchlight": "making", "n": "Bell", "mk": a.key, "mn": "ann", "p": [][]int{{45, 0, 0, 0, 0, 4}, {13, 0, 0, 4, 1, 5}},
		"s": []map[string]any{{"i": 0, "n": "Bell", "src": `say("ding")`}, {"i": 1, "l": "lamp"}}})
	m, _ := json.Marshal(map[string]any{"t": "make", "doc": string(doc), "sig": hex.EncodeToString(ed25519.Sign(a.priv, doc)), "v": 0})
	a.say("%s", string(m))
	id := 0
	for id = range w.St.Makings {
	}
	if id == 0 || !w.St.Makings[id].Runs {
		t.Fatal("not made")
	}
	b.say(`{"t":"claim","v":0}`)
	b.say(`{"t":"trade","a":"buy","id":%d}`, id)
	h := w.Homes[b.c.P.Home]
	b.say(`{"t":"stamp","id":%d,"v":%d,"p":[0,0,2,0,14,1,0]}`, h.ID, id)
	if len(h.Progs) != 1 || h.Progs[h.Next-1].Src != `say("ding")` || h.Labels[h.Next] != "lamp" {
		t.Fatal(h.Progs, h.Labels)
	}
	b.say(`{"t":"export","k":"file"}`)
	e := b.f.last("export")
	c := w.join("cyd")
	c.say(`{"t":"claim","v":1}`)
	j, _ := json.Marshal(map[string]any{"t": "import", "ps": e["p"], "pr": e["pr"]})
	c.say("%s", string(j))
	g := w.Homes[c.c.P.Home]
	if len(g.Progs) != 1 || len(g.Labels) != 1 || len(g.Pieces) != len(h.Pieces) {
		t.Fatal("import lost programs", len(g.Progs), len(g.Labels))
	}
}

func TestTakingBackOnePersonsChanges(t *testing.T) {
	w := setup(t)
	a, h, r := lab(w)
	b := w.join("bob")
	befriend(a, b)
	a.program(h, r, `print("ann's")`)
	a.say(`{"t":"home","a":"builder","h":"%s","on":true}`, b.c.H)
	w.now = w.now.Add(2 * time.Hour)
	start, _ := json.Marshal(h.Pieces)
	n0 := len(h.Pieces)
	// bob wrecks the place
	b.say(`{"t":"piece","id":%d,"a":"add","p":[0,12,6,0,18,0,8]}`, h.ID)
	mine := h.Next
	b.say(`{"t":"piece","id":%d,"a":"add","p":[0,12,8,0,18,0,8]}`, h.ID)
	b.say(`{"t":"piece","id":%d,"a":"del","p":[1,0,0,0,0,0,0]}`, h.ID)
	p := h.Pieces[4]
	p[6] = 23
	b.say(`{"t":"piece","id":%d,"a":"set","p":[%d,%d,%d,%d,%d,%d,%d]}`, h.ID, p[0], p[1], p[2], p[3], p[4], p[5], p[6])
	p[6] = 22
	b.say(`{"t":"piece","id":%d,"a":"set","p":[%d,%d,%d,%d,%d,%d,%d]}`, h.ID, p[0], p[1], p[2], p[3], p[4], p[5], p[6])
	b.program(h, r, `print("bob was here")`)
	b.say(`{"t":"piece","id":%d,"a":"del","p":[%d,0,0,0,0,0,0]}`, h.ID, r) // the computer itself
	// meanwhile ann repaints one of his blocks, so that one is hers now
	a.say(`{"t":"piece","id":%d,"a":"set","p":[%d,12,6,0,18,0,2]}`, h.ID, mine)
	a.say(`{"t":"hist","id":%d}`, h.ID)
	var v map[string]any
	for _, x := range a.f.last("hist")["l"].([]any) {
		if x.(map[string]any)["n"] == "bob" {
			v = x.(map[string]any)
		}
	}
	if v == nil || v["add"] != 2.0 || v["del"] != 2.0 || v["set"] != 2.0 || v["prog"] != 1.0 {
		t.Fatal(v)
	}
	b.say(`{"t":"hist","a":"undo","id":%d,"h":"%s","w":0,"v":%d}`, h.ID, a.c.H, int64(1)<<40) // he cannot
	a.say(`{"t":"hist","a":"undo","id":%d,"h":"%s","w":%.0f,"v":%.0f}`, h.ID, b.c.H, v["from"], v["to"])
	if len(h.Pieces) != n0+1 || h.find(mine) < 0 || h.Progs[r] == nil || h.Progs[r].Src != `print("ann's")` {
		t.Fatal("not put back", len(h.Pieces), n0, h.Progs[r])
	}
	var want []Piece
	json.Unmarshal(start, &want)
	for _, q := range want {
		if i := h.find(q[0]); i < 0 || h.Pieces[i] != q {
			t.Fatal("piece differs", q)
		}
	}
	// a host can do the same across the town
	b.say(`{"t":"piece","id":%d,"a":"del","p":[2,0,0,0,0,0,0]}`, h.ID)
	c := w.join("cyd")
	c.say(`{"t":"host","a":"undo","h":"%s"}`, b.c.H)
	if h.find(2) >= 0 {
		t.Fatal("not a host")
	}
	c.say(`{"t":"host","a":"claim","m":"%s"}`, w.HostCode)
	c.say(`{"t":"host","a":"undo","h":"%s"}`, b.c.H)
	if h.find(2) < 0 {
		t.Fatal("host could not undo")
	}
	c.say(`{"t":"log","h":"%s"}`, b.c.H)
	if !strings.Contains(fmt.Sprint(c.f.last("log")), "removed things at") {
		t.Fatal(c.f.last("log"))
	}
}

func TestTownList(t *testing.T) {
	w := setup(t)
	a := w.join("ann")
	a.say(`{"t":"host","a":"list","on":true,"m":"https://here.example","n":"A quiet place"}`)
	if w.St.Listed {
		t.Fatal("anyone can list it")
	}
	a.say(`{"t":"host","a":"claim","m":"%s"}`, w.HostCode)
	a.say(`{"t":"host","a":"list","on":true,"m":"https://here.example","n":"A quiet place"}`)
	if !w.HeardFrom("https://pines.example/", "Hollow\u202e Pines", "x", 5, true) || w.HeardFrom("https://pines.example/", "Hollow Pines", "x", 5, true) {
		t.Fatal("introduce once")
	}
	w.HeardFrom("https://shy.example/", "Shy", "", 1, false)
	w.HeardFrom("https://here.example/", "Me", "", 1, true)
	if k := w.KnownTowns(); fmt.Sprint(k) != "[https://here.example/ https://pines.example/]" {
		t.Fatal(k)
	}
	a.say(`{"t":"host","a":"hide","m":"https://pines.example/","on":true}`)
	w.HeardFrom("https://pines.example/", "Hollow Pines", "x", 5, true)
	if !w.Knows("https://pines.example/") || len(w.listings()) != 0 {
		t.Fatal("hidden towns stay hidden")
	}
	w.HeardFrom("https://old.example/", "Old", "", 1, true)
	w.now = w.now.Add(8 * 24 * time.Hour)
	w.ToCheck(20)
	if w.St.Known["https://old.example/"] != nil {
		t.Fatal("silent towns should drop off")
	}
	for i := 0; i < 700; i++ {
		w.HeardFrom(fmt.Sprintf("https://t%d.example/", i), "x", "", 1, true)
	}
	if len(w.St.Known) > maxKnown || len(w.KnownTowns()) > 101 {
		t.Fatal("list grows without end")
	}
}

// Every example in the editor has to work as given.
func TestExamplesRun(t *testing.T) {
	b, err := os.ReadFile("../web/src/examples.json")
	if err != nil {
		t.Skip()
	}
	var ex []struct{ N, Src string }
	if json.Unmarshal(b, &ex) != nil || len(ex) < 5 {
		t.Fatal("examples")
	}
	for _, e := range ex {
		w := setup(t)
		a, h, r := lab(w)
		for i, n := range []string{"door", "lamp"} {
			a.say(`{"t":"label","id":%d,"r":%d,"n":"%s"}`, h.ID, h.Pieces[20+i][0], n)
		}
		a.program(h, r, e.Src)
		for i := 0; i < 12; i++ {
			a.say(`{"t":"comp","a":"use","id":%d,"r":%d}`, h.ID, r)
			a.say(`{"t":"say","k":"near","m":"!%s"}`, []string{"lantern", "2", "50", "1", "3", "hello"}[i%6])
			w.ticks(12)
			if p := a.f.last("pay"); p != nil {
				a.say(`{"t":"comp","a":"pay","id":%d,"r":%d,"v":%v,"on":%v}`, h.ID, r, p["tok"], i%2 == 0)
			}
			w.ticks(60)
		}
		c := w.comps[compKey(h, r)]
		if c == nil || c.err != "" {
			t.Errorf("%s: %v", e.N, c.err)
		}
	}
}
