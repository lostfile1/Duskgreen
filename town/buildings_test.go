package town

import (
	"math"
	"testing"
)

func TestBuildings(t *testing.T) {
	for s := 0; s < Styles; s++ {
		ps, seen := building(s), map[[5]int]bool{}
		if len(ps) < 40 || len(ps) > 250 {
			t.Errorf("building %d has %d pieces", s, len(ps))
		}
		for i, p := range ps {
			k := [5]int{p[1], p[2], p[3], p[4], p[5]}
			if p[0] != i+1 || !validPiece(&p) || seen[k] {
				t.Errorf("building %d: bad or doubled piece %v", s, p)
			}
			seen[k] = true
		}
	}
}

func TestRestyle(t *testing.T) {
	w := setup(t)
	a, b := w.join("Ana"), w.join("Bo")
	w.do(a, obj{"t": "claim", "v": Styles - 1})
	h := w.Homes[a.c.P.Home]
	if len(h.Pieces) != len(building(Styles-1)) {
		t.Fatal("not the building asked for")
	}
	w.do(b, obj{"t": "home", "a": "style", "id": h.ID, "v": 4})
	if len(h.Pieces) != len(building(Styles-1)) {
		t.Fatal("a stranger rebuilt it")
	}
	s, _ := homeSpot(h)
	at(b, s.X, s.Z)
	w.do(a, obj{"t": "home", "a": "style", "id": h.ID, "v": 6})
	if len(h.Pieces) != len(building(6)) || h.Next != len(h.Pieces) || len(h.Progs) != 1 {
		t.Fatal("not rebuilt")
	}
	if lx, lz := s.local(b.c.x, b.c.z); math.Abs(lx) < PlotHalf && math.Abs(lz) < PlotHalf {
		t.Fatal("a visitor is stuck in the new walls")
	}
	w.do(a, obj{"t": "home", "a": "style", "id": h.ID, "v": 99})
	w.do(a, obj{"t": "styles"})
	if l := a.f.last("styles"); l == nil || len(l["l"].([]any)) != Styles || len(h.Pieces) != len(building(6)) {
		t.Fatal("styles")
	}
}
