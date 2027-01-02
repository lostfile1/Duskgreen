package town

import (
	"crypto/ed25519"
	"encoding/hex"
	"encoding/json"
	"net/url"
	"sort"
	"strings"
)

// ---- things people make ----
//
// A making is a small group of pieces saved as one object. Its maker signs it
// with their own key, so any town can check who made it, and it can travel
// with whoever owns it. No town has to trust another town's word.

type Making struct {
	ID    int    `json:"id"`
	Doc   string `json:"doc"` // exactly what was signed
	Sig   string `json:"sig"`
	By    string `json:"by"` // handle of the maker
	Name  string `json:"n"`
	Maker string `json:"mn"`
	Count int    `json:"c"`
	Price int    `json:"price"` // -1 not for sale
	Sold  int    `json:"sold"`
	Runs  bool   `json:"runs,omitempty"` // it has a program in it
	T     int64  `json:"at"`
	ps    []Piece
}

type Signed struct {
	Doc string `json:"doc"`
	Sig string `json:"sig"`
}

type makingDoc struct {
	Old       string   `json:"porchlight"` // the working name, on objects signed before the rename
	Duskgreen string   `json:"duskgreen"`
	N         string   `json:"n"`
	Mk        string   `json:"mk"`
	Mn        string   `json:"mn"`
	P         [][6]int `json:"p"`
	S         []progIn `json:"s"` // programs and names that belong to it
}

const (
	maxMakingPieces = 100
	maxPocket       = 40
	startCandles    = 20
	dailyCandles    = 30
)

func verify(key, doc, sig string) bool {
	k, e1 := hex.DecodeString(key)
	s, e2 := hex.DecodeString(sig)
	return e1 == nil && e2 == nil && len(k) == ed25519.PublicKeySize && ed25519.Verify(k, []byte(doc), s)
}

func openMaking(s Signed) (*makingDoc, []Piece, bool) {
	var d makingDoc
	if len(s.Doc) > 20000 || json.Unmarshal([]byte(s.Doc), &d) != nil || (d.Duskgreen != "making" && d.Old != "making") || len(d.Mk) != 64 ||
		len(d.P) == 0 || len(d.P) > maxMakingPieces || clean(d.N, 40) == "" || !verify(d.Mk, s.Doc, s.Sig) {
		return nil, nil, false
	}
	src := 0
	for _, x := range d.S {
		src += len(x.Src)
	}
	if src > 10000 || len(d.S) > maxMakingPieces {
		return nil, nil, false
	}
	var ps []Piece
	comps := 0
	for i, p := range d.P {
		if p[0] == kComputer {
			if comps++; comps > maxComputers {
				return nil, nil, false
			}
		}
		q := Piece{i + 1, p[0], p[1], p[2], p[3], p[4], p[5]}
		if !validPiece(&q) || q[1] >= ShopKind0 { // shop furniture is not for resale
			return nil, nil, false
		}
		ps = append(ps, q)
	}
	return &d, ps, true
}

func (p *Person) owns(id int) bool { return p.Own[id] }

func (p *Person) keep(id int) {
	if p.Own == nil {
		p.Own = map[int]bool{}
	}
	p.Own[id] = true
}

// learn records a making this town may not have seen before.
func (t *Town) learn(s Signed) *Making {
	d, ps, ok := openMaking(s)
	if !ok {
		return nil
	}
	for _, m := range t.St.Makings {
		if m.Sig == s.Sig {
			return m
		}
	}
	if len(t.St.Makings) >= 20000 {
		return nil
	}
	runs := false
	for _, x := range d.S {
		runs = runs || x.Src != ""
	}
	by := Handle(d.Mk)
	if root := t.devices[d.Mk]; root != "" {
		by = Handle(root)
	}
	t.St.NextID++
	m := &Making{ID: t.St.NextID, Doc: s.Doc, Sig: s.Sig, By: by, Name: clean(d.N, 40), Maker: clean(d.Mn, 24), Count: len(ps), Price: -1, T: t.Now().Unix(), ps: ps, Runs: runs}
	t.St.Makings[m.ID] = m
	t.touchTown()
	return m
}

func (m *Making) pieces() []Piece {
	if m.ps == nil {
		_, m.ps, _ = openMaking(Signed{m.Doc, m.Sig})
	}
	return m.ps
}

func (t *Town) marketView(c *Client) obj {
	list, own := []*Making{}, []*Making{}
	for _, m := range t.St.Makings {
		if c.P.owns(m.ID) {
			own = append(own, m)
		}
		if m.Price >= 0 && !c.P.Blocks[m.By] {
			list = append(list, m)
		}
	}
	sort.Slice(own, func(i, j int) bool { return own[i].ID > own[j].ID })
	sort.Slice(list, func(i, j int) bool { return list[i].T > list[j].T })
	if len(list) > 60 { // newest forty, then the best loved of the rest
		rest := list[40:]
		sort.Slice(rest, func(i, j int) bool { return rest[i].Sold > rest[j].Sold })
		list = list[:60]
	}
	return obj{"t": "market", "list": list, "own": own, "coins": c.P.Coins}
}

func (t *Town) make_(c *Client, m *in) {
	s := Signed{m.Doc, m.Sig}
	d, _, ok := openMaking(s)
	if !ok || (d.Mk != c.P.Key && t.devices[d.Mk] != c.P.Key) || c.P.Muted > t.Now().Unix() {
		t.toast(c, "That object could not be saved.")
		return
	}
	n := 0
	for _, x := range t.St.Makings {
		if x.By == c.H {
			n++
		}
	}
	if n >= 40 {
		t.toast(c, "You have made forty objects here. Remove one first.")
		return
	}
	mk := t.learn(s)
	if mk == nil {
		return
	}
	mk.By = c.H
	mk.Price = min(max(m.V, -1), 999)
	c.P.keep(mk.ID)
	c.P.Trace = true
	t.logAct(c, "made an object", mk.Name)
	t.touch(c.P)
	t.touchTown()
	t.send(c, t.marketView(c))
	t.toast(c, "%s is yours to place, sell or carry through a gate.", mk.Name)
}

func (t *Town) trade(c *Client, m *in) {
	mk := t.St.Makings[m.ID]
	switch m.A {
	case "list":
	case "price":
		if mk == nil || mk.By != c.H {
			return
		}
		mk.Price = min(max(m.V, -1), 999)
		mk.T = t.Now().Unix()
	case "buy":
		if mk == nil || mk.Price < 0 || c.P.owns(mk.ID) || c.P.Blocks[mk.By] {
			return
		}
		if len(c.P.Own) >= 200 {
			t.toast(c, "You own two hundred objects. Let one go first.")
			return
		}
		if c.P.Coins < mk.Price {
			t.toast(c, "That costs %d candles and you have %d.", mk.Price, c.P.Coins)
			return
		}
		c.P.Coins -= mk.Price
		c.P.keep(mk.ID)
		c.P.Trace = true
		mk.Sold++
		if p := t.People[mk.By]; p != nil {
			p.Coins += mk.Price
			t.touch(p)
			t.news(mk.By, "sale", c.P.Name, "bought your %s for %d candles", mk.Name, mk.Price)
			if o := t.byH[mk.By]; o != nil {
				t.coins(o, mk.Price, "")
			}
		}
		t.coins(c, -mk.Price, "")
	case "let":
		if mk == nil {
			return
		}
		delete(c.P.Own, mk.ID)
		if mk.By == c.H {
			mk.Price = -1
			for _, p := range t.People {
				if p.owns(mk.ID) {
					mk = nil // someone still has it, so the town keeps it
					break
				}
			}
			if mk != nil {
				delete(t.St.Makings, mk.ID)
			}
		}
	case "give":
		p := t.People[m.H]
		if p == nil || !c.P.Friends[m.H] || m.V < 1 || m.V > c.P.Coins {
			return
		}
		c.P.Coins -= m.V
		p.Coins += m.V
		t.touch(p)
		t.news(m.H, "sale", c.P.Name, "gave you %d candles", m.V)
		if o := t.byH[m.H]; o != nil {
			t.coins(o, m.V, "")
		}
		t.coins(c, -m.V, "")
	default:
		return
	}
	if m.A != "list" {
		t.touch(c.P)
		t.touchTown()
	}
	t.send(c, t.marketView(c))
}

func (t *Town) coins(c *Client, d int, why string) {
	t.send(c, obj{"t": "coins", "c": c.P.Coins, "d": d, "why": why})
}

// earn pays for doing something for the town, once a day per thing, up to a
// daily limit. Candles are only ever earned; there is nowhere to buy them.
func (t *Town) earn(c *Client, what string, n int, why string) {
	day := t.Now().Format("2006-01-02")
	if c.P.EarnDay != day {
		c.P.EarnDay, c.P.Earned, c.P.EarnedFor = day, 0, map[string]bool{}
	}
	if c.P.EarnedFor == nil {
		c.P.EarnedFor = map[string]bool{}
	}
	n = min(n, dailyCandles-c.P.Earned)
	if n <= 0 || c.P.EarnedFor[what] {
		return
	}
	c.P.EarnedFor[what] = true
	c.P.Earned += n
	c.P.Coins += n
	t.touch(c.P)
	t.coins(c, n, why)
}

// stamp places a whole making at once, turned to face any of four ways.
func (t *Town) stamp(c *Client, m *in) {
	h, mk := t.Homes[m.ID], t.St.Makings[m.V]
	if h == nil || mk == nil || !t.mayBuild(c, h) || !c.P.owns(mk.ID) || m.P[5] < 0 || m.P[5] > 3 {
		return
	}
	var add []Piece
	for _, p := range mk.pieces() {
		x, z := p[2], p[4]
		for r := 0; r < m.P[5]; r++ {
			x, z = z, -x
		}
		q := Piece{0, p[1], x + m.P[2], p[3] + m.P[3], z + m.P[4], (p[5] + m.P[5]) % 4, p[6]}
		if !validPiece(&q) {
			t.toast(c, "It does not fit inside the plot there.")
			return
		}
		add = append(add, q)
	}
	if len(add) == 0 || len(h.Pieces)+len(add) > MaxPieces {
		t.toast(c, "There is not enough room left in this home for that.")
		return
	}
	comps := 0
	for _, q := range add {
		if q[1] == kComputer {
			comps++
		}
	}
	if comps > 0 && h.computers()+comps > maxComputers {
		t.toast(c, "A home can have %d computers, and this object needs %d.", maxComputers, comps)
		return
	}
	ids := []int{}
	for _, q := range add {
		h.Next++
		q[0] = h.Next
		ids = append(ids, q[0])
		h.Pieces = append(h.Pieces, q)
		after := q
		t.record(h, c, nil, &after)
	}
	if d, _, ok := openMaking(Signed{mk.Doc, mk.Sig}); ok {
		h.carry(d.S, func(i int) int {
			if i < 0 || i >= len(ids) {
				return 0
			}
			return ids[i]
		})
	}
	t.touchHome(h)
	t.toHome(h, t.full(h))
	t.send(c, obj{"t": "stamped", "id": h.ID, "ids": ids})
}

func (t *Town) unstamp(c *Client, m *in) {
	h := t.Homes[m.ID]
	if h == nil || !t.mayBuild(c, h) || len(m.Pts) > maxMakingPieces {
		return
	}
	rm := map[int]bool{}
	for _, id := range m.Pts {
		rm[id] = true
	}
	keep := h.Pieces[:0:0]
	for _, p := range h.Pieces {
		if rm[p[0]] {
			before := p
			t.record(h, c, &before, nil)
			t.pieceGone(h, p[0])
			delete(h.Plants, p[0])
		} else {
			keep = append(keep, p)
		}
	}
	h.Pieces = keep
	t.touchHome(h)
	t.toHome(h, t.full(h))
}

// ---- one person, many towns ----
//
// A pass is a short note signed by your key at home: "the browser holding this
// is me, at that town, for the next few minutes". The key itself never
// travels. The town you arrive at ties its own key for you to your real one,
// so you have the same identity everywhere and no town can act as you elsewhere.

type passDoc struct {
	Duskgreen string   `json:"duskgreen"`
	Key       string   `json:"key"`
	For       string   `json:"for"`
	Exp       int64    `json:"exp"`
	Nonce     string   `json:"nonce"`
	Home      string   `json:"home"`
	Friends   []string `json:"friends"`
	Blocks    []string `json:"blocks"`
	Pocket    []Signed `json:"pocket"`
}

// readPass returns the pass if it is genuine, meant for this town, and unused.
func (t *Town) readPass(s *Signed, host string) *passDoc {
	if s == nil || len(s.Doc) > 60000 {
		return nil
	}
	var d passDoc
	now := t.Now().Unix()
	if json.Unmarshal([]byte(s.Doc), &d) != nil || d.Duskgreen != "pass" || len(d.Key) != 64 || !strings.EqualFold(d.For, host) ||
		d.Exp < now || d.Exp > now+900 || len(d.Nonce) < 16 || len(d.Nonce) > 64 || t.St.Used[d.Nonce] != 0 || !verify(d.Key, s.Doc, s.Sig) {
		return nil
	}
	return &d
}

func (t *Town) unpack(p *Person, d *passDoc) {
	t.St.Used[d.Nonce] = d.Exp
	if u, err := url.Parse(d.Home); err == nil && (u.Scheme == "https" || u.Scheme == "http") && len(d.Home) < 200 {
		p.From = u.Host
	}
	for i, s := range d.Pocket {
		if i >= maxPocket {
			break
		}
		if m := t.learn(s); m != nil && len(p.Own) < 200 {
			p.keep(m.ID)
		}
	}
	// People you blocked at home stay blocked here.
	for i, b := range d.Blocks {
		if i >= 500 {
			break
		}
		if len(b) == 16 && b != p.Key[:16] {
			if p.Blocks == nil {
				p.Blocks = map[string]bool{}
			}
			p.Blocks[b] = true
		}
	}
	// Friends elsewhere are friends here as soon as both have arrived and both say so.
	me := p.Key[:16]
	p.Claims = map[string]bool{}
	for i, f := range d.Friends {
		if i >= 500 {
			break
		}
		if len(f) == 16 {
			p.Claims[f] = true
			if q := t.People[f]; q != nil && q.Claims[me] && !q.Blocks[me] && !p.Blocks[f] {
				for _, pr := range [][2]*Person{{p, q}, {q, p}} {
					if pr[0].Friends == nil {
						pr[0].Friends = map[string]bool{}
					}
					pr[0].Friends[pr[1].Key[:16]] = true
				}
				t.touch(q)
			}
		}
	}
	p.Trace = true
	t.touchTown()
}

// ---- gates to other towns ----

type Gate struct {
	URL  string `json:"url"`
	Name string `json:"n"`
	Here int    `json:"here"`
	Up   bool   `json:"up"`
}

// CleanURL accepts only a plain town address.
func CleanURL(s string) string {
	u, err := url.Parse(strings.TrimSpace(s))
	if err != nil || (u.Scheme != "http" && u.Scheme != "https") || u.Host == "" || u.User != nil || len(s) > 200 {
		return ""
	}
	return u.Scheme + "://" + u.Host + "/"
}

func (t *Town) gatesView() obj { return obj{"t": "gates", "g": t.St.Gates} }

// GateNews is told by the server what the towns behind the gates are up to.
func (t *Town) GateNews(url, name string, here int, up bool) {
	for i := range t.St.Gates {
		g := &t.St.Gates[i]
		if g.URL != url {
			continue
		}
		was := *g
		g.Up, g.Here = up, max(0, here)
		if n := clean(name, 40); n != "" {
			g.Name = n
		}
		if was != *g {
			t.touchTown()
			t.cast(t.gatesView())
		}
	}
}
