package town

import (
	"encoding/base64"
	"encoding/json"
	"fmt"
	"math"
	"strings"
	"time"
)

type in struct {
	T    string   `json:"t"`
	A    string   `json:"a"`
	M    string   `json:"m"`
	K    string   `json:"k"`
	H    string   `json:"h"`
	N    string   `json:"n"`
	ID   int      `json:"id"`
	V    int      `json:"v"`
	W    int64    `json:"w"`
	On   bool     `json:"on"`
	P    Piece    `json:"p"`
	Ps   []Piece  `json:"ps"`
	Pts  []int    `json:"pts"`
	C    int      `json:"c"`
	R    int      `json:"r"`
	Look *Look    `json:"look"`
	Doc  string   `json:"doc"`
	Sig  string   `json:"sig"`
	Pr   []progIn `json:"pr"`
}

// progIn is a program travelling with a home or an object: which piece holds
// it, by position, and a piece's name when src is empty.
type progIn struct {
	I    int    `json:"i"`
	Name string `json:"n"`
	Src  string `json:"src,omitempty"`
	L    string `json:"l,omitempty"`
}

const hostHelp = "Only the host and helpers can do that."

// Handle one message from a client. Bad input is dropped, never fatal.
func (t *Town) Handle(c *Client, b []byte, bin bool) {
	if c.dead || t.clients[c.ID] != c || len(b) == 0 {
		return
	}
	now := t.Now()
	if bin {
		switch b[0] {
		case 1:
			if c.bAll.take(now, 40, 80, 1) {
				t.move(c, b)
			}
		case 2:
			if c.bVoice.take(now, 30, 40, 1) {
				t.voice(c, b)
			}
		}
		return
	}
	if !c.bOp.take(now, 25, 60, 1) {
		return
	}
	var m in
	if json.Unmarshal(b, &m) != nil {
		return
	}
	if f := handlers[m.T]; f != nil {
		f(t, c, &m)
	}
}

var handlers map[string]func(*Town, *Client, *in)

func init() {
	handlers = map[string]func(*Town, *Client, *in){
		"ping":    func(t *Town, c *Client, m *in) { t.send(c, obj{"t": "pong", "w": m.W, "now": t.Now().UnixMilli()}) },
		"say":     (*Town).say,
		"load":    (*Town).load,
		"drop":    func(t *Town, c *Client, m *in) { delete(c.loaded, m.ID) },
		"look":    (*Town).look,
		"go":      (*Town).goTo,
		"claim":   (*Town).claim,
		"piece":   (*Town).piece,
		"import":  (*Town).importHome,
		"home":    (*Town).homeSet,
		"book":    (*Town).book,
		"plant":   (*Town).plant,
		"music":   (*Town).music,
		"draw":    (*Town).draw,
		"answer":  (*Town).answer,
		"event":   (*Town).event,
		"run":     (*Town).run,
		"kick":    (*Town).kickBall,
		"friend":  (*Town).friend,
		"block":   (*Town).block,
		"report":  (*Town).report,
		"echo":    (*Town).echo,
		"hear":    func(t *Town, c *Client, m *in) { c.hears = m.On },
		"forget":  (*Town).forgetMe,
		"host":    (*Town).host,
		"emote":   (*Town).emote,
		"push":    (*Town).pushSet,
		"comp":    (*Town).comp,
		"label":   (*Town).label,
		"hist":    (*Town).hist,
		"log":     (*Town).logView,
		"styles":  (*Town).styles,
		"model":   (*Town).model,
		"shop":    (*Town).shop_,
		"guided":  (*Town).guided,
		"stats":   (*Town).statsView,
		"proj":    (*Town).project,
		"fish":    (*Town).fish,
		"game":    (*Town).gameMsg,
		"club":    (*Town).club,
		"capts":   func(t *Town, c *Client, m *in) { c.capts = m.On && t.Listen != nil },
		"towns":   (*Town).towns,
		"export":  (*Town).export,
		"make":    (*Town).make_,
		"trade":   (*Town).trade,
		"stamp":   (*Town).stamp,
		"unstamp": (*Town).unstamp,
	}
}

func (t *Town) look(c *Client, m *in) {
	if n := clean(m.N, 24); n != "" {
		c.P.Name = n
	}
	if m.Look != nil {
		for i := range m.Look {
			m.Look[i] %= 32
		}
		c.P.Look = *m.Look
	}
	t.touch(c.P)
	f := t.face(c)
	f["t"] = "join"
	t.castAs(c, f)
	t.homeLight(c.P.Home)
	t.friendsChanged(c.P)
}

func (t *Town) emote(c *Client, m *in) {
	if m.V < 0 || m.V > 11 || !c.bChat.take(t.Now(), 1, 6, 0.5) {
		return
	}
	b := enc(obj{"t": "emote", "id": c.ID, "v": m.V})
	for _, o := range t.clients {
		if ok(c, o) && math.Hypot(o.x-c.x, o.z-c.z) < SeeRange {
			t.raw(o, b, false)
		}
	}
}

func hasLink(s string) bool {
	l := strings.ToLower(s)
	for _, x := range []string{"http:", "https:", "www.", ".com", ".gg/", ".net/", ".ru/", ".xyz"} {
		if strings.Contains(l, x) {
			return true
		}
	}
	return false
}

func (t *Town) say(c *Client, m *in) {
	now := t.Now()
	msg := clean(m.M, 400)
	if msg == "" {
		return
	}
	if c.P.Muted > now.Unix() {
		t.toast(c, "You are muted for now. Others cannot hear you.")
		return
	}
	if !c.bChat.take(now, 0.8, 6, 1) {
		t.toast(c, "Slow down a little.")
		return
	}
	if m.K != "dm" && now.Unix()-c.P.Created < 86400 && c.P.Role == "" && hasLink(msg) {
		t.toast(c, "Links are off for the first day here, to keep out spam.")
		return
	}
	out := obj{"t": "say", "k": m.K, "id": c.ID, "h": c.H, "n": c.P.Name, "m": msg}
	switch m.K {
	case "near":
		pl := t.place_(c)
		t.lines = append(t.lines, heard{c.x, c.z, pl, now.Unix(), c.P.Name + "#" + c.H[:4] + ": " + msg})
		if len(t.lines) > 400 {
			t.lines = append([]heard{}, t.lines[200:]...)
		}
		b, heardBy := enc(out), 0
		for _, o := range t.clients {
			if ok(c, o) && t.hears(c, o, pl, t.reach(c, HearRange)) {
				t.raw(o, b, false)
				heardBy++
			}
		}
		t.hearCommand(c, msg)
		if heardBy <= 1 && !strings.HasPrefix(msg, "!") {
			t.send(c, obj{"t": "alone"})
		}
	case "town":
		if !c.bTown.take(now, 0.25, 4, 1) {
			t.toast(c, "Town messages are limited so nobody floods them. Try again in a few seconds.")
			return
		}
		t.lines = append(t.lines, heard{c.x, c.z, -1, now.Unix(), "(town) " + c.P.Name + "#" + c.H[:4] + ": " + msg})
		t.castAs(c, out)
	case "dm":
		p := t.People[m.H]
		if p == nil || m.H == c.H {
			return
		}
		if !c.P.Friends[m.H] {
			t.toast(c, "Private messages are between friends. Send a friend request first.")
			return
		}
		out["to"] = m.H
		if o := t.byH[m.H]; o != nil && ok(c, o) {
			t.send(o, out)
		} else if !p.Blocks[c.H] {
			p.Mail = append(p.Mail, Msg{c.H, c.P.Name, msg, now.Unix()})
			if len(p.Mail) > 100 {
				p.Mail = p.Mail[len(p.Mail)-100:]
			}
			t.touch(p)
			t.tell(m.H, 4, words_("%s wrote to you", c.P.Name), words_("It is waiting for you in %s.", t.St.Name), 0)
			out["later"] = true
		}
		t.send(c, out)
	}
	c.P.Trace = true
}

// hears: inside a home you hear that home only; outdoors you hear what is near.
func (t *Town) hears(from, to *Client, place int, r float64) bool {
	return from == to || (t.place_(to) == place && math.Hypot(from.x-to.x, from.z-to.z) < r)
}

func (t *Town) voice(c *Client, b []byte) {
	now := t.Now()
	if len(b) < 6 || len(b) > 420 || !c.hears || c.P.Muted > now.Unix() {
		return
	}
	out := make([]byte, 0, len(b)+2)
	out = append(out, 2, byte(c.ID), byte(c.ID>>8))
	out = append(out, b[1:]...)
	pl := t.place_(c)
	t.overhear(c, b[1:], pl)
	for _, o := range t.clients {
		if o == c || !o.hears || !ok(c, o) || !t.hears(c, o, pl, t.reach(c, VoiceRange)) {
			continue
		}
		// at most eight voices at once, so a crowd never swamps anyone
		if _, on := o.speakers[c.ID]; !on {
			for id, at := range o.speakers {
				if now.Sub(at) > time.Second {
					delete(o.speakers, id)
				}
			}
			if len(o.speakers) >= 8 {
				continue
			}
		}
		o.speakers[c.ID] = now
		t.raw(o, out, true)
	}
}

func (t *Town) load(c *Client, m *in) {
	h := t.Homes[m.ID]
	if h == nil || len(c.loaded) > 200 {
		return
	}
	c.loaded[h.ID] = true
	t.send(c, t.full(h))
}

func (t *Town) goTo(c *Client, m *in) {
	if t.game.roams() && t.game.find(c.H) != nil {
		t.toast(c, "Not in the middle of a game. Leave it first.")
		return
	}
	switch m.K {
	case "home":
		h := t.Homes[m.ID]
		if h == nil || h.Lot < 0 {
			return
		}
		if !t.mayEnter(c, h) {
			t.toast(c, "That home is not open to visitors right now.")
			return
		}
		if h.ID == CommonsID {
			c.x, c.z = 24, 24
		} else {
			t.toDoor(c, h)
		}
	case "friend":
		f := t.byH[m.H]
		if f == nil || !c.P.Friends[m.H] || !ok(c, f) {
			return
		}
		if h := t.homeAt(f.x, f.z, 0); h != nil {
			if !t.mayEnter(c, h) {
				t.toast(c, "%s is somewhere private right now.", f.P.Name)
				return
			}
			t.toDoor(c, h)
		} else {
			c.x, c.z = f.x+1.8, f.z+1.2
			if h := t.homeAt(c.x, c.z, 0); h != nil && !t.mayEnter(c, h) {
				c.x, c.z = f.x, f.z
			}
		}
		t.toast(f, "%s came to find you.", c.P.Name)
	case "pond":
		c.x, c.z = -14.8, -24.4
	case "site":
		ok := false
		for _, p := range projects {
			if p.id == m.H {
				c.x, c.z, ok = p.x-3.2-float64(len(p.id)%2), p.z+4.4, true
			}
		}
		if !ok {
			return
		}
	case "wall":
		c.x, c.z = 0, -23
	case "music":
		c.x, c.z = 21, -11
	case "market":
		c.x, c.z = -9, 13
	case "gates":
		c.x, c.z = -17, 21
	case "ball":
		c.x, c.z = pitchX+pitchHW+1.5, pitchZ
	case "run":
		c.x, c.z = Lanterns[0][0], Lanterns[0][1]-3
	case "board":
		c.x, c.z = 9, 13
	default:
		c.x, _, c.z = t.spawn()
	}
	c.y, c.allow, c.moved, c.runNext, c.last = 0, 4, true, -1, t.Now()
	t.put(c)
}

func (t *Town) claim(c *Client, m *in) {
	if c.P.Home != 0 {
		return
	}
	if m.V < -1 || m.V >= Styles {
		m.V = 0
	}
	h := t.newHome(m.V, clean(c.P.Name+"'s place", 40))
	h.Owner = c.H
	if len(t.Homes) > MaxHomes || !t.place(h) {
		t.toast(c, "Every lot is taken. The host can wake one up by asking around.")
		return
	}
	t.keepHome(h)
	c.P.Home, c.P.Trace = h.ID, true
	t.touch(c.P)
	c.loaded[h.ID] = true
	t.send(c, t.full(h))
	t.logAct(c, "moved in", h.Name)
	t.send(c, obj{"t": "claimed", "id": h.ID})
	t.toDoor(c, h)
	c.last = t.Now()
	t.put(c)
	t.castAs(c, obj{"t": "toast", "m": c.P.Name + " moved in."})
}

// newHome is a furnished home that belongs to nobody yet.
func (t *Town) newHome(style int, name string) *Home {
	h := &Home{ID: t.St.NextHome, Lot: -1, Name: name, Seen: t.Now().Unix(), Plants: map[int]*Plant{}, Music: firstTune()}
	h.Music.On = style == 2
	h.furnish(style)
	return h
}

func (t *Town) keepHome(h *Home) {
	t.St.NextHome++
	t.Homes[h.ID] = h
	t.touchHome(h)
	t.touchTown()
	t.homeLight(h.ID)
}

// dropHome removes a home for good.
func (t *Town) dropHome(hm *Home) {
	for r := range hm.Progs {
		t.stopComputer(hm, r)
	}
	delete(t.overs, hm.ID)
	t.setLot(hm, -1)
	delete(t.Homes, hm.ID)
	n := "homes/" + itoa(hm.ID) + ".json"
	delete(t.dirty, n)
	t.gone[n] = true
	t.cast(obj{"t": "gone", "id": hm.ID})
}

func validPiece(p *Piece) bool {
	return p[1] >= 0 && p[1] < KindCount && p[2] >= -20 && p[2] <= 20 && p[3] >= 0 && p[3] <= 60 &&
		p[4] >= -20 && p[4] <= 20 && p[5] >= 0 && p[5] < 4 && p[6] >= 0 && p[6] < 24
}

func (h *Home) find(id int) int {
	for i := range h.Pieces {
		if h.Pieces[i][0] == id {
			return i
		}
	}
	return -1
}

func (t *Town) piece(c *Client, m *in) {
	h := t.Homes[m.ID]
	if h == nil || !t.mayBuild(c, h) {
		return
	}
	switch m.A {
	case "add":
		if !validPiece(&m.P) {
			return
		}
		if !mayPlace(c.P, m.P[1]) {
			t.toast(c, "That one comes from the shop.")
			return
		}
		if len(h.Pieces) >= MaxPieces {
			t.toast(c, "This home is full (%d pieces). Remove something first.", MaxPieces)
			return
		}
		for _, q := range h.Pieces { // the same thing twice in one spot is always a slip
			if q[1] == m.P[1] && q[2] == m.P[2] && q[3] == m.P[3] && q[4] == m.P[4] && q[5] == m.P[5] {
				return
			}
		}
		if m.P[1] == kComputer && h.computers() >= maxComputers {
			t.toast(c, "A home can have %d computers.", maxComputers)
			return
		}
		h.Next++
		m.P[0] = h.Next
		h.Pieces = append(h.Pieces, m.P)
		after := m.P
		t.record(h, c, nil, &after)
		t.toHome(h, obj{"t": "pc", "id": h.ID, "a": "add", "p": m.P, "by": c.ID, "r": m.R})
	case "set":
		i := h.find(m.P[0])
		if i < 0 || !validPiece(&m.P) {
			return
		}
		m.P[1] = h.Pieces[i][1]
		before, after := h.Pieces[i], m.P
		h.Pieces[i] = m.P
		t.record(h, c, &before, &after)
		t.toHome(h, obj{"t": "pc", "id": h.ID, "a": "set", "p": m.P})
	case "del":
		i := h.find(m.P[0])
		if i < 0 {
			return
		}
		before := h.Pieces[i]
		t.record(h, c, &before, nil)
		h.Pieces = append(h.Pieces[:i], h.Pieces[i+1:]...)
		delete(h.Plants, m.P[0])
		t.pieceGone(h, m.P[0])
		t.toHome(h, obj{"t": "pc", "id": h.ID, "a": "del", "p": m.P})
	default:
		return
	}
	t.touchHome(h)
}

func (t *Town) importHome(c *Client, m *in) {
	h := t.Homes[c.P.Home]
	if h == nil || len(m.Ps) > MaxPieces {
		t.toast(c, "That file does not fit in a home here.")
		return
	}
	var ps []Piece
	at := map[int]int{} // where each piece in the file ended up
	comps := 0
	for i, p := range m.Ps {
		if p[1] == kComputer {
			if comps++; comps > maxComputers {
				continue
			}
		}
		if validPiece(&p) && mayPlace(c.P, p[1]) {
			p[0] = len(ps) + 1
			at[i] = p[0]
			ps = append(ps, p)
		}
	}
	for _, p := range h.Pieces {
		t.pieceGone(h, p[0])
	}
	h.Pieces, h.Next, h.Plants, h.Progs, h.Labels, h.Hist = ps, len(ps), map[int]*Plant{}, nil, nil, nil
	h.carry(m.Pr, func(i int) int { return at[i] })
	t.touchHome(h)
	t.toHome(h, t.full(h))
	t.toast(c, "Home replaced with %d pieces.", len(ps))
}

// carry puts programs and names onto pieces that just arrived. id says which
// piece took the place of the one the program was written for.
func (h *Home) carry(pr []progIn, id func(int) int) {
	for i, p := range pr {
		r := id(p.I)
		if i >= 200 || r == 0 || h.find(r) < 0 {
			continue
		}
		if l := clean(p.L, 20); l != "" {
			if h.Labels == nil {
				h.Labels = map[int]string{}
			}
			h.Labels[r] = l
		}
		if _, ok := h.computerAt(r); ok && p.Src != "" && len(p.Src) <= maxSource {
			if h.Progs == nil {
				h.Progs = map[int]*Prog{}
			}
			n := clean(p.Name, 24)
			if n == "" {
				n = "Computer"
			}
			h.Progs[r] = &Prog{Name: n, Src: strings.ToValidUTF8(p.Src, "?"), On: true}
		}
	}
}

// export gives an owner their whole home, programs included.
func (t *Town) export(c *Client, m *in) {
	h := t.ownHome(c, m.ID)
	if h == nil {
		return
	}
	pr := []progIn{}
	for i, p := range h.Pieces {
		x := progIn{I: i, L: h.Labels[p[0]]}
		if g := h.Progs[p[0]]; g != nil {
			x.Name, x.Src = g.Name, g.Src
		}
		if x.L != "" || x.Src != "" {
			pr = append(pr, x)
		}
	}
	t.send(c, obj{"t": "export", "k": m.K, "name": h.Name, "p": h.Pieces, "pr": pr})
}

func (t *Town) homeSet(c *Client, m *in) {
	h := t.ownHome(c, m.ID)
	if h == nil {
		return
	}
	switch m.A {
	case "name":
		if n := clean(m.N, 40); n != "" {
			h.Name = n
		}
	case "style":
		if m.V < -1 || m.V >= Styles || !c.bTown.take(t.Now(), 0.25, 4, 1) {
			return
		}
		t.restyle(h, m.V)
		t.logAct(c, "rebuilt "+h.Name, "")
	case "access":
		if m.V >= 0 && m.V <= 2 {
			h.Access = m.V
			for _, o := range t.clients { // anyone no longer welcome is walked to the gate
				if o != c && t.homeAt(o.x, o.z, 0) == h && !t.mayEnter(o, h) {
					t.toDoor(o, h)
					t.put(o)
				}
			}
		}
	case "builder":
		if h.Club != 0 || h.Public || t.People[m.H] == nil || (m.On && !c.P.Friends[m.H]) {
			return
		}
		if h.Builders == nil {
			h.Builders = map[string]bool{}
		}
		if m.On {
			h.Builders[m.H] = true
			t.news(m.H, "note", c.P.Name, "made you a co-builder of %s", h.Name)
		} else {
			delete(h.Builders, m.H)
		}
		t.toHome(h, t.full(h))
	case "unbook":
		if m.V >= 0 && m.V < len(h.Book) {
			h.Book = append(h.Book[:m.V], h.Book[m.V+1:]...)
			t.toHome(h, obj{"t": "book", "id": h.ID, "b": h.Book})
		}
	}
	t.touchHome(h)
	t.homeLight(h.ID)
}

func (t *Town) news(h, kind, who, format string, a ...any) {
	p := t.People[h]
	if p == nil {
		return
	}
	n := News{K: kind, W: who, M: fmt.Sprintf(format, a...), T: t.Now().Unix()}
	if len(a) > 0 {
		n.F, n.A = format, a
	}
	if o := t.byH[h]; o != nil {
		t.send(o, obj{"t": "news", "n": n})
		return
	}
	p.News = append(p.News, n)
	switch kind {
	case "book", "friend", "event", "club":
		t.tell(h, 4, words_("%s", t.St.Name), words_("%s "+format, append([]any{who}, a...)...), 0)
	}
	if len(p.News) > 50 {
		p.News = p.News[len(p.News)-50:]
	}
	t.touch(p)
}

func (t *Town) book(c *Client, m *in) {
	h := t.Homes[m.ID]
	msg := clean(m.M, 240)
	if h == nil || h.ID == CommonsID || msg == "" || !t.mayEnter(c, h) || c.P.Muted > t.Now().Unix() || !c.bChat.take(t.Now(), 0.8, 6, 2) {
		return
	}
	fl := -1
	if m.V >= 0 && m.V < 8 && c.P.Blooms[m.V] > 0 {
		fl = m.V
		c.P.Blooms[fl]--
		t.send(c, obj{"t": "blooms", "b": c.P.Blooms})
	}
	t.logAct(c, "wrote in the guestbook of "+h.Name, "")
	h.Book = append(h.Book, Entry{c.H, c.P.Name, msg, fl, t.Now().Unix()})
	if len(h.Book) > 100 {
		h.Book = h.Book[len(h.Book)-100:]
	}
	c.P.Trace = true
	t.touch(c.P)
	t.touchHome(h)
	t.toHome(h, obj{"t": "book", "id": h.ID, "b": h.Book})
	if h.Owner != c.H {
		s := "wrote in your guestbook: %s"
		t.earn(c, "book"+h.Owner, 2, "for leaving a note")
		if fl >= 0 {
			s = "left a flower and a note: %s"
		}
		t.news(h.Owner, "book", c.P.Name, s, msg)
	}
}

const waterEvery = 6 * 3600

// Stage: 0 seed, 1 sprout, 2 leaves, 3 bud, 4 bloom. Each watering saves three hours.
func Stage(p *Plant, now int64) int {
	hrs := float64(now-p.At)/3600 + 3*float64(p.N)
	switch {
	case hrs < 0.03:
		return 0
	case hrs < 1:
		return 1
	case hrs < 8:
		return 2
	case hrs < 20:
		return 3
	}
	return 4
}

func (t *Town) thirsty(c *Client) []int {
	now, out := t.Now().Unix(), []int{}
	for _, id := range t.homeIDs() {
		h := t.Homes[id]
		if _, okk := homeSpot(h); !okk || !t.mayEnter(c, h) {
			continue
		}
		for _, p := range h.Plants {
			if now-p.Water > waterEvery && Stage(p, now) < 4 {
				out = append(out, id)
				break
			}
		}
		if len(out) >= 20 {
			break
		}
	}
	return out
}

func (t *Town) plant(c *Client, m *in) {
	h := t.Homes[m.ID]
	if h == nil || !t.mayEnter(c, h) {
		return
	}
	i := h.find(m.R)
	if i < 0 || h.Pieces[i][1] != kPlanter {
		return
	}
	if h.Plants == nil {
		h.Plants = map[int]*Plant{}
	}
	now := t.Now().Unix()
	p := h.Plants[m.R]
	mine := h.ID == CommonsID || t.mayBuild(c, h)
	switch m.A {
	case "sow":
		if p != nil || !mine || m.V < 0 || m.V > 7 {
			return
		}
		if h.ID == CommonsID {
			n := 0
			for _, q := range h.Plants {
				if q.By == c.H {
					n++
				}
			}
			if n >= 3 {
				t.toast(c, "Three each in the shared garden, so there is room for everyone.")
				return
			}
		}
		h.Plants[m.R] = &Plant{Seed: m.V, At: now, Water: now, By: c.H, Name: c.P.Name}
	case "water":
		if p == nil || now-p.Water < waterEvery || Stage(p, now) == 4 {
			return
		}
		p.Water = now
		p.N++
		if p.By != c.H {
			t.news(p.By, "water", c.P.Name, "watered your plant at %s", h.Name)
			t.earn(c, "water"+itoa(h.ID)+"."+itoa(m.R), 3, "for watering")
		}
	case "pick":
		if p == nil || Stage(p, now) < 4 || !(p.By == c.H || (h.ID != CommonsID && mine) || now-p.At > 7*86400) {
			return
		}
		c.P.Blooms[p.Seed]++
		delete(h.Plants, m.R)
		t.touch(c.P)
		t.send(c, obj{"t": "blooms", "b": c.P.Blooms})
	default:
		return
	}
	c.P.Trace = true
	t.touchHome(h)
	t.toHome(h, obj{"t": "plant", "id": h.ID, "r": m.R, "p": h.Plants[m.R]})
}

func (t *Town) music(c *Client, m *in) {
	mu := &t.St.Music
	var h *Home
	if m.ID != 0 {
		if h = t.Homes[m.ID]; h == nil || h.ID == CommonsID || !t.mayEnter(c, h) {
			return
		}
		mu = &h.Music
	}
	switch m.A {
	case "note": // k unused; c track, r step, v note
		if m.C < 0 || m.C > 3 || m.R < 0 || m.R > 15 || m.V < 0 || m.V > 7 {
			return
		}
		if m.On {
			mu.G[m.C][m.R] |= 1 << m.V
		} else {
			mu.G[m.C][m.R] &^= 1 << m.V
		}
	case "bpm":
		mu.BPM = min(180, max(50, m.V))
	case "on":
		mu.On = m.On
	case "clear":
		if m.C < 0 || m.C > 3 {
			return
		}
		mu.G[m.C] = [16]uint8{}
	default:
		return
	}
	out := obj{"t": "music", "id": m.ID, "music": mu, "by": c.ID}
	if h != nil {
		t.touchHome(h)
		t.toHome(h, out)
	} else {
		t.touchTown()
		t.cast(out)
	}
}

func (t *Town) author(h string) uint16 {
	for i, a := range t.St.Authors {
		if a == h {
			return uint16(i + 1)
		}
	}
	if len(t.St.Authors) >= 65000 {
		return 0
	}
	t.St.Authors = append(t.St.Authors, h)
	return uint16(len(t.St.Authors))
}

func (t *Town) draw(c *Client, m *in) {
	n := len(m.Pts)
	if n < 2 || n > 128 || n%2 != 0 || m.C < 0 || m.C > 15 || m.R < 0 || m.R > 6 || c.P.Muted > t.Now().Unix() {
		return
	}
	if !c.bInk.take(t.Now(), 60, 400, float64(n)/2) {
		return
	}
	for i := range m.Pts {
		m.Pts[i] = min(WallW-1, max(0, m.Pts[i]))
	}
	by := t.author(c.H)
	Stroke(m.Pts, m.R, func(x, y int) {
		t.St.Wall[y*WallW+x] = byte(m.C)
		t.St.WallBy[y*WallW+x] = by
	})
	c.P.Trace = true
	t.logAct(c, "drew on the wall", "")
	t.touchTown()
	t.cast(obj{"t": "draw", "c": m.C, "r": m.R, "pts": m.Pts})
}

// Stroke visits every pixel of a round brush dragged through pts. The client
// has the same routine, so everyone sees the same picture.
func Stroke(pts []int, r int, set func(x, y int)) {
	dot := func(cx, cy int) {
		for y := -r; y <= r; y++ {
			for x := -r; x <= r; x++ {
				if x*x+y*y <= r*r+r/2 && cx+x >= 0 && cx+x < WallW && cy+y >= 0 && cy+y < WallH {
					set(cx+x, cy+y)
				}
			}
		}
	}
	abs := func(a int) int {
		if a < 0 {
			return -a
		}
		return a
	}
	x, y := pts[0], pts[1]
	dot(x, y)
	for i := 2; i+1 < len(pts); i += 2 {
		x1, y1 := pts[i], pts[i+1]
		dx, dy, sx, sy := abs(x1-x), -abs(y1-y), 1, 1
		if x1 < x {
			sx = -1
		}
		if y1 < y {
			sy = -1
		}
		e := dx + dy
		for x != x1 || y != y1 {
			e2 := 2 * e
			if e2 >= dy {
				e += dy
				x += sx
			}
			if e2 <= dx {
				e += dx
				y += sy
			}
			dot(x, y)
		}
	}
}

func (t *Town) answer(c *Client, m *in) {
	msg := clean(m.M, 200)
	if msg == "" || c.P.Muted > t.Now().Unix() || (hasLink(msg) && c.P.Role == "") {
		return
	}
	t.St.Board.Answers[c.H] = Answer{c.P.Name, msg}
	t.earn(c, "answer", 5, "for today's answer")
	c.P.Trace = true
	t.touchTown()
	for _, o := range t.clients {
		t.send(o, t.boardView(o))
	}
}

func (t *Town) event(c *Client, m *in) {
	now := t.Now().Unix()
	switch m.A {
	case "add":
		title := clean(m.M, 80)
		if title == "" || m.W < now || m.W > now+90*86400 || c.P.Muted > now {
			t.toast(c, "Give it a name and a time in the next 90 days.")
			return
		}
		mine := 0
		for _, e := range t.St.Events {
			if e.By == c.H {
				mine++
			}
		}
		if mine >= 3 || len(t.St.Events) >= 200 {
			t.toast(c, "You already have three gatherings coming up.")
			return
		}
		home := 0
		if m.On && c.P.Home != 0 {
			home = c.P.Home
		}
		if h := t.Homes[m.ID]; h != nil && h.Public && h.Lot >= 0 {
			home = h.ID
		}
		cl := t.Clubs[m.C]
		if cl != nil {
			if cl.Members[c.H] == 0 {
				return
			}
			home = cl.House
		}
		t.St.NextID++
		t.St.Events = append(t.St.Events, &Gathering{ID: t.St.NextID, By: c.H, Name: c.P.Name, Title: title, When: m.W, Home: home, Going: map[string]bool{c.H: true}})
		if cl != nil {
			t.St.Events[len(t.St.Events)-1].Club = cl.ID
			for h := range cl.Members {
				if h != c.H && !t.People[h].Blocks[c.H] {
					t.news(h, "event", c.P.Name, "planned %s with %s", title, cl.Name)
				}
			}
		}
		es := t.St.Events
		for i := len(es) - 1; i > 0 && es[i].When < es[i-1].When; i-- {
			es[i], es[i-1] = es[i-1], es[i]
		}
		c.P.Trace = true
	case "going", "del":
		for i, e := range t.St.Events {
			if e.ID != m.ID || (!t.mayKnow(c, e) && c.P.Role == "") {
				continue
			}
			if m.A == "del" {
				if e.By != c.H && c.P.Role == "" {
					return
				}
				t.St.Events = append(t.St.Events[:i], t.St.Events[i+1:]...)
				for h := range e.Going {
					if h != c.H {
						t.news(h, "event", e.Name, "called off %s", e.Title)
					}
				}
				break
			}
			if e.Going == nil {
				e.Going = map[string]bool{}
			}
			if m.On {
				e.Going[c.H] = true
				c.P.Trace = true
				if e.By != c.H {
					t.news(e.By, "event", c.P.Name, "is coming to %s", e.Title)
				}
			} else {
				delete(e.Going, c.H)
			}
			break
		}
	}
	t.touchTown()
	t.eventsChanged()
}

func (t *Town) run(c *Client, m *in) {
	if m.A == "stop" {
		c.runNext = -1
		return
	}
	if math.Hypot(c.x-Lanterns[0][0], c.z-Lanterns[0][1]) > 6 {
		return
	}
	c.runNext, c.runAt, c.runPath = 1, t.Now(), nil
	t.send(c, obj{"t": "run", "a": "go", "i": 1})
}

func (t *Town) kickBall(c *Client, m *in) {
	dx, dz := t.ball[0]-c.x, t.ball[2]-c.z
	d := math.Hypot(dx, dz)
	if d > 2.2 || !c.bChat.take(t.Now(), 2, 6, 0.3) {
		return
	}
	a := float64(m.V) / 100
	t.ball[3], t.ball[4], t.ball[5] = math.Sin(a)*13, 5, math.Cos(a)*13
	t.ballLive = true
}

func (t *Town) friend(c *Client, m *in) {
	p := t.People[m.H]
	if p == nil || m.H == c.H {
		return
	}
	add := func(a *Person, h string) {
		if a.Friends == nil {
			a.Friends = map[string]bool{}
		}
		a.Friends[h] = true
		delete(a.Asks, h)
	}
	switch m.A {
	case "ask":
		if p.Blocks[c.H] || c.P.Blocks[m.H] || p.Friends[c.H] || !c.bChat.take(t.Now(), 0.5, 6, 1) {
			return
		}
		if c.P.Asks[m.H] {
			add(c.P, m.H)
			add(p, c.H)
			t.news(m.H, "friend", c.P.Name, "is now your friend")
			t.toast(c, "You and %s are friends.", p.Name)
		} else {
			if p.Asks == nil {
				p.Asks = map[string]bool{}
			}
			if len(p.Asks) >= 50 || p.Asks[c.H] {
				return
			}
			p.Asks[c.H] = true
			t.news(m.H, "friend", c.P.Name, "would like to be friends")
			t.toast(c, "Asked %s to be friends.", p.Name)
		}
	case "no":
		delete(c.P.Asks, m.H)
	case "drop":
		delete(c.P.Friends, m.H)
		delete(p.Friends, c.H)
		for _, pr := range [][2]string{{c.H, m.H}, {m.H, c.H}} { // co-building ends with the friendship
			if h := t.Homes[t.People[pr[0]].Home]; h != nil && h.Builders[pr[1]] {
				delete(h.Builders, pr[1])
				t.touchHome(h)
			}
		}
	}
	t.touch(p)
	t.touch(c.P)
	t.send(c, t.friendsView(c))
	if o := t.byH[m.H]; o != nil {
		t.send(o, t.friendsView(o))
	}
}

func (t *Town) block(c *Client, m *in) {
	p := t.People[m.H]
	if m.H == c.H || (p == nil && m.On) {
		return
	}
	o := t.byH[m.H]
	if m.On {
		if p.Role != "" {
			t.toast(c, "Hosts and helpers cannot be blocked. You can leave the town or go home and lock the door.")
			return
		}
		if c.P.Blocks == nil {
			c.P.Blocks = map[string]bool{}
		}
		if len(c.P.Blocks) >= 5000 {
			return
		}
		t.friend(c, &in{A: "drop", H: m.H})
		delete(c.P.Asks, m.H)
		delete(p.Asks, c.H)
		c.P.Blocks[m.H] = true
		if o != nil {
			t.send(c, obj{"t": "leave", "id": o.ID})
			t.send(o, obj{"t": "leave", "id": c.ID})
			delete(c.near, o.ID)
			delete(o.near, c.ID)
			if h := t.homeAt(o.x, o.z, 0); h != nil && !t.mayEnter(o, h) {
				t.toDoor(o, h)
				t.put(o)
			}
		}
	} else {
		delete(c.P.Blocks, m.H)
		if o != nil && ok(c, o) {
			a, b := t.face(o), t.face(c)
			a["t"], b["t"] = "join", "join"
			t.send(c, a)
			t.send(o, b)
		}
	}
	t.touch(c.P)
	t.send(c, t.friendsView(c))
	t.send(c, t.boardView(c))
}

func (t *Town) report(c *Client, m *in) {
	p := t.People[m.H]
	if p == nil || !c.bChat.take(t.Now(), 0.2, 6, 2) {
		return
	}
	pl := t.place_(c)
	var lines []string
	for i := len(t.lines) - 1; i >= 0 && len(lines) < 20; i-- {
		l := t.lines[i]
		if t.Now().Unix()-l.t < 900 && (l.place == -1 || t.inClub(c, l.place) || (l.place == pl && math.Hypot(l.x-c.x, l.z-c.z) < 40)) {
			lines = append([]string{l.line}, lines...)
		}
	}
	t.St.NextID++
	r := Report{t.St.NextID, c.P.Name + "#" + c.H[:4], m.H, p.Name, clean(m.M, 300), lines, t.Now().Unix()}
	t.St.Reports = append(t.St.Reports, r)
	if len(t.St.Reports) > 200 {
		t.St.Reports = t.St.Reports[1:]
	}
	t.touchTown()
	t.toast(c, "Reported to the host, with the last few lines said nearby.")
	t.alertStaff(r)
	t.staff()
}

// inClub says whether a line was said in a club this person belongs to.
func (t *Town) inClub(c *Client, place int) bool {
	cl := t.Clubs[-1000-place]
	return cl != nil && cl.Members[c.H] > 0
}

func (t *Town) staff() {
	for _, o := range t.clients {
		if o.P.Role != "" {
			t.send(o, obj{"t": "staff", "reports": t.St.Reports, "bans": t.St.Bans, "invite": t.St.Invite, "role": o.P.Role, "list": t.listState(), "noscripts": t.St.NoScripts, "nomodels": t.St.NoModels, "models": t.ModelMax > 0 && t.HasModel != nil})
		}
	}
}

func (t *Town) echo(c *Client, m *in) {
	c.P.NoEcho = !m.On
	if !m.On {
		c.trail = nil
		es := t.St.Echoes[:0:0]
		for _, e := range t.St.Echoes {
			if e.F != c.H {
				es = append(es, e)
			}
		}
		t.St.Echoes = es
		t.touchTown()
	}
	t.touch(c.P)
}

// forgetMe removes a person and everything with their name on it.
func (t *Town) forgetMe(c *Client, m *in) {
	if m.M != "forget me" {
		return
	}
	t.erase(c.H, true)
	c.peer.Kick("Everything you left here has been deleted.")
	t.leave(c)
}

func (t *Town) erase(h string, everything bool) {
	homeName := ""
	p := t.People[h]
	if p != nil && everything {
		if hm := t.Homes[p.Home]; hm != nil {
			homeName = hm.Name
			t.dropHome(hm)
		}
		for f := range p.Friends {
			if q := t.People[f]; q != nil {
				delete(q.Friends, h)
				t.touch(q)
				if o := t.byH[f]; o != nil {
					t.send(o, t.friendsView(o))
				}
			}
		}
		for k, q := range t.People {
			if q.Asks[h] {
				delete(q.Asks, h)
				t.touch(q)
			}
			keep := q.Mail[:0:0]
			for _, x := range q.Mail {
				if x.F != h {
					keep = append(keep, x)
				}
			}
			if len(keep) != len(q.Mail) {
				q.Mail = keep
				t.touch(q)
			}
			_ = k
		}
		t.clubsForget(h)
		t.placesForget(h)
		t.forget(h)
		t.forgetActs(h, homeName)
	}
	s := &t.St
	for i, a := range s.Authors { // their marks on the wall
		if a == h {
			for j, w := range s.WallBy {
				if int(w) == i+1 {
					s.Wall[j], s.WallBy[j] = 0, 0
				}
			}
			s.Authors[i] = ""
		}
	}
	for _, hm := range t.Homes {
		n := len(hm.Book)
		book := hm.Book[:0:0]
		for _, e := range hm.Book {
			if e.F != h {
				book = append(book, e)
			}
		}
		hm.Book = book
		changed := n != len(book)
		if hm.Builders[h] {
			delete(hm.Builders, h)
			changed = true
		}
		if everything {
			for id, pl := range hm.Plants {
				if pl.By == h {
					delete(hm.Plants, id)
					changed = true
				}
			}
		}
		if changed {
			t.touchHome(hm)
			t.toHome(hm, t.full(hm))
		}
	}
	evs := s.Events[:0:0]
	for _, e := range s.Events {
		delete(e.Going, h)
		if e.By != h {
			evs = append(evs, e)
		}
	}
	s.Events = evs
	es := s.Echoes[:0:0]
	for _, e := range s.Echoes {
		if e.F != h {
			es = append(es, e)
		}
	}
	s.Echoes = es
	rs := s.Runs[:0:0]
	for _, r := range s.Runs {
		if r.F != h {
			rs = append(rs, r)
		}
	}
	s.Runs = rs
	if s.Best != nil && s.Best.F == h {
		s.Best = nil
	}
	delete(s.Board.Answers, h)
	for id, m := range s.Makings { // what they made leaves the market; copies others own stay theirs
		if m.By == h {
			m.Price = -1
			held := false
			for _, q := range t.People {
				held = held || q.owns(id)
			}
			if !held {
				delete(s.Makings, id)
			}
		}
	}
	for i := range s.Past {
		delete(s.Past[i].Answers, h)
	}
	t.touchTown()
	t.cast(obj{"t": "wall", "wall": base64.StdEncoding.EncodeToString(pack4(s.Wall))})
	t.cast(t.runsView())
	t.eventsChanged()
	for _, o := range t.clients {
		t.send(o, t.boardView(o))
	}
}

func itoa(n int) string { b, _ := json.Marshal(n); return string(b) }

func (t *Town) host(c *Client, m *in) {
	now := t.Now()
	if m.A == "claim" {
		if !c.bTown.take(now, 0.1, 4, 2) {
			t.toast(c, "Wait a little before trying again.")
			return
		}
		if t.HostCode == "" || m.M != t.HostCode {
			t.toast(c, "That is not the host code. It is printed where the server runs.")
			return
		}
		c.P.Role = "host"
		t.touch(c.P)
		t.roleChanged(c)
		t.toast(c, "You are the host of this town.")
		return
	}
	if c.P.Role == "" {
		t.toast(c, hostHelp)
		return
	}
	p := t.People[m.H]
	o := t.byH[m.H]
	if m.H != "" && p != nil && p.Role != "" && c.P.Role != "host" {
		t.toast(c, "Only the host can do that to another helper.")
		return
	}
	if m.H == c.H {
		return
	}
	who := ""
	if p != nil {
		who = p.Name
	}
	if what := map[string]string{"mute": "muted", "kick": "sent out", "ban": "banned", "unban": "unbanned", "clean": "cleared the marks of", "wipe": "wiped the wall", "undo": "took back all building by",
		"role": "changed the role of", "name": "renamed the town", "rules": "changed the rules", "invite": "changed the invite code", "gate": "opened a gate", "ungate": "closed a gate", "scripts": "switched computers on or off", "list": "changed the listing", "public": "opened a public building", "unpublic": "closed a public building", "project": "chose what the town builds next", "models": "switched own models on or off", "unmodel": "took away the model of"}[m.A]; what != "" {
		t.logAct2(c, what, who, m.H)
	}
	switch m.A {
	case "mute":
		if p == nil {
			return
		}
		p.Muted = now.Unix() + int64(max(0, min(m.V, 60*24*7)))*60
		t.touch(p)
		if o != nil && m.V > 0 {
			t.toast(o, "The host muted you for %d minutes.", m.V)
		}
	case "unmodel":
		t.dropModel(m.H)
	case "kick":
		if o != nil {
			o.peer.Kick("The host asked you to leave.")
			o.dead = true
			t.leave(o)
		}
	case "ban":
		if p == nil {
			return
		}
		t.St.Bans[m.H] = Ban{p.Name, now.Unix()}
		t.clubsForget(m.H)
		t.placesForget(m.H)
		if o != nil && o.ip != "" {
			t.St.IPBans[t.ipHash(o.ip)] = now.Unix() + 7*86400
		}
		if hm := t.Homes[p.Home]; hm != nil && hm.Lot >= 0 {
			t.setLot(hm, -1)
			t.touchHome(hm)
			t.cast(obj{"t": "gone", "id": hm.ID})
		}
		if o != nil {
			o.peer.Kick("The host has banned this identity.")
			o.dead = true
			t.leave(o)
		}
		t.erase(m.H, false)
	case "undo":
		t.toast(c, "Took back %d changes.", t.undoEverywhere(m.H))
	case "unban":
		delete(t.St.Bans, m.H)
	case "clean":
		t.erase(m.H, false)
	case "wipe":
		t.St.Wall, t.St.WallBy, t.St.Authors = make([]byte, WallW*WallH), make([]uint16, WallW*WallH), nil
		t.cast(obj{"t": "wall", "wall": base64.StdEncoding.EncodeToString(pack4(t.St.Wall))})
	case "done":
		for i, r := range t.St.Reports {
			if r.ID == m.ID {
				t.St.Reports = append(t.St.Reports[:i], t.St.Reports[i+1:]...)
				break
			}
		}
	case "role", "name", "rules", "invite", "gate", "ungate", "scripts", "list", "meet", "hide", "showlist", "public", "unpublic", "project", "models":
		if c.P.Role != "host" {
			t.toast(c, "Only the host can do that.")
			return
		}
		switch m.A {
		case "public":
			name := clean(m.N, 40)
			if name == "" {
				return
			}
			if t.publicHomes() >= maxPublic {
				t.toast(c, "A town can have %d public buildings.", maxPublic)
				return
			}
			h := t.newHome(max(-1, min(m.V, Styles-1)), name)
			h.Owner, h.Public = "public", true
			if len(t.Homes) > MaxHomes || !t.place(h) {
				t.toast(c, "Every lot is taken. The host can wake one up by asking around.")
				return
			}
			t.keepHome(h)
			t.toast(c, "%s is open to everyone.", name)
		case "unpublic":
			if h := t.Homes[m.ID]; h != nil && h.Public {
				t.dropHome(h)
			}
		case "project":
			if t.proj(m.K) != nil && !t.built(m.K) {
				t.St.Cur = m.K
				t.projChanged()
			}
		case "models":
			t.St.NoModels = !m.On
			for _, o := range t.clients { // everyone is drawn again, with or without
				f := t.face(o)
				f["t"] = "join"
				t.castAs(o, f)
				t.send(o, obj{"t": "model", "a": "set", "h": t.modelOf(o.P), "max": t.modelLimit()})
			}
		case "scripts":
			t.St.NoScripts = !m.On
			if t.St.NoScripts {
				for _, x := range t.comps {
					t.stopComputer(x.h, x.id)
				}
			}
		case "list", "meet", "hide", "showlist":
			t.hostList(c, m)
		case "role":
			if p == nil {
				return
			}
			p.Role = ""
			if m.On {
				p.Role = "helper"
			}
			t.touch(p)
			if o != nil {
				t.roleChanged(o)
			}
		case "name":
			if n := clean(m.N, 40); n != "" {
				t.St.Name = n
			}
			t.St.Note = clean(m.M, 200)
			t.cast(obj{"t": "town", "name": t.St.Name, "note": t.St.Note, "rules": t.St.Rules})
		case "south":
			t.St.South = m.On
			t.cast(obj{"t": "south", "on": m.On})
		case "rules":
			t.St.Rules = cleanLines(m.M, 800)
			t.cast(obj{"t": "town", "name": t.St.Name, "note": t.St.Note, "rules": t.St.Rules})
		case "gate":
			u := CleanURL(m.M)
			if u == "" || len(t.St.Gates) >= 6 {
				t.toast(c, "Give the town's full address, like https://town.example.org. Six gates is the most.")
				return
			}
			for _, g := range t.St.Gates {
				if g.URL == u {
					return
				}
			}
			t.St.Gates = append(t.St.Gates, Gate{URL: u, Name: strings.TrimSuffix(strings.SplitN(u, "://", 2)[1], "/")})
			t.cast(t.gatesView())
		case "ungate":
			for i, g := range t.St.Gates {
				if g.URL == m.M {
					t.St.Gates = append(t.St.Gates[:i], t.St.Gates[i+1:]...)
					break
				}
			}
			t.cast(t.gatesView())
		case "invite":
			t.St.Invite = clean(m.M, 40)
		}
	}
	t.touchTown()
	t.staff()
}

func (t *Town) roleChanged(c *Client) {
	f := t.face(c)
	f["t"] = "join"
	t.castAs(c, f)
	t.send(c, obj{"t": "staff", "reports": t.St.Reports, "bans": t.St.Bans, "invite": t.St.Invite, "role": c.P.Role, "list": t.listState(), "noscripts": t.St.NoScripts, "nomodels": t.St.NoModels, "models": t.ModelMax > 0 && t.HasModel != nil})
}
