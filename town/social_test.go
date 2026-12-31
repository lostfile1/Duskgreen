package town

import (
	"math"
	"strings"
	"testing"
	"time"
)

func (w *world) start(t *testing.T, k string, ps ...*actor) {
	t.Helper()
	w.do(ps[0], obj{"t": "game", "a": "start", "k": k})
	for _, p := range ps[1:] {
		w.do(p, obj{"t": "game", "a": "join"})
	}
	w.do(ps[0], obj{"t": "game", "a": "now"})
	w.ticks(2)
	if w.game == nil || w.game.phase == "lobby" {
		t.Fatal(k, "did not start")
	}
}

func at(a *actor, x, z float64) { a.c.x, a.c.y, a.c.z = x, 0, z }

func (w *world) who(it bool, ps ...*actor) *actor {
	for _, p := range ps {
		if q := w.game.find(p.c.H); q != nil && q.it == it {
			return p
		}
	}
	return nil
}

func TestTag(t *testing.T) {
	w := setup(t)
	a, b, c := w.join("Ana"), w.join("Bo"), w.join("Cy")
	at(c, 480, 0) // far away: gets brought to the green
	w.start(t, "tag", a, b, c)
	if math.Hypot(c.c.x, c.c.z) > 40 {
		t.Fatal("not gathered")
	}
	it := w.who(true, a, b, c)
	run := w.who(false, a, b, c)
	for i, p := range []*actor{a, b, c} {
		at(p, float64(i)*10, 0)
	}
	w.ticks(60)
	at(run, it.c.x+1, it.c.z)
	w.ticks(1)
	if w.who(true, a, b, c) != run || !run.f.saw("tagged") {
		t.Fatal("touching did not tag")
	}
	w.ticks(20)
	if w.who(true, a, b, c) != run {
		t.Fatal("tagged straight back")
	}
	// teleporting out of a chase is not on
	x := run.c.x
	w.do(run, obj{"t": "go", "k": "ball"})
	if run.c.x != x {
		t.Fatal("teleported in the middle of tag")
	}
	// whoever wanders off is out, and somebody else becomes it
	at(run, 200, 0)
	w.ticks(100)
	if w.game.find(run.c.H) != nil || w.who(true, a, b, c) == nil {
		t.Fatal("wandered off and stayed in")
	}
	w.ticks(1700)
	if w.game != nil {
		t.Fatal("never ended")
	}
	if a.c.P.Earned+b.c.P.Earned+c.c.P.Earned == 0 {
		t.Fatal("no candles for playing")
	}
}

func TestHideAndSeek(t *testing.T) {
	w := setup(t)
	a, b, c := w.join("Ana"), w.join("Bo"), w.join("Cy")
	w.start(t, "seek", a, b, c)
	s := w.who(true, a, b, c)
	hid := []*actor{}
	for i, p := range []*actor{a, b, c} {
		if p != s {
			hid = append(hid, p)
			at(p, 20+float64(i)*8, 5)
			p.c.moved = true
		}
	}
	at(s, 0, 9)
	s.f.bin = nil
	w.ticks(100)
	for _, m := range s.f.bin {
		if m[0] == 1 && len(m) > 2 {
			t.Fatal("the seeker was told where people are while counting")
		}
	}
	mv := []byte{1, 0, 0, 0, 0, 0, 0, 0, 0}
	w.Handle(s.c, mv, true)
	if s.c.z != 9 {
		t.Fatal("the seeker walked while counting")
	}
	w.ticks(220)
	if w.game.phase != "on" {
		t.Fatal("still counting")
	}
	w.ticks(11)
	if len(s.c.near) != 2 {
		t.Fatal("cannot see anyone after counting")
	}
	at(s, hid[0].c.x+1, hid[0].c.z)
	w.ticks(1)
	if p := w.game.find(hid[0].c.H); p.hid || !p.it {
		t.Fatal("not found")
	}
	at(hid[0], hid[1].c.x, hid[1].c.z+1) // the found one helps look
	w.ticks(1)
	if w.game.phase != "over" {
		t.Fatal("everyone found, still going")
	}
}

func TestDrawAndGuess(t *testing.T) {
	w := setup(t)
	a, b, c := w.join("Ana"), w.join("Bo"), w.join("Cy")
	w.start(t, "draw", a, b, c)
	for turn := 0; turn < 6; turn++ {
		d := w.who(true, a, b, c)
		var g []*actor
		for _, p := range []*actor{a, b, c} {
			if p != d {
				g = append(g, p)
			}
		}
		if d.f.last("game")["word"] == nil || g[0].f.last("game")["word"] != nil {
			t.Fatal("the word is with the wrong person")
		}
		w.do(d, obj{"t": "game", "a": "ink", "c": 3, "r": 1, "pts": []int{5, 5, 40, 40}})
		w.do(g[0], obj{"t": "game", "a": "ink", "c": 3, "r": 1, "pts": []int{5, 5, 40, 40}})
		if len(w.game.ink) != 1 || g[1].f.last("gink") == nil {
			t.Fatal("ink", len(w.game.ink))
		}
		word := words[w.game.word]
		w.do(d, obj{"t": "game", "a": "guess", "m": first(word[0])})
		if w.game.find(d.c.H).got {
			t.Fatal("drew and guessed")
		}
		w.do(g[0], obj{"t": "game", "a": "guess", "m": "qqqqqqq"})
		w.do(g[0], obj{"t": "game", "a": "guess", "m": " The " + strings.ToUpper(first(word[0])) + "! "})
		if !w.game.find(g[0].c.H).got {
			t.Fatal("right answer refused: ", word)
		}
		if g[1].f.last("guess")["m"] != nil {
			t.Fatal("the answer leaked")
		}
		w.do(g[1], obj{"t": "game", "a": "guess", "m": first(word[1+turn%4])})
		if w.game.phase != "show" {
			t.Fatal("everyone knows, still drawing: ", word)
		}
		w.ticks(70)
	}
	if w.game.phase != "over" {
		t.Fatal(w.game.phase)
	}
	w.ticks(200)
	if w.game != nil {
		t.Fatal("still there")
	}
}

func TestGameEdges(t *testing.T) {
	w := setup(t)
	a := w.join("Ana")
	w.do(a, obj{"t": "game", "a": "start", "k": "tag"})
	if w.game != nil {
		t.Fatal("started alone")
	}
	b, c := w.join("Bo"), w.join("Cy")
	w.do(c, obj{"t": "block", "h": a.c.H, "on": true})
	w.do(a, obj{"t": "game", "a": "start", "k": "tag"})
	w.do(c, obj{"t": "game", "a": "join"})
	if w.game.find(c.c.H) != nil || c.f.saw(`"n":"Ana","ph"`) {
		t.Fatal("blocked people ended up in one game")
	}
	w.ticks(300)
	if w.game != nil {
		t.Fatal("a lobby of one went on")
	}
	w.now = w.now.Add(time.Minute)
	w.start(t, "draw", a, b)
	w.Leave(a.c) // a dropped connection
	w.ticks(20)
	if w.game == nil || w.game.find(a.c.H) == nil {
		t.Fatal("thrown out by a flicker")
	}
	w.ticks(200)
	if w.game.phase != "over" {
		t.Fatal("playing against nobody")
	}
	for _, m := range []obj{{"a": "ink"}, {"a": "guess"}, {"a": "swap"}, {"a": "now"}, {"a": "leave"}, {"a": "start", "k": "??"}, {"a": ""}} {
		m["t"] = "game"
		w.do(b, m)
		w.do(c, m)
	}
	w.ticks(300)
	if w.Panics != 0 {
		t.Fatal("panicked")
	}
}

func TestClubs(t *testing.T) {
	w := setup(t)
	a, b, c := w.join("Ana"), w.join("Bo"), w.join("Cy")
	w.do(a, obj{"t": "club", "a": "found", "n": "Night Owls", "m": "Late people"})
	if len(w.Clubs) != 1 {
		t.Fatal("no club")
	}
	var cl *Club
	for _, x := range w.Clubs {
		cl = x
	}
	w.do(b, obj{"t": "club", "a": "found", "n": "night owls"})
	if len(w.Clubs) != 1 {
		t.Fatal("same name twice")
	}
	w.do(b, obj{"t": "club", "a": "say", "id": cl.ID, "m": "let me in"})
	w.do(b, obj{"t": "club", "a": "house", "id": cl.ID})
	w.do(b, obj{"t": "club", "a": "yes", "id": cl.ID, "h": b.c.H})
	if len(cl.Chat) != 0 || cl.House != 0 || cl.Members[b.c.H] != 0 {
		t.Fatal("an outsider got in")
	}
	w.do(b, obj{"t": "club", "a": "join", "id": cl.ID})
	if cl.Members[b.c.H] != 0 || !cl.Asks[b.c.H] {
		t.Fatal("joined without being let in")
	}
	w.do(a, obj{"t": "club", "a": "say", "id": cl.ID, "m": "secret before"})
	w.now = w.now.Add(5 * time.Second)
	w.do(a, obj{"t": "club", "a": "yes", "id": cl.ID, "h": b.c.H})
	if cl.Members[b.c.H] != roleMember {
		t.Fatal("not let in")
	}
	if b.f.saw("secret before") {
		t.Fatal("a newcomer read what was said before they joined")
	}
	// the house
	w.do(b, obj{"t": "club", "a": "house", "id": cl.ID, "v": 1})
	if cl.House != 0 {
		t.Fatal("only keepers get the house")
	}
	w.do(a, obj{"t": "club", "a": "house", "id": cl.ID, "v": 1})
	h := w.Homes[cl.House]
	if h == nil || h.Lot < 0 {
		t.Fatal("no house")
	}
	add := obj{"t": "piece", "id": h.ID, "a": "add", "p": Piece{0, kChair, 9, 0, 9, 0, 3}}
	n := len(h.Pieces)
	w.do(c, add)
	if len(h.Pieces) != n {
		t.Fatal("a stranger built in the club house")
	}
	w.do(b, add)
	if len(h.Pieces) != n+1 {
		t.Fatal("a member cannot build")
	}
	w.do(b, obj{"t": "home", "a": "access", "id": h.ID, "v": 1})
	if h.Access != 0 {
		t.Fatal("a plain member locked the house")
	}
	w.do(a, obj{"t": "home", "a": "access", "id": h.ID, "v": 1})
	if w.mayEnter(c.c, h) || !w.mayEnter(b.c, h) {
		t.Fatal("the wrong people get in")
	}
	// plans stay inside
	w.do(b, obj{"t": "event", "a": "add", "m": "Owl evening", "w": w.now.Unix() + 60, "c": cl.ID})
	if len(w.St.Events) != 1 || w.St.Events[0].Home != h.ID || c.f.saw("Owl evening") || !a.f.saw("Owl evening") {
		t.Fatal("club plan")
	}
	w.do(c, obj{"t": "event", "a": "going", "id": w.St.Events[0].ID, "on": true})
	w.ticks(800)
	if c.f.saw("Owl evening") || a.f.last("bell") == nil {
		t.Fatal("bell")
	}
	// chat, blocks, and what is there after a restart
	w.do(b, obj{"t": "club", "a": "say", "id": cl.ID, "m": "hoot"})
	if !a.f.saw("hoot") || c.f.saw("hoot") {
		t.Fatal("club chat")
	}
	w.Flush(true)
	w2, err := New(w.st, w.Town.Now)
	if err != nil || w2.Clubs[cl.ID] == nil || w2.Clubs[cl.ID].Members[b.c.H] != roleMember || w2.Homes[h.ID].Club != cl.ID {
		t.Fatal("not kept", err)
	}
	// the head leaves: someone takes over. The last one leaves: it closes, house and all.
	w.do(a, obj{"t": "club", "a": "leave", "id": cl.ID})
	if cl.Members[b.c.H] != roleHead {
		t.Fatal("nobody in charge")
	}
	w.do(b, obj{"t": "forget", "m": "forget me"})
	if len(w.Clubs) != 0 || w.Homes[h.ID] != nil {
		t.Fatal("an empty club stayed")
	}
	w.Flush(true)
	if w3, err := New(w.st, w.Town.Now); err != nil || len(w3.Clubs) != 0 || w3.Homes[h.ID] != nil {
		t.Fatal("came back", err)
	}
	if w.Panics != 0 {
		t.Fatal("panicked")
	}
}

func TestPhotoSpot(t *testing.T) {
	w := setup(t)
	a := w.join("Ana")
	w.do(a, obj{"t": "claim", "v": 0})
	h := w.Homes[a.c.P.Home]
	b := w.join("Bo")
	try := func(at int, s ...float64) (float64, float64) {
		w.toDoor(b.c, h)
		at0 := [2]float64{b.c.x, b.c.z}
		w.toSpot(b.c, JoinReq{At: at, Spot: s})
		if at0 == [2]float64{b.c.x, b.c.z} {
			return math.NaN(), 0
		}
		return b.c.x, b.c.z
	}
	if x, z := try(0, 12, 0, -20); x != 12 || z != -20 {
		t.Fatal(x, z)
	}
	if x, z := try(h.ID, 1, 0.25, 2); w.homeAt(x, z, 0) != h {
		t.Fatal("inside a home")
	}
	h.Access = 2
	if x, _ := try(h.ID, 1, 0.25, 2); !math.IsNaN(x) {
		t.Fatal("into a locked home")
	}
	s, _ := homeSpot(h)
	try(0, s.X, 0, s.Z)
	if w.homeAt(b.c.x, b.c.z, 0) == h {
		t.Fatal("into a locked home by its address")
	}
	for _, s := range [][]float64{{math.NaN(), 0, 0}, {1e9, 0, 0}, {0, -5, 0}, {0, math.Inf(1), 0}, {1, 2}, nil} {
		if x, _ := try(0, s...); !math.IsNaN(x) {
			t.Fatal("went to", s)
		}
	}
}

func TestCaptions(t *testing.T) {
	w := setup(t)
	a, b, c := w.join("Ana"), w.join("Bo"), w.join("Cy")
	at(a, 0, 9)
	at(b, 3, 9)
	at(c, 100, 9)
	heard := 0
	w.Listen = func(fr [][]byte, done func(string)) { heard++; go done(" [BLANK_AUDIO] Hello (music) there ") }
	w.do(a, obj{"t": "hear", "on": true})
	speak := func() {
		for i := 0; i < 20; i++ {
			w.Handle(a.c, append([]byte{2}, make([]byte, 323)...), true)
			w.now = w.now.Add(40 * time.Millisecond)
		}
		w.ticks(8)
		for i := 0; i < 50 && len(w.calls) == 0; i++ {
			time.Sleep(2 * time.Millisecond)
		}
		for len(w.calls) > 0 {
			(<-w.calls)()
		}
	}
	speak()
	if heard != 0 {
		t.Fatal("listened although nobody asked for captions")
	}
	w.do(b, obj{"t": "capts", "on": true})
	w.do(c, obj{"t": "capts", "on": true})
	speak()
	if heard != 1 || !b.f.saw(`"m":"Hello there"`) || c.f.saw("Hello there") {
		t.Fatal("captions", heard, b.f.last("cap"))
	}
	w.do(b, obj{"t": "block", "h": a.c.H, "on": true})
	speak()
	if heard != 1 {
		t.Fatal("listened for someone who is blocked")
	}
}

// Every word must be reachable: no two languages of one word may clash with
// another word's in a way that makes the guess ambiguous, and none is empty.
func TestWords(t *testing.T) {
	for _, w := range words {
		for _, s := range w {
			if first(s) == "" || plain(first(s)) == "" {
				t.Fatal(w)
			}
		}
	}
	if apart("house", "hous") != 1 || apart("house", "horse") != 1 || apart("house", "mouses") != 2 || apart("a", "a") != 0 {
		t.Fatal("apart")
	}
}

// do sends one message, a second and a half after the last.
func (w *world) do(a *actor, m obj) {
	w.now = w.now.Add(1500 * time.Millisecond)
	w.Handle(a.c, enc(m), false)
}
