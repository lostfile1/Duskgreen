package town

import (
	"math"
	"math/rand"
	"sort"
	"strings"
	"time"
	"unicode"
)

// Games anyone on the green can start with one tap. One at a time, so that
// people end up in the same one. Nothing here is saved: a game is a moment.

const (
	lobbyFor   = 25 * time.Second
	tagFor     = 150 * time.Second
	hideFor    = 30 * time.Second
	seekFor    = 150 * time.Second
	drawFor    = 75 * time.Second
	showFor    = 6 * time.Second
	overFor    = 14 * time.Second
	tagRange   = 56.0
	seekRange  = 95.0
	maxPlayers = 24
)

type player struct {
	h, name string
	score   int  // tag: milliseconds spent being it; otherwise points
	it      bool // it, a seeker, or the one drawing
	hid     bool // still hidden
	got     bool // guessed this round
	gone    time.Time
	out     time.Time // left the playing field at
}

type game struct {
	kind, by, phase string // lobby, hide, on, show, over
	name            string
	ends, began     time.Time
	ps              []*player
	safe            time.Time // nobody can be tagged until
	back            string    // the last one who was it
	backT           time.Time // and until when they cannot be tagged back
	turn, turns     int
	order           []string
	word            int
	used            map[int]bool
	swapped, inked  bool
	ink             []obj
	inkN            int
}

func (g *game) find(h string) *player {
	if g != nil {
		for _, p := range g.ps {
			if p.h == h {
				return p
			}
		}
	}
	return nil
}

// roams: games played by running around, which teleporting would spoil.
func (g *game) roams() bool {
	return g != nil && g.kind != "draw" && (g.phase == "on" || g.phase == "hide")
}

// held: a seeker counting to thirty stays put.
func (t *Town) held(c *Client) bool {
	if t.game == nil || t.game.phase != "hide" {
		return false
	}
	p := t.game.find(c.H)
	return p != nil && p.it
}

// unseen: while they count, seekers are not even told where people are.
func (t *Town) unseen(from, who *Client) bool {
	if !t.held(from) {
		return false
	}
	p := t.game.find(who.H)
	return p != nil && p.hid
}

func (t *Town) gameView(c *Client) obj {
	g := t.game
	if g == nil || (g.by != c.H && g.find(c.H) == nil && t.blockedFrom(g, c)) {
		return obj{"t": "game", "k": ""}
	}
	me := g.find(c.H)
	ps := []obj{}
	for _, p := range g.ps {
		o := obj{"h": p.h, "n": p.name, "s": p.score}
		if q := t.byH[p.h]; q != nil {
			o["id"] = q.ID
		}
		if p.it {
			o["it"] = true
		}
		if p.hid {
			o["hid"] = true
		}
		if p.got {
			o["got"] = true
		}
		ps = append(ps, o)
	}
	v := obj{"t": "game", "k": g.kind, "ph": g.phase, "by": g.by, "n": g.name, "left": max(0, g.ends.Sub(t.Now()).Milliseconds()), "ps": ps, "in": me != nil}
	if g.kind == "draw" && me != nil && (g.phase == "on" || g.phase == "show") {
		w := words[g.word]
		v["turn"], v["turns"] = g.turn+1, g.turns
		if me.it || me.got || g.phase == "show" {
			v["word"] = w
			v["swap"] = me.it && !g.swapped && !g.inked
		} else { // how long it is, in each language
			var n [len(w)]string
			for i, s := range w {
				n[i] = strings.Map(func(r rune) rune {
					if unicode.IsLetter(r) {
						return '_'
					}
					return r
				}, first(s))
			}
			v["blank"] = n
		}
	}
	return v
}

func first(s string) string { a, _, _ := strings.Cut(s, "|"); return a }

// blockedFrom: two people who blocked each other never end up in one game.
func (t *Town) blockedFrom(g *game, c *Client) bool {
	for _, p := range g.ps {
		if q := t.People[p.h]; p.h != c.H && (c.P.Blocks[p.h] || (q != nil && q.Blocks[c.H])) {
			return true
		}
	}
	return false
}

func (t *Town) gameTell(everyone bool) {
	for _, c := range t.clients {
		if everyone || t.game.find(c.H) != nil {
			t.send(c, t.gameView(c))
		}
	}
}

// players sends one message to everybody playing.
func (t *Town) players(v any) {
	b := enc(v)
	for _, p := range t.game.ps {
		if c := t.byH[p.h]; c != nil {
			t.raw(c, b, false)
		}
	}
}

func (t *Town) gameMsg(c *Client, m *in) {
	g, now := t.game, t.Now()
	me := g.find(c.H)
	switch m.A {
	case "start":
		if m.K != "tag" && m.K != "seek" && m.K != "draw" {
			return
		}
		if g != nil {
			t.toast(c, "A game is already going. Join the next one.")
			return
		}
		if len(t.clients) < 2 {
			t.toast(c, "It takes at least two people. Invite someone and try again.")
			return
		}
		if c.P.Muted > now.Unix() {
			t.toast(c, "You are muted for now. Others cannot hear you.")
			return
		}
		if !c.bTown.take(now, 0.25, 4, 2) {
			t.toast(c, "Slow down a little.")
			return
		}
		t.game = &game{kind: m.K, by: c.H, name: c.P.Name, phase: "lobby", ends: now.Add(lobbyFor), used: map[int]bool{}, ps: []*player{{h: c.H, name: c.P.Name}}}
		t.gameTell(true)
	case "join":
		if g == nil || me != nil || g.phase != "lobby" {
			return
		}
		if len(g.ps) >= maxPlayers || t.blockedFrom(g, c) {
			t.toast(c, "You cannot join this one right now.")
			return
		}
		g.ps = append(g.ps, &player{h: c.H, name: c.P.Name})
		t.gameTell(true)
	case "leave":
		if me != nil {
			t.quitGame(c.H)
			t.send(c, t.gameView(c))
		}
	case "now":
		if g != nil && g.phase == "lobby" && g.by == c.H && len(g.ps) >= 2 {
			g.ends = now
		}
	case "ink", "clear":
		if me == nil || g.kind != "draw" || g.phase != "on" || !me.it || c.P.Muted > now.Unix() {
			return
		}
		if m.A == "clear" {
			g.ink, g.inkN = nil, 0
			t.players(obj{"t": "gink", "clear": true})
			return
		}
		n := len(m.Pts)
		if n < 2 || n > 128 || n%2 != 0 || m.C < 0 || m.C > 15 || m.R < 0 || m.R > 6 || !c.bInk.take(now, 60, 400, float64(n)/2) {
			return
		}
		for i := range m.Pts {
			m.Pts[i] = min(WallW-1, max(0, m.Pts[i]))
		}
		v := obj{"t": "gink", "c": m.C, "r": m.R, "pts": m.Pts}
		if g.inkN += n; g.inkN < 20000 {
			g.ink = append(g.ink, v)
		}
		g.inked = true
		t.players(v)
	case "swap":
		if me != nil && g.kind == "draw" && g.phase == "on" && me.it && !g.swapped && !g.inked {
			g.swapped = true
			g.word = g.pick()
			t.gameTell(false)
		}
	case "guess":
		t.guess(c, me, m)
	}
}

func (g *game) pick() int {
	for {
		if w := rand.Intn(len(words)); !g.used[w] {
			g.used[w] = true
			return w
		}
	}
}

func (t *Town) guess(c *Client, me *player, m *in) {
	g, now := t.game, t.Now()
	msg := clean(m.M, 40)
	if me == nil || g.kind != "draw" || g.phase != "on" || me.it || me.got || msg == "" || c.P.Muted > now.Unix() || !c.bChat.take(now, 1.2, 8, 1) {
		return
	}
	x, right, close := plain(msg), false, false
	for _, w := range words[g.word] {
		for _, a := range strings.Split(w, "|") {
			a = plain(a)
			right = right || a == x
			close = close || (len(a) > 4 && apart(a, x) == 1)
		}
	}
	if !right {
		t.lines = append(t.lines, heard{c.x, c.z, -1, now.Unix(), "(game) " + c.P.Name + "#" + c.H[:4] + ": " + msg})
		t.players(obj{"t": "guess", "n": c.P.Name, "m": msg})
		if close {
			t.toast(c, "Very close!")
		}
		return
	}
	me.got = true
	me.score += 10 + int(g.ends.Sub(now).Seconds()/8)
	left := 0
	for _, p := range g.ps {
		if p.it {
			p.score += 4
		} else if !p.got && t.byH[p.h] != nil {
			left++
		}
	}
	t.players(obj{"t": "guess", "n": c.P.Name, "ok": true})
	if left == 0 {
		g.phase, g.ends = "show", now.Add(showFor)
	}
	t.gameTell(false)
}

var accents = strings.NewReplacer("á", "a", "à", "a", "â", "a", "ã", "a", "ä", "a", "é", "e", "è", "e", "ê", "e", "ë", "e", "í", "i", "ì", "i", "î", "i", "ï", "i",
	"ó", "o", "ò", "o", "ô", "o", "õ", "o", "ö", "o", "ú", "u", "ù", "u", "û", "u", "ü", "u", "ñ", "n", "ç", "c", "ß", "ss", "œ", "oe")

// plain is what a guess is compared by: letters only, no accents, no article.
func plain(s string) string {
	s = accents.Replace(strings.ToLower(s))
	f := strings.FieldsFunc(s, func(r rune) bool { return !unicode.IsLetter(r) && !unicode.IsDigit(r) })
	if len(f) > 1 {
		switch f[0] {
		case "a", "an", "the", "el", "la", "un", "una", "le", "l", "une", "der", "die", "das", "ein", "eine", "o", "um", "uma":
			f = f[1:]
		}
	}
	return strings.Join(f, "")
}

// apart counts the letters to change to get from a to b, up to 2.
func apart(a, b string) int {
	if len(a) > len(b) {
		a, b = b, a
	}
	if len(b)-len(a) > 1 {
		return 2
	}
	i := 0
	for i < len(a) && a[i] == b[i] {
		i++
	}
	switch {
	case i == len(a) && len(a) == len(b):
		return 0
	case len(a) == len(b) && a[i+1:] == b[i+1:], len(a) < len(b) && a[i:] == b[i+1:]:
		return 1
	}
	return 2
}

// quitGame takes someone out, and ends the game if that leaves nobody to play with.
func (t *Town) quitGame(h string) {
	g := t.game
	p := g.find(h)
	if p == nil {
		return
	}
	keep := g.ps[:0:0]
	for _, q := range g.ps {
		if q != p {
			keep = append(keep, q)
		}
	}
	g.ps = keep
	if g.phase == "over" {
		return
	}
	if len(g.ps) == 0 || (len(g.ps) < 2 && g.phase != "lobby") {
		t.endGame()
		return
	}
	if g.phase == "lobby" && h == g.by {
		g.by, g.name = g.ps[0].h, g.ps[0].name
	}
	if p.it && g.kind == "tag" {
		t.makeIt(g.ps[rand.Intn(len(g.ps))], "")
	}
	if p.it && g.kind == "draw" && g.phase == "on" {
		g.phase, g.ends = "show", t.Now().Add(showFor)
	}
	if g.kind == "seek" {
		t.seekersLeft()
	}
	t.gameTell(true)
}

func (t *Town) seekersLeft() {
	g := t.game
	seek, hid := 0, 0
	for _, p := range g.ps {
		if p.it {
			seek++
		}
		if p.hid {
			hid++
		}
	}
	if seek == 0 || hid == 0 {
		t.endGame()
	}
}

func (t *Town) makeIt(p *player, from string) {
	g, now := t.game, t.Now()
	for _, q := range g.ps {
		q.it = q == p
	}
	g.safe = now.Add(1500 * time.Millisecond)
	g.back, g.backT = from, now.Add(5*time.Second)
}

func (t *Town) endGame() {
	g := t.game
	if g.phase == "lobby" || len(g.ps) == 0 {
		t.players(obj{"t": "toast", "m": "Nobody else joined this time."})
		t.game = nil
		t.castGameOff()
		return
	}
	now := t.Now()
	for _, p := range g.ps {
		if g.kind == "seek" && p.hid {
			p.score += 5 // never found
		}
		if c := t.byH[p.h]; c != nil && now.Sub(g.began) > 30*time.Second {
			t.earn(c, "game", 6, "for playing together")
		}
	}
	sort.SliceStable(g.ps, func(i, j int) bool {
		if g.kind == "tag" {
			return g.ps[i].score < g.ps[j].score
		}
		return g.ps[i].score > g.ps[j].score
	})
	g.phase, g.ends = "over", now.Add(overFor)
	t.gameTell(true)
}

func (t *Town) castGameOff() { t.cast(obj{"t": "game", "k": ""}) }

func (t *Town) stepGame() {
	g := t.game
	if g == nil {
		return
	}
	now := t.Now()
	for _, p := range append([]*player{}, g.ps...) { // a phone that flickers may come back; one that does not is out
		if t.byH[p.h] != nil {
			p.gone = time.Time{}
		} else if p.gone.IsZero() {
			p.gone = now
		} else if now.Sub(p.gone) > 15*time.Second || (p.it && g.kind == "tag" && now.Sub(p.gone) > 3*time.Second) {
			t.quitGame(p.h)
			if t.game != g {
				return
			}
		}
	}
	late := !now.Before(g.ends)
	switch g.phase {
	case "lobby":
		if late {
			if len(g.ps) < 2 {
				t.endGame()
				return
			}
			t.begin()
		}
	case "over":
		if late {
			t.game = nil
			t.castGameOff()
		}
	case "show":
		if late {
			t.nextTurn()
		}
	case "hide":
		if late {
			g.phase, g.ends = "on", now.Add(seekFor)
			t.gameTell(true)
		} else {
			t.bounds(seekRange)
		}
	case "on":
		switch g.kind {
		case "tag":
			t.stepTag(late)
		case "seek":
			t.stepSeek(late)
		case "draw":
			if late {
				g.phase, g.ends = "show", now.Add(showFor)
				t.gameTell(false)
			}
		}
	}
}

func (t *Town) begin() {
	g, now := t.game, t.Now()
	g.began = now
	switch g.kind {
	case "tag":
		g.phase, g.ends = "on", now.Add(tagFor)
		t.makeIt(g.ps[rand.Intn(len(g.ps))], "")
		g.safe = now.Add(5 * time.Second) // a head start
		t.gather(false)
	case "seek":
		g.phase, g.ends = "hide", now.Add(hideFor)
		n := 1 + len(g.ps)/9
		for i, k := range rand.Perm(len(g.ps)) {
			g.ps[k].it, g.ps[k].hid = i < n, i >= n
		}
		t.gather(true)
	case "draw":
		for _, i := range rand.Perm(len(g.ps)) {
			g.order = append(g.order, g.ps[i].h)
		}
		if len(g.order) <= 3 {
			g.order = append(g.order, g.order...)
		}
		if len(g.order) > 8 {
			g.order = g.order[:8]
		}
		g.turn, g.turns = -1, len(g.order)
		t.nextTurn()
		return
	}
	t.gameTell(true)
}

// gather brings everyone who joined from somewhere else onto the green.
func (t *Town) gather(all bool) {
	for _, p := range t.game.ps {
		c := t.byH[p.h]
		if c != nil && (all || math.Hypot(c.x, c.z) > tagRange-14) {
			c.x, c.y, c.z = t.spawn()
			c.allow, c.moved, c.runNext, c.last = 4, true, -1, t.Now()
			t.put(c)
		}
	}
}

func (t *Town) nextTurn() {
	g := t.game
	for g.turn++; g.turn < len(g.order); g.turn++ {
		d := g.find(g.order[g.turn])
		if d == nil || t.byH[d.h] == nil {
			continue
		}
		for _, p := range g.ps {
			p.it, p.got = p == d, false
		}
		g.word, g.swapped, g.inked, g.ink, g.inkN = g.pick(), false, false, nil, 0
		g.phase, g.ends = "on", t.Now().Add(drawFor)
		t.players(obj{"t": "gink", "clear": true})
		t.gameTell(true)
		return
	}
	t.endGame()
}

// bounds warns whoever wanders off, then lets them go.
func (t *Town) bounds(r float64) {
	g, now := t.game, t.Now()
	for _, p := range append([]*player{}, g.ps...) {
		c := t.byH[p.h]
		if c == nil {
			continue
		}
		h := t.homeAt(c.x, c.z, 0)
		away := math.Hypot(c.x, c.z) > r || (h != nil && h.Access != 0) || (g.kind == "tag" && h != nil)
		if !away {
			p.out = time.Time{}
			continue
		}
		if p.out.IsZero() {
			p.out = now
			t.toast(c, "That is outside the game. Come back within eight seconds or you are out.")
		} else if now.Sub(p.out) > 8*time.Second {
			t.toast(c, "You are out of this game.")
			t.quitGame(p.h)
			t.send(c, t.gameView(c))
			if g.phase == "over" || t.game != g {
				return
			}
		}
	}
}

func touching(a, b *Client, r float64) bool {
	return math.Hypot(a.x-b.x, a.z-b.z) < r && math.Abs(a.y-b.y) < 1.8
}

func (t *Town) stepTag(late bool) {
	g, now := t.game, t.Now()
	if late {
		t.endGame()
		return
	}
	t.bounds(tagRange)
	if g.phase != "on" {
		return
	}
	var it *player
	for _, p := range g.ps {
		if p.it {
			it = p
		}
	}
	if it == nil {
		return
	}
	it.score += int(Tick.Milliseconds())
	c := t.byH[it.h]
	if c != nil && now.After(g.safe) {
		for _, p := range g.ps {
			o := t.byH[p.h]
			if p == it || o == nil || (p.h == g.back && now.Before(g.backT)) || !touching(c, o, 1.5) {
				continue
			}
			t.makeIt(p, it.h)
			t.players(obj{"t": "tagged", "h": p.h, "n": p.name})
			t.gameTell(false)
			return
		}
	}
	if t.tickN%20 == 0 {
		t.gameTell(false)
	}
}

func (t *Town) stepSeek(late bool) {
	g := t.game
	if late {
		t.endGame()
		return
	}
	t.bounds(seekRange)
	if g.phase != "on" {
		return
	}
	found := false
	for _, p := range g.ps {
		c := t.byH[p.h]
		if !p.hid || c == nil {
			continue
		}
		for _, s := range g.ps {
			o := t.byH[s.h]
			if !s.it || o == nil || !touching(c, o, 2.1) {
				continue
			}
			p.hid, p.it, found = false, true, true
			p.score += int(t.Now().Sub(g.ends.Add(-seekFor)).Seconds()) / 15
			s.score += 3
			t.players(obj{"t": "found", "h": p.h, "n": p.name, "by": s.name})
			break
		}
	}
	if found {
		t.seekersLeft()
		t.gameTell(false)
	}
}

// gameBack catches someone up who dropped out of the network for a moment.
func (t *Town) gameBack(c *Client) {
	if t.game == nil {
		return
	}
	t.send(c, t.gameView(c))
	if t.game.find(c.H) != nil {
		for _, v := range t.game.ink {
			t.send(c, v)
		}
	}
}
