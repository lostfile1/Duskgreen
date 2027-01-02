package town

import (
	"crypto/rand"
	"encoding/hex"
	"time"
)

// A person can wear a model of their own. The town only knows its name, which
// is a hash of the file; whoever runs the town keeps the files (models.go,
// next to main.go). With no keeper set, as in the one-tab demo, this is off.

type upload struct {
	H, Hash string
	Size    int
	exp     time.Time
}

func isHash(s string) bool {
	if len(s) != 64 {
		return false
	}
	for _, c := range s {
		if !(c >= '0' && c <= '9' || c >= 'a' && c <= 'f') {
			return false
		}
	}
	return true
}

func (t *Town) modelsOn() bool { return t.ModelMax > 0 && t.HasModel != nil && !t.St.NoModels }

// modelLimit is what the page is told: how big a model may be, or 0 for none.
func (t *Town) modelLimit() int {
	if !t.modelsOn() {
		return 0
	}
	return t.ModelMax
}

// modelOf is what others are told to draw someone with.
func (t *Town) modelOf(p *Person) string {
	if p.Model == "" || !t.modelsOn() || t.St.BadModels[p.Model] {
		return ""
	}
	return p.Model
}

func (t *Town) modelChanged(c *Client) {
	c.P.Trace = true
	t.touch(c.P)
	f := t.face(c)
	f["t"] = "join"
	t.castAs(c, f)
	t.send(c, obj{"t": "model", "a": "set", "h": t.modelOf(c.P)})
}

func (t *Town) model(c *Client, m *in) {
	now := t.Now()
	switch m.A {
	case "none":
		delete(t.wanted, c.H)
		if c.P.Model != "" {
			c.P.Model = ""
			t.modelChanged(c)
		}
	case "want":
		if !t.modelsOn() {
			t.toast(c, "Own models are switched off in this town.")
			return
		}
		if !isHash(m.H) || m.V <= 0 {
			return
		}
		if t.St.BadModels[m.H] {
			t.toast(c, "The host has taken that model out of this town.")
			t.send(c, obj{"t": "model", "a": "no"})
			return
		}
		if m.V > t.ModelMax {
			t.toast(c, "That file is too big. This town takes models up to %d MB.", t.ModelMax>>20)
			return
		}
		if !c.bTown.take(now, 0.2, 8, 1) {
			t.toast(c, "Slow down a little.")
			t.send(c, obj{"t": "model", "a": "set", "h": t.modelOf(c.P)}) // so the page shows what is really worn
			return
		}
		if t.wanted == nil {
			t.wanted = map[string]string{}
		}
		t.wanted[c.H] = m.H  // a file still on its way from an earlier choice must not win
		if t.HasModel(m.H) { // somebody brought the same file before
			c.P.Model = m.H
			t.modelChanged(c)
			return
		}
		for k, u := range t.uploads {
			if now.After(u.exp) || u.H == c.H {
				delete(t.uploads, k)
			}
		}
		if len(t.uploads) >= 64 {
			t.toast(c, "Too many people are sending models right now. Try again in a minute.")
			return
		}
		b := make([]byte, 16)
		rand.Read(b)
		k := hex.EncodeToString(b)
		if t.uploads == nil {
			t.uploads = map[string]upload{}
		}
		t.uploads[k] = upload{c.H, m.H, m.V, now.Add(3 * time.Minute)}
		t.send(c, obj{"t": "model", "a": "send", "k": k})
	}
}

// TakeUpload hands out what a ticket was for, once.
func (t *Town) TakeUpload(k string) (who, hash string, size int, ok bool) {
	u, ok := t.uploads[k]
	delete(t.uploads, k)
	if !ok || t.Now().After(u.exp) || !t.modelsOn() || t.People[u.H] == nil {
		return "", "", 0, false
	}
	return u.H, u.Hash, u.Size, true
}

// SetModel is called once the file has arrived and been checked.
func (t *Town) SetModel(h, hash string) {
	p := t.People[h]
	if p == nil || !isHash(hash) || t.St.BadModels[hash] || t.wanted[h] != hash {
		return
	}
	delete(t.wanted, h)
	p.Model = hash
	t.touch(p)
	if c := t.byH[h]; c != nil {
		t.modelChanged(c)
	}
}

// ModelsInUse lists the files worth keeping.
func (t *Town) ModelsInUse() map[string]bool {
	in := map[string]bool{}
	for _, p := range t.People {
		if p.Model != "" {
			in[p.Model] = true
		}
	}
	for _, u := range t.uploads {
		in[u.Hash] = true
	}
	return in
}

// dropModel is the host taking a model out of the town for good.
func (t *Town) dropModel(h string) {
	p := t.People[h]
	if p == nil || p.Model == "" {
		return
	}
	if t.St.BadModels == nil {
		t.St.BadModels = map[string]bool{}
	}
	if len(t.St.BadModels) < 2000 {
		t.St.BadModels[p.Model] = true
	}
	bad := p.Model
	for g, q := range t.People { // and off anyone else who wears the same file
		if q.Model == bad {
			q.Model = ""
			t.touch(q)
			if o := t.byH[g]; o != nil {
				t.modelChanged(o)
				t.toast(o, "The host took your model out of this town. You have the standard look again.")
			}
		}
	}
	t.touchTown()
}
