package town

import (
	"os"
	"strings"
	"testing"
	"time"
)

func TestVisitorCounts(t *testing.T) {
	w := setup(t)
	a, b := w.join("Ana"), w.join("Bo")
	w.ticks(600)
	w.Leave(a.c)
	a = w.join("Ana") // twice in a day is one person
	d := w.St.Days[len(w.St.Days)-1]
	if d.Came != 2 || d.New != 2 || d.Peak != 2 || d.Sec < 50 {
		t.Fatalf("%+v", d)
	}
	w.Leave(a.c)
	w.Leave(b.c)
	w.now = w.now.Add(26 * time.Hour)
	a = w.join("Ana")
	w.join("Cy")
	if len(w.St.Days) != 2 || w.St.Days[0].Kept != 1 {
		t.Fatalf("%+v", w.St.Days)
	}
	if d := w.St.Days[1]; d.Came != 2 || d.New != 1 {
		t.Fatalf("%+v", d)
	}
	w.Leave(a.c)
	w.now = w.now.Add(24 * time.Hour)
	a = w.join("Ana") // coming back a third time does not count twice
	if w.St.Days[0].Kept != 1 {
		t.Fatal("kept twice")
	}
	w.do(a, obj{"t": "stats"})
	if a.f.last("stats") != nil {
		t.Fatal("anyone can read the counts")
	}
	a.c.P.Role = "host"
	w.do(a, obj{"t": "stats"})
	s := enc(a.f.last("stats"))
	if a.f.last("stats")["today"] != w.now.Format("2006-01-02") {
		t.Fatal("no date to count back from")
	}
	if a.f.last("stats") == nil || strings.Contains(string(s), a.c.H) || strings.Contains(string(s), "Ana") {
		t.Fatal("counts missing, or they name someone: ", string(s))
	}
}

func TestTownProjects(t *testing.T) {
	w := setup(t)
	a, b, c := w.join("Ana"), w.join("Bo"), w.join("Cy")
	a.c.P.Coins, b.c.P.Coins = 100, 100
	w.do(a, obj{"t": "proj", "a": "give", "v": 5000})
	if a.c.P.Coins != 0 || w.St.Proj["fountain"].Got != 100 {
		t.Fatal("gave more than they had, or less: ", a.c.P.Coins, w.St.Proj["fountain"].Got)
	}
	w.do(a, obj{"t": "proj", "a": "give", "v": -5})
	w.do(c, obj{"t": "proj", "a": "give", "v": 0})
	if a.c.P.Coins != 0 || c.c.P.Coins != startCandles || w.St.Proj["fountain"].Got != 100 {
		t.Fatal("odd amounts")
	}
	w.do(a, obj{"t": "proj", "a": "wish"})
	if c.f.last("wish") != nil {
		t.Fatal("a wish with no fountain")
	}
	w.Leave(a.c)
	w.do(b, obj{"t": "proj", "a": "give", "v": 80})
	if b.c.P.Coins != 50 || !w.built("fountain") || c.f.last("built") == nil || w.current() != "stage" {
		t.Fatal("only what was still needed is taken: ", b.c.P.Coins, w.current())
	}
	if n := w.People[a.c.H].News; len(n) != 1 || !strings.Contains(n[0].M, "fountain") {
		t.Fatal("the absent helper was not told")
	}
	if v := c.f.last("proj")["l"].([]any)[0].(map[string]any); v["n"] != 2.0 || v["done"] == 0.0 {
		t.Fatal("plaque", v)
	}
	// a wish costs a candle, which goes to the next thing
	at(b, 1, -14)
	at(c, 2, -15)
	w.do(b, obj{"t": "proj", "a": "wish"})
	if b.c.P.Coins != 49 || w.St.Proj["stage"].Anon != 1 || c.f.last("wish") == nil {
		t.Fatal("wish")
	}
	// the host picks what is next; nobody else does
	w.do(c, obj{"t": "host", "a": "project", "k": "wheel"})
	if w.current() != "stage" {
		t.Fatal("anyone can choose")
	}
	c.c.P.Role = "host"
	w.do(c, obj{"t": "host", "a": "project", "k": "wheel"})
	w.do(c, obj{"t": "host", "a": "project", "k": "fountain"})
	w.do(c, obj{"t": "host", "a": "project", "k": "nonsense"})
	if w.current() != "wheel" {
		t.Fatal("host's choice: ", w.current())
	}
	// leaving for good takes the name off the plaque, not the candles
	w.do(b, obj{"t": "forget", "m": "forget me"})
	if p := w.St.Proj["fountain"]; len(p.By) != 1 || p.Anon != 50 || p.Got != 150 {
		t.Fatalf("%+v", p)
	}
	w.Flush(true)
	if w2, err := New(w.st, w.Town.Now); err != nil || !w2.built("fountain") || w2.current() != "wheel" {
		t.Fatal("not kept")
	}
}

func TestStageCarries(t *testing.T) {
	w := setup(t)
	a, b := w.join("Ana"), w.join("Bo")
	at(a, 17, 30)
	a.c.y = 0.6
	at(b, -20, 10)
	w.do(a, obj{"t": "say", "k": "near", "m": "hello out there"})
	if b.f.saw("hello out there") {
		t.Fatal("heard from a stage that is not built")
	}
	w.proj("stage").Done = 1
	w.do(a, obj{"t": "say", "k": "near", "m": "hello again"})
	if !b.f.saw("hello again") {
		t.Fatal("the stage does not carry")
	}
	a.c.y = 0
	w.do(a, obj{"t": "say", "k": "near", "m": "from the ground"})
	if b.f.saw("from the ground") {
		t.Fatal("carries from beside the stage")
	}
}

func TestPublicBuildings(t *testing.T) {
	w := setup(t)
	a, b := w.join("Ana"), w.join("Bo")
	w.do(b, obj{"t": "host", "a": "public", "v": 6, "n": "Café"})
	if w.publicHomes() != 0 {
		t.Fatal("anyone can open one")
	}
	a.c.P.Role = "host"
	w.do(a, obj{"t": "host", "a": "public", "v": 6, "n": "Café"})
	var h *Home
	for _, x := range w.Homes {
		if x.Public {
			h = x
		}
	}
	if h == nil || h.Lot < 0 || len(h.Pieces) != len(building(6)) || a.c.P.Home != 0 {
		t.Fatal("no café")
	}
	add := obj{"t": "piece", "id": h.ID, "a": "add", "p": Piece{0, kChair, 9, 0, 9, 0, 3}}
	n := len(h.Pieces)
	w.do(b, add)
	w.do(b, obj{"t": "home", "a": "name", "id": h.ID, "n": "Mine now"})
	w.do(b, obj{"t": "home", "a": "style", "id": h.ID, "v": 0})
	w.do(b, obj{"t": "host", "a": "unpublic", "id": h.ID})
	if len(h.Pieces) != n || h.Name != "Café" || w.Homes[h.ID] == nil {
		t.Fatal("a visitor changed a public building")
	}
	if !w.mayEnter(b.c, h) {
		t.Fatal("a visitor cannot come in")
	}
	w.do(a, add)
	w.do(a, obj{"t": "home", "a": "name", "id": h.ID, "n": "Corner café"})
	if len(h.Pieces) != n+1 || h.Name != "Corner café" {
		t.Fatal("the host cannot look after it")
	}
	// it is not packed away when the host is gone, and a plan can be held there
	w.do(b, obj{"t": "event", "a": "add", "m": "Coffee", "w": w.now.Unix() + 3600, "id": h.ID})
	if len(w.St.Events) != 1 || w.St.Events[0].Home != h.ID {
		t.Fatal("plan at the café")
	}
	w.Leave(a.c)
	w.now = w.now.Add(60 * 24 * time.Hour)
	w.sweep(w.now)
	if h.Lot < 0 {
		t.Fatal("packed away")
	}
	// what its machines earn goes to the town
	if r, is := 0, false; true {
		for _, p := range h.Pieces {
			if p[1] == kComputer {
				r, is = p[0], true
			}
		}
		if !is {
			t.Fatal("the café has no computer")
		}
		a = w.join("Ana")
		h.Progs[r].Till = 12
		w.do(a, obj{"t": "comp", "a": "till", "id": h.ID, "r": r})
		if a.c.P.Coins != startCandles || w.St.Proj["fountain"].Anon != 12 || h.Progs[r].Till != 0 {
			t.Fatal("till: ", a.c.P.Coins, w.St.Proj["fountain"])
		}
	}
	w.do(a, obj{"t": "host", "a": "unpublic", "id": a.c.P.Home})
	w.do(a, obj{"t": "host", "a": "unpublic", "id": h.ID})
	if w.Homes[h.ID] != nil {
		t.Fatal("not closed")
	}
	for i := 0; i < maxPublic+3; i++ {
		w.do(a, obj{"t": "host", "a": "public", "v": i, "n": "Hall"})
	}
	if w.publicHomes() != maxPublic {
		t.Fatal(w.publicHomes())
	}
}

func TestFishing(t *testing.T) {
	w := setup(t)
	a, b := w.join("Ana"), w.join("Bo")
	w.do(a, obj{"t": "fish", "a": "cast"})
	if !a.c.fishAt.IsZero() {
		t.Fatal("fishing on dry land")
	}
	at(a, -15, -25)
	at(b, -14, -22)
	fishOnce := func(p *actor) map[string]any {
		p.f.got = nil
		w.do(p, obj{"t": "fish", "a": "cast"})
		for i := 0; i < 200 && p.f.last("fish")["a"] != "bite"; i++ {
			w.ticks(1)
		}
		if p.f.last("fish")["a"] != "bite" {
			t.Fatal("no bite")
		}
		w.Handle(p.c, enc(obj{"t": "fish", "a": "pull"}), false)
		return p.f.last("fish")
	}
	// too early, and too late
	w.do(a, obj{"t": "fish", "a": "cast"})
	w.Handle(a.c, enc(obj{"t": "fish", "a": "pull"}), false)
	if a.f.last("fish")["a"] != "away" || len(a.c.P.Fish) != 0 {
		t.Fatal("pulled before the bite and caught something")
	}
	w.do(a, obj{"t": "fish", "a": "cast"})
	w.ticks(200)
	if a.f.last("fish")["a"] != "away" || !a.c.fishAt.IsZero() {
		t.Fatal("a fish waits for ever")
	}
	// walking off ends it
	w.do(a, obj{"t": "fish", "a": "cast"})
	at(a, 0, 0)
	w.ticks(2)
	if !a.c.fishAt.IsZero() {
		t.Fatal("still fishing from the green")
	}
	at(a, -15, -25)
	seen := map[int]bool{}
	for i := 0; i < 400; i++ {
		v := fishOnce(a)
		if v["a"] != "got" {
			t.Fatal(v)
		}
		k := int(v["k"].(float64))
		seen[k] = true
		f, cm := fishes[k], int(v["cm"].(float64))
		if cm < f.lo || cm > f.hi || f.crowd > 1 {
			t.Fatal("a fish that should not be: ", k, cm)
		}
		if h := w.now.Hour(); f.from < f.to && (h < f.from || h >= f.to) {
			t.Fatal("caught at the wrong hour: ", k, h)
		}
		w.now = w.now.Add(20 * time.Minute)
	}
	if len(seen) < 12 || len(a.c.P.Fish) != len(seen) {
		t.Fatal("only", len(seen), "kinds in 400 casts over five days")
	}
	if w.St.Catch == nil || w.St.Catch.K >= fishJunk || !b.f.saw(`"t":"caught"`) {
		t.Fatal("no catch of the day, or the neighbour did not see")
	}
	if a.c.P.Earned == 0 {
		t.Fatal("no candles for the book")
	}
	w.Flush(true)
	if w2, err := New(w.st, w.Town.Now); err != nil || len(w2.People[a.c.H].Fish) != len(seen) {
		t.Fatal("the book was not kept")
	}
}

func TestFishListMatches(t *testing.T) {
	if len(fishes) != Fishes {
		t.Fatal(len(fishes))
	}
	b, err := os.ReadFile("../web/src/places.js")
	if err != nil {
		t.Skip("no client here")
	}
	s := string(b)
	i := strings.Index(s, "const FISH = [")
	if n := strings.Count(s[i:i+strings.Index(s[i:], "];")], "['"); n != Fishes {
		t.Fatalf("the client knows %d kinds, the town %d", n, Fishes)
	}
	for _, p := range projects {
		if !strings.Contains(s, "['"+p.id+"'") {
			t.Fatal("the client lacks ", p.id)
		}
	}
}
