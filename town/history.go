package town

import (
	"math"
	"sort"
	"strings"
)

// Every change to a home is remembered for a while, with who made it, so one
// person's changes can be taken back without touching anybody else's.

type Edit struct {
	T int64  `json:"t"`
	H string `json:"h"`
	B *Piece `json:"b,omitempty"` // before; nil when the piece was new
	A *Piece `json:"a,omitempty"` // after; nil when it was removed
	P *Prog  `json:"p,omitempty"` // the program it held, or held before
	L string `json:"l,omitempty"` // its name
	R int    `json:"r,omitempty"` // for a program change, the computer
}

const maxHist = 1200

func (t *Town) record(h *Home, c *Client, before, after *Piece) {
	e := Edit{T: t.Now().Unix(), H: c.H, B: before, A: after}
	if after == nil && before != nil {
		e.L = h.Labels[before[0]]
		if p := h.Progs[before[0]]; p != nil {
			e.P = &Prog{Name: p.Name, Src: p.Src, On: p.On, Data: p.Data}
		}
	}
	h.Hist = append(h.Hist, e)
	h.trimHist()
	what := "built at "
	if after == nil {
		what = "removed things at "
	} else if before != nil {
		what = "changed things at "
	}
	t.logAct(c, what+h.Name, "")
}

// recordProg keeps what a program was before someone changed it.
func (t *Town) recordProg(h *Home, c *Client, r int, was *Prog) {
	old := &Prog{}
	if was != nil {
		old = &Prog{Name: was.Name, Src: was.Src, On: was.On}
	}
	h.Hist = append(h.Hist, Edit{T: t.Now().Unix(), H: c.H, P: old, R: r})
	n := 0
	for i := len(h.Hist) - 1; i >= 0; i-- { // programs are big: the last few are enough
		if h.Hist[i].R != 0 {
			if n++; n > 8 {
				h.Hist = append(h.Hist[:i], h.Hist[i+1:]...)
			}
		}
	}
	h.trimHist()
}

func (h *Home) trimHist() {
	if len(h.Hist) > maxHist {
		h.Hist = append([]Edit{}, h.Hist[len(h.Hist)-maxHist:]...)
	}
}

// undo takes back one person's changes made between two moments, newest first.
// Anything someone else has changed since is left alone.
func (t *Town) undo(h *Home, who string, from, to int64) int {
	n := 0
	keep := []Edit{}
	for i := len(h.Hist) - 1; i >= 0; i-- {
		e := h.Hist[i]
		if e.H != who || e.T < from || e.T > to {
			keep = append(keep, e)
			continue
		}
		switch {
		case e.R != 0:
			if _, ok := h.computerAt(e.R); !ok {
				continue
			}
			if p := h.Progs[e.R]; p != nil && p.Src != e.P.Src {
				p.Src, p.Name, p.On = e.P.Src, e.P.Name, e.P.On
				t.stopComputer(h, e.R)
				n++
			}
		case e.B == nil && e.A != nil:
			if j := h.find(e.A[0]); j >= 0 && h.Pieces[j] == *e.A {
				t.pieceGone(h, e.A[0])
				delete(h.Plants, e.A[0])
				h.Pieces = append(h.Pieces[:j], h.Pieces[j+1:]...)
				n++
			}
		case e.A == nil && e.B != nil:
			if h.find(e.B[0]) < 0 && len(h.Pieces) < MaxPieces && (e.B[1] != kComputer || h.computers() < maxComputers) {
				h.Pieces = append(h.Pieces, *e.B)
				if e.L != "" {
					if h.Labels == nil {
						h.Labels = map[int]string{}
					}
					h.Labels[e.B[0]] = e.L
				}
				if e.P != nil {
					if h.Progs == nil {
						h.Progs = map[int]*Prog{}
					}
					p := *e.P
					h.Progs[e.B[0]] = &p
				}
				n++
			}
		case e.B != nil:
			if j := h.find(e.A[0]); j >= 0 && h.Pieces[j] == *e.A {
				h.Pieces[j] = *e.B
				n++
			}
		}
	}
	for i, j := 0, len(keep)-1; i < j; i, j = i+1, j-1 {
		keep[i], keep[j] = keep[j], keep[i]
	}
	h.Hist = keep
	t.touchHome(h)
	t.toHome(h, t.full(h))
	return n
}

// histView groups changes into visits: one person, no gap over an hour.
func (t *Town) histView(h *Home) []obj {
	type visit struct {
		h        string
		from, to int64
		n        [4]int
	}
	var vs []*visit
	open := map[string]*visit{}
	for _, e := range h.Hist {
		v := open[e.H]
		if v == nil || e.T-v.to > 3600 {
			v = &visit{h: e.H, from: e.T}
			open[e.H] = v
			vs = append(vs, v)
		}
		v.to = e.T
		switch {
		case e.R != 0:
			v.n[3]++
		case e.B == nil:
			v.n[0]++
		case e.A == nil:
			v.n[1]++
		default:
			v.n[2]++
		}
	}
	sort.Slice(vs, func(i, j int) bool { return vs[i].to > vs[j].to })
	out := []obj{}
	for i, v := range vs {
		if i >= 40 {
			break
		}
		name := "someone who has left"
		if p := t.People[v.h]; p != nil {
			name = p.Name
		}
		out = append(out, obj{"h": v.h, "n": name, "from": v.from, "to": v.to, "add": v.n[0], "del": v.n[1], "set": v.n[2], "prog": v.n[3]})
	}
	return out
}

func (t *Town) hist(c *Client, m *in) {
	h := t.Homes[m.ID]
	if h == nil || (h.Owner != c.H && c.P.Role == "") {
		return
	}
	if m.A == "undo" {
		n := t.undo(h, m.H, m.W, int64(m.V))
		name := "someone"
		if p := t.People[m.H]; p != nil {
			name = p.Name
		}
		t.logAct2(c, "took back changes at "+h.Name, "by "+name, m.H)
		if n == 0 {
			t.toast(c, "There was nothing left to take back: others have changed it since.")
		} else {
			t.toast(c, "Took back %d changes by %s.", n, name)
		}
	}
	t.send(c, obj{"t": "hist", "id": h.ID, "l": t.histView(h)})
}

// ---- who did what ----

// Act is one line of the town's log. The host and helpers can read it. It
// holds what people did to shared things, never what they said or where they went.
type Act struct {
	T int64  `json:"t"`
	H string `json:"h"`
	N string `json:"n"`
	K string `json:"k"`           // what they did
	W string `json:"w,omitempty"` // to what or whom
	O string `json:"o,omitempty"` // the other person, if any
	C int    `json:"c,omitempty"` // how many times
}

func (t *Town) logAct(c *Client, what, to string) { t.logAct2(c, what, to, "") }

func (t *Town) logAct2(c *Client, what, to, other string) {
	now := t.Now().Unix()
	for i := len(t.Log) - 1; i >= 0 && i > len(t.Log)-30; i-- { // the same thing again soon is one line
		a := &t.Log[i]
		if a.H == c.H && a.K == what && a.W == to && a.O == other && now-a.T < 900 {
			a.T = now
			a.C++
			t.dirty["log.json"] = true
			return
		}
	}
	t.Log = append(t.Log, Act{T: now, H: c.H, N: c.P.Name, K: what, W: to, O: other, C: 1})
	if len(t.Log) > 1500 {
		t.Log = append([]Act{}, t.Log[len(t.Log)-1500:]...)
	}
	t.dirty["log.json"] = true
}

func (t *Town) logView(c *Client, m *in) {
	if c.P.Role == "" {
		return
	}
	out := []Act{}
	for i := len(t.Log) - 1; i >= 0 && len(out) < 100; i-- {
		if a := t.Log[i]; m.H == "" || a.H == m.H || a.O == m.H {
			out = append(out, a)
		}
	}
	t.send(c, obj{"t": "log", "h": m.H, "l": out})
}

// forgetActs removes someone from the log and from every home's history.
func (t *Town) forgetActs(h, homeName string) {
	keep := t.Log[:0:0]
	for _, a := range t.Log {
		if a.H != h && a.O != h && (homeName == "" || !strings.Contains(a.K+a.W, homeName)) {
			keep = append(keep, a)
		}
	}
	t.Log = keep
	t.dirty["log.json"] = true
	for _, hm := range t.Homes {
		es := hm.Hist[:0:0]
		for _, e := range hm.Hist {
			if e.H != h {
				es = append(es, e)
			}
		}
		if len(es) != len(hm.Hist) {
			hm.Hist = es
			t.touchHome(hm)
		}
	}
}

// undoEverywhere takes back all someone did in other people's homes.
func (t *Town) undoEverywhere(who string) int {
	n := 0
	for _, id := range t.homeIDs() {
		if h := t.Homes[id]; h.Owner != who && len(h.Hist) > 0 {
			for _, e := range h.Hist {
				if e.H == who {
					n += t.undo(h, who, 0, math.MaxInt64)
					break
				}
			}
		}
	}
	return n
}
