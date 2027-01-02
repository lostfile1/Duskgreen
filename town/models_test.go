package town

import (
	"strings"
	"testing"
	"time"
)

func TestOwnModels(t *testing.T) {
	w := setup(t)
	a, b := w.join("Ana"), w.join("Bo")
	h1, h2 := strings.Repeat("a1", 32), strings.Repeat("b2", 32)
	w.do(a, obj{"t": "model", "a": "want", "h": h1, "v": 1000})
	if a.f.last("model") != nil || a.c.P.Model != "" {
		t.Fatal("models with nobody to keep the files")
	}
	kept := map[string]bool{}
	w.HasModel, w.ModelMax = func(h string) bool { return kept[h] }, 1<<20
	for _, m := range []obj{{"h": h1, "v": 2 << 20}, {"h": "short", "v": 10}, {"h": strings.Repeat("Z", 64), "v": 10}, {"h": h1, "v": 0}, {"h": h1, "v": -4}} {
		m["t"], m["a"] = "model", "want"
		w.do(a, m)
	}
	if len(w.uploads) != 0 {
		t.Fatal("a ticket for a file that is too big or has no proper name")
	}
	w.do(a, obj{"t": "model", "a": "want", "h": h1, "v": 1000})
	k, _ := a.f.last("model")["k"].(string)
	if len(k) != 32 || a.c.P.Model != "" {
		t.Fatal("no ticket, or worn before the file arrived")
	}
	if _, _, _, ok := w.TakeUpload("nonsense"); ok {
		t.Fatal("any ticket works")
	}
	who, hash, size, ok := w.TakeUpload(k)
	if !ok || who != a.c.H || hash != h1 || size != 1000 {
		t.Fatal("ticket")
	}
	if _, _, _, ok := w.TakeUpload(k); ok {
		t.Fatal("a ticket worked twice")
	}
	kept[h1] = true
	b.f.got = nil
	w.SetModel(who, hash)
	if a.c.P.Model != h1 || !b.f.saw(`"mdl":"`+h1) || a.f.last("model")["h"] != h1 {
		t.Fatal("not worn, or nobody was told")
	}
	// a file the town already has needs no second upload
	w.do(b, obj{"t": "model", "a": "want", "h": h1, "v": 1000})
	if b.c.P.Model != h1 || len(w.uploads) != 0 {
		t.Fatal("same file, asked for again")
	}
	// a ticket runs out
	w.do(b, obj{"t": "model", "a": "want", "h": h2, "v": 500})
	k, _ = b.f.last("model")["k"].(string)
	w.now = w.now.Add(5 * time.Minute)
	if _, _, _, ok := w.TakeUpload(k); ok {
		t.Fatal("an old ticket worked")
	}
	// newcomers are told what people wear
	c := w.join("Cy")
	if !c.f.saw(`"mdl":"` + h1) {
		t.Fatal("a newcomer does not see the model")
	}
	if !w.ModelsInUse()[h1] || w.ModelsInUse()[h2] {
		t.Fatal("which files to keep")
	}
	// the host takes one away: it comes off everyone and cannot come back
	w.do(b, obj{"t": "host", "a": "unmodel", "h": a.c.H})
	if a.c.P.Model != h1 {
		t.Fatal("anyone can take a model away")
	}
	c.c.P.Role = "host"
	w.do(c, obj{"t": "host", "a": "unmodel", "h": a.c.H})
	if a.c.P.Model != "" || b.c.P.Model != "" || a.f.last("model")["h"] != "" {
		t.Fatal("still worn")
	}
	w.do(a, obj{"t": "model", "a": "want", "h": h1, "v": 1000})
	w.SetModel(a.c.H, h1)
	if a.c.P.Model != "" {
		t.Fatal("a removed model came back")
	}
	// switched off for the whole town
	kept[h2] = true
	w.do(b, obj{"t": "model", "a": "want", "h": h2, "v": 500})
	if b.c.P.Model != h2 {
		t.Fatal("another model")
	}
	w.do(c, obj{"t": "host", "a": "models", "on": false})
	if w.modelOf(b.c.P) != "" || b.f.last("model")["max"] != 0.0 {
		t.Fatal("still shown when switched off")
	}
	w.do(a, obj{"t": "model", "a": "want", "h": h2, "v": 500})
	if a.c.P.Model != "" {
		t.Fatal("set while switched off")
	}
	w.do(c, obj{"t": "host", "a": "models", "on": true})
	if w.modelOf(b.c.P) != h2 {
		t.Fatal("not back")
	}
	w.do(b, obj{"t": "model", "a": "none"})
	if b.c.P.Model != "" {
		t.Fatal("cannot take it off")
	}
	w.Flush(true)
	if w2, err := New(w.st, w.Town.Now); err != nil || !w2.St.BadModels[h1] {
		t.Fatal("the removal was not kept")
	}
}

func TestEmptyLot(t *testing.T) {
	w := setup(t)
	a, b := w.join("Ana"), w.join("Bo")
	w.do(a, obj{"t": "claim", "v": -1})
	h := w.Homes[a.c.P.Home]
	if h == nil || len(h.Pieces) != 0 || h.Lot < 0 || h.Next != 0 {
		t.Fatal("no bare lot")
	}
	w.do(b, obj{"t": "claim", "v": -7}) // nonsense gets the cottage, as before
	if hb := w.Homes[b.c.P.Home]; hb == nil || len(hb.Pieces) != len(building(0)) {
		t.Fatal("odd styles")
	}
	// the very first piece goes down, and it is kept
	w.do(a, obj{"t": "piece", "id": h.ID, "a": "add", "p": Piece{0, kFloor, 0, 0, 0, 0, 3}})
	w.do(a, obj{"t": "piece", "id": h.ID, "a": "add", "p": Piece{0, kWall, 0, 0, 2, 0, 3}})
	if len(h.Pieces) != 2 || h.Pieces[0][0] == h.Pieces[1][0] {
		t.Fatal("cannot build on bare ground: ", h.Pieces)
	}
	w.Flush(true)
	if w2, err := New(w.st, w.Town.Now); err != nil || len(w2.Homes[h.ID].Pieces) != 2 {
		t.Fatal("not kept")
	}
	// and a home can be cleared back to bare ground
	hb := w.Homes[b.c.P.Home]
	w.do(b, obj{"t": "home", "a": "style", "id": hb.ID, "v": -1})
	if len(hb.Pieces) != 0 || len(hb.Progs) != 0 {
		t.Fatal("not cleared")
	}
	if !w.mayEnter(a.c, hb) {
		t.Fatal("an empty lot can be walked onto")
	}
}

// A file still on its way when its owner has already chosen another must not win.
func TestLateUpload(t *testing.T) {
	w := setup(t)
	a := w.join("Ana")
	h1, h2 := strings.Repeat("a1", 32), strings.Repeat("b2", 32)
	kept := map[string]bool{h2: true}
	w.HasModel, w.ModelMax = func(h string) bool { return kept[h] }, 1<<20
	w.do(a, obj{"t": "model", "a": "want", "h": h1, "v": 1000})
	who, hash, _, ok := w.TakeUpload(a.f.last("model")["k"].(string))
	w.do(a, obj{"t": "model", "a": "want", "h": h2, "v": 1000})
	if !ok || a.c.P.Model != h2 {
		t.Fatal("setup")
	}
	kept[h1] = true
	w.SetModel(who, hash)
	if a.c.P.Model != h2 {
		t.Fatal("the slow first file replaced the second choice")
	}
	w.do(a, obj{"t": "model", "a": "want", "h": h1, "v": 1000})
	w.do(a, obj{"t": "model", "a": "none"})
	w.SetModel(who, h1)
	if a.c.P.Model != "" {
		t.Fatal("taken off, yet it came back")
	}
}
