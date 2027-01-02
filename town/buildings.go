package town

// The ready-made buildings someone can start from. Each is only a list of
// pieces, so once it is theirs they can change every wall.

const (
	kStairs, kGlass, kBox              = 8, 11, 12
	kPine, kFlower, kRock              = 27, 29, 30
	kPicture, kCounter, kStove         = 33, 34, 35
	kFridge, kPond, kStatue            = 36, 39, 41
	kTelescope, kHammock               = 43, 44
	kSpire, kTowerRoof, kDome          = 47, 48, 49
	kBattlement, kArch, kRoundWindow   = 50, 51, 52
	kAwning, kRailing, kChimney        = 53, 54, 55
	kSteep, kSteepGable, kGlassRoof    = 56, 57, 58
	kSign, kFlag, kLogWall, kMillSails = 59, 60, 61, 62
	kPillar                            = 7
)

// Styles is how many buildings there are to choose from; their names are in
// web/src/main.js, in this order.
const Styles = 12

type builder struct{ ps []Piece }

func (b *builder) add(kind, x, y, z, rot, col int) {
	b.ps = append(b.ps, Piece{len(b.ps) + 1, kind, x, y, z, rot, col})
}

// floor lays one storey, leaving out the cells where stairs come up.
func (b *builder) floor(xs, zs []int, y, col int, holes ...[2]int) {
	for _, x := range xs {
	cell:
		for _, z := range zs {
			for _, h := range holes {
				if h == [2]int{x, z} {
					continue cell
				}
			}
			b.add(kFloor, x, y, z, 0, col)
		}
	}
}

// walls stand around the outside of xs by zs. Each side lists its kinds,
// left to right or back to front; the last one repeats, and -1 is a gap.
func (b *builder) walls(xs, zs []int, y, col int, front, back, left, right []int) {
	pick := func(l []int, i int) int { return l[min(i, len(l)-1)] }
	put := func(k, x, z, rot int) {
		if k >= 0 {
			b.add(k, x, y, z, rot, col)
		}
	}
	for i, x := range xs {
		put(pick(front, i), x, zs[len(zs)-1]+2, 0)
		put(pick(back, i), x, zs[0]-2, 2)
	}
	for i, z := range zs {
		put(pick(left, i), xs[0]-2, z, 3)
		put(pick(right, i), xs[len(xs)-1]+2, z, 1)
	}
}

// steep puts a tall roof over four cells' width, closed at both ends.
func (b *builder) steep(zs []int, y, roof, wall int) {
	for _, z := range zs {
		b.add(kSteep, -6, y, z, 1, roof)
		b.add(kSteep, -2, y+8, z, 1, roof)
		b.add(kSteep, 6, y, z, 3, roof)
		b.add(kSteep, 2, y+8, z, 3, roof)
	}
	for _, z := range []int{zs[0] - 2, zs[len(zs)-1] + 2} {
		b.add(kSteepGable, -6, y, z, 0, wall)
		b.add(kSteepGable, 6, y, z, 2, wall)
		for _, x := range []int{-2, 2} {
			b.add(kLow, x, y, z, 0, wall)
			b.add(kLow, x, y+4, z, 0, wall)
		}
		b.add(kSteepGable, -2, y+8, z, 0, wall)
		b.add(kSteepGable, 2, y+8, z, 2, wall)
	}
}

// garden is the path to the gate, its fence and a lamp.
func (b *builder) garden(from, fence int) {
	for z := from; z < 20; z += 2 {
		b.add(kSlab, 2, 0, z, 0, 2)
	}
	if fence >= 0 {
		for _, x := range []int{-17, -13, -9, -5, 9, 13, 17} {
			b.add(kFence, x, 0, 19, 0, fence)
		}
	}
	b.add(kLamp, 6, 0, 16, 0, 6)
	b.add(kPlanter, -7, 0, 15, 0, 4)
	b.add(kPlanter, 11, 0, 15, 0, 4)
}

func building(style int) []Piece {
	if style < 0 { // bare ground, to build on from nothing
		return []Piece{}
	}
	if style < 3 || style >= Styles {
		return starter(max(0, min(style, 2)))
	}
	b := &builder{}
	x4, z3 := []int{-6, -2, 2, 6}, []int{-8, -4, 0}
	w, win, door, log := kWall, kWindow, kDoor, kLogWall
	switch style {
	case 3: // log cabin
		b.floor(x4, z3, 0, 5)
		b.walls(x4, z3, 0, 5, []int{win, log, door, win}, []int{log}, []int{log, win, log}, []int{log, win, log})
		b.steep(z3, 12, 12, 5)
		b.add(kChimney, -5, 20, -6, 0, 18)
		for _, x := range x4 { // porch
			b.add(kFloor, x, 0, 4, 0, 4)
		}
		b.add(kRailing, -6, 1, 6, 0, 4)
		b.add(kRailing, -2, 1, 6, 0, 4)
		b.add(kRailing, 6, 1, 6, 0, 4)
		b.add(kBench, -5, 1, 4, 0, 4)
		b.add(kFire, -5, 1, -9, 0, 2)
		b.add(kRug, -3, 1, -4, 0, 18)
		b.add(kSofa, -4, 1, -2, 2, 12)
		b.add(kBed, 6, 1, -7, 0, 18)
		b.add(kTable, 5, 1, -1, 0, 5)
		b.add(kFloorLamp, 1, 1, -9, 0, 6)
		b.add(kPine, -15, 0, -12, 0, 12)
		b.add(kPine, 14, 0, -14, 0, 12)
		b.add(kPine, -15, 0, 4, 0, 12)
		b.add(kRock, 13, 0, 2, 0, 2)
		b.garden(8, 4)
	case 4: // castle
		z4 := []int{-12, -8, -4, 0}
		b.floor(x4, z4, 0, 7)
		b.walls(x4, z4, 0, 2, []int{w, w, kArch, w}, []int{w, kRoundWindow, kRoundWindow, w}, []int{w, win, win, w}, []int{w, win, win, w})
		b.add(kStairs, -6, 1, -6, 0, 2)
		b.floor(x4, z4, 12, 2, [2]int{-6, -8}, [2]int{-6, -4})
		b.walls(x4, z4, 13, 2, []int{kBattlement}, []int{kBattlement}, []int{kBattlement}, []int{kBattlement})
		for _, c := range [][2]int{{6, 0}, {6, -12}, {-6, -12}} {
			b.walls([]int{c[0]}, []int{c[1]}, 13, 2, []int{win}, []int{win}, []int{win}, []int{win})
			b.add(kSpire, c[0], 25, c[1], 0, 19)
			b.add(kFlag, c[0], 34, c[1], 0, 8)
		}
		b.add(kRailing, -4, 13, -8, 1, 6)
		b.add(kRailing, -4, 13, -4, 1, 6)
		b.add(kRug, 2, 1, -6, 1, 17)
		b.add(kTable, 2, 1, -9, 0, 4)
		b.add(kChair, 2, 1, -11, 0, 17)
		b.add(kFire, 6, 1, -12, 0, 2)
		b.add(kFloorLamp, -1, 1, -12, 0, 6)
		b.add(kFlag, -4, 0, 6, 0, 8)
		b.add(kFlag, 8, 0, 6, 0, 8)
		b.garden(4, -1)
	case 5: // windmill
		x3 := []int{-6, -2, 2}
		b.floor(x3, z3, 0, 5)
		b.walls(x3, z3, 0, 0, []int{win, w, door}, []int{w, win, w}, []int{w}, []int{win, w, win})
		b.add(kStairs, -6, 1, -5, 0, 5)
		b.floor(x3, z3, 12, 5, [2]int{-6, -8}, [2]int{-6, -4})
		b.walls(x3, z3, 12, 0, []int{w, win, w}, []int{w, win, w}, []int{w}, []int{w, win, w})
		b.add(kStairs, 2, 13, -5, 0, 5)
		b.floor(x3, z3, 24, 5, [2]int{2, -8}, [2]int{2, -4})
		b.walls(x3, z3, 24, 0, []int{w, kRoundWindow, w}, []int{w, win, w}, []int{w, win, w}, []int{w, win, w})
		b.add(kTowerRoof, -2, 36, -4, 0, 18)
		b.add(kMillSails, -2, 31, 3, 0, 5)
		b.add(kTable, 3, 1, -3, 0, 5)
		b.add(kCounter, 2, 1, -9, 0, 9)
		b.add(kStove, 0, 1, -9, 0, 0)
		b.add(kRug, -2, 13, -3, 1, 9)
		b.add(kSofa, -3, 13, -9, 0, 9)
		b.add(kBed, -6, 25, -7, 0, 9)
		b.add(kFloorLamp, -2, 25, -9, 0, 6)
		b.add(kTree, 14, 0, -10, 0, 11)
		for x := 8; x <= 16; x += 4 {
			b.add(kFlower, x, 0, 4, 0, 10)
			b.add(kFlower, x, 0, 8, 0, 8)
		}
		b.garden(4, 5)
	case 6: // café
		z2 := []int{-8, -4}
		b.floor(x4, z2, 0, 1)
		b.walls(x4, z2, 0, 14, []int{kGlass, kGlass, door, kGlass}, []int{w}, []int{w, win}, []int{w, win})
		b.floor(x4, z2, 12, 0)
		b.walls(x4, z2, 13, 14, []int{kLow}, []int{kLow}, []int{kLow}, []int{kLow})
		for _, x := range x4 {
			b.add(kAwning, x, 9, -2, 0, 8)
			b.add(kFloor, x, 0, 0, 0, 2)
			b.add(kFloor, x, 0, 4, 0, 2)
		}
		b.add(kSign, 8, 7, -1, 0, 8)
		for _, x := range []int{-7, -5, -3} {
			b.add(kCounter, x, 1, -6, 0, 5)
		}
		b.add(kStove, -7, 1, -9, 0, 0)
		b.add(kFridge, -4, 1, -9, 0, 14)
		b.add(kPicture, 2, 1, -10, 0, 10)
		b.add(kMusic, 1, 1, -9, 0, 8)
		b.add(kComputer, 7, 1, -8, 3, 10)
		for _, x := range []int{-5, 6} {
			b.add(kTable, x, 1, 2, 0, 0)
			b.add(kChair, x-2, 1, 2, 1, 8)
			b.add(kChair, x+2, 1, 2, 3, 8)
		}
		b.add(kTable, 6, 1, -5, 0, 0)
		b.add(kStrings, -4, 1, 6, 0, 0)
		b.add(kStrings, 4, 1, 6, 0, 0)
		b.garden(8, -1)
	case 7: // greenhouse
		b.floor(x4, z3, 0, 2)
		b.walls(x4, z3, 0, 0, []int{kGlass, kGlass, door, kGlass}, []int{kGlass}, []int{kGlass}, []int{kGlass})
		for _, z := range z3 {
			b.add(kGlassRoof, -6, 12, z, 1, 0)
			b.add(kGlassRoof, -2, 16, z, 1, 0)
			b.add(kGlassRoof, 6, 12, z, 3, 0)
			b.add(kGlassRoof, 2, 16, z, 3, 0)
		}
		for _, z := range []int{-10, 2} {
			b.add(kGable, -6, 12, z, 0, 0)
			b.add(kLow, -2, 12, z, 0, 0)
			b.add(kGable, -2, 16, z, 0, 0)
			b.add(kGable, 6, 12, z, 2, 0)
			b.add(kLow, 2, 12, z, 0, 0)
			b.add(kGable, 2, 16, z, 2, 0)
		}
		for z := -8; z <= 0; z += 4 {
			for _, x := range []int{-7, -4, 7} {
				b.add(kPlanter, x, 1, z, 0, 4)
			}
		}
		b.add(kPond, 2, 1, -6, 0, 0)
		b.add(kBench, -1, 1, 0, 2, 5)
		b.add(kBush, 4, 1, -9, 0, 11)
		b.add(kTree, -15, 0, -10, 0, 11)
		b.add(kBush, 14, 0, -6, 0, 12)
		b.add(kHammock, 14, 0, 6, 1, 14)
		b.garden(4, 0)
	case 8: // observatory
		b.floor(x4, z3, 0, 22)
		b.walls(x4, z3, 0, 21, []int{kRoundWindow, w, door, w}, []int{w, win, win, w}, []int{w, win, w}, []int{w, win, w})
		b.add(kStairs, -6, 1, -5, 0, 7)
		b.floor(x4, z3, 12, 7, [2]int{-6, -8}, [2]int{-6, -4})
		b.walls(x4, z3, 13, 0, []int{kRailing}, []int{kRailing}, []int{kRailing}, []int{kRailing})
		b.add(kRailing, -4, 13, -8, 1, 0)
		b.add(kRailing, -4, 13, -4, 1, 0)
		b.add(kDome, 4, 13, -6, 0, 9)
		b.add(kTelescope, -1, 13, 0, 2, 10)
		b.add(kBench, 5, 13, 0, 2, 5)
		b.add(kComputer, 7, 1, -4, 3, 9)
		b.add(kDesk, 3, 1, -9, 0, 5)
		b.add(kShelf, 0, 1, -9, 0, 5)
		b.add(kRug, 2, 1, -4, 0, 19)
		b.add(kBed, 6, 1, 0, 1, 19)
		b.add(kFloorLamp, -3, 1, -9, 0, 6)
		b.add(kPine, -15, 0, -12, 0, 12)
		b.add(kRock, 14, 0, 0, 0, 7)
		b.garden(4, 22)
	case 9: // library
		b.floor(x4, z3, 0, 4)
		b.walls(x4, z3, 0, 18, []int{win, w, door, win}, []int{w}, []int{w, win, w}, []int{w, win, w})
		b.add(kStairs, 6, 1, -5, 0, 4)
		b.floor(x4, z3, 12, 4, [2]int{6, -8}, [2]int{6, -4})
		b.walls(x4, z3, 12, 18, []int{win, kRoundWindow, kRoundWindow, win}, []int{w}, []int{w, win, w}, []int{w, win, w})
		b.steep(z3, 24, 6, 18)
		b.add(kRailing, 4, 13, -8, 3, 4)
		b.add(kRailing, 4, 13, -4, 3, 4)
		for _, x := range []int{-7, -4, -1, 2} {
			b.add(kShelf, x, 1, -9, 0, 4)
			b.add(kShelf, x, 13, -9, 0, 4)
		}
		b.add(kShelf, -7, 1, 0, 1, 4)
		b.add(kTable, -3, 1, -4, 0, 5)
		b.add(kChair, -3, 1, -6, 0, 12)
		b.add(kChair, -3, 1, -2, 2, 12)
		b.add(kFloorLamp, 0, 1, -5, 0, 6)
		b.add(kRug, -3, 13, -4, 0, 12)
		b.add(kSofa, -3, 13, -2, 2, 12)
		b.add(kDesk, -7, 13, -1, 1, 4)
		b.add(kFloorLamp, -7, 13, -5, 0, 6)
		b.add(kStatue, -10, 0, 9, 0, 2)
		b.add(kTree, -15, 0, -12, 0, 12)
		b.add(kBush, 11, 0, 5, 0, 12)
		b.garden(4, 6)
	case 10: // glass villa
		b.floor(x4, z3, 0, 0)
		b.walls(x4, z3, 0, 0, []int{kGlass, kGlass, door, kGlass}, []int{w}, []int{w, kGlass, kGlass}, []int{w})
		b.add(kStairs, 6, 1, -5, 0, 5)
		b.floor(x4, z3, 12, 0, [2]int{6, -8}, [2]int{6, -4})
		up := []int{-2, 2, 6}
		b.walls(up, []int{-8, -4}, 12, 0, []int{kGlass, kGlass, -1}, []int{w}, []int{kGlass}, []int{w})
		b.floor(up, []int{-8, -4}, 24, 6)
		for _, x := range x4 { // terrace
			b.add(kRailing, x, 13, 2, 0, 6)
		}
		b.add(kRailing, 8, 13, 0, 1, 6)
		for _, z := range z3 {
			b.add(kRailing, -8, 13, z, 3, 6)
		}
		b.add(kRailing, -6, 13, -10, 2, 6)
		b.add(kRailing, 4, 13, -8, 3, 6)
		b.add(kSofa, -5, 1, -2, 2, 7)
		b.add(kRug, -4, 1, -5, 0, 20)
		b.add(kPicture, -6, 1, -10, 0, 16)
		b.add(kCounter, 0, 1, -9, 0, 6)
		b.add(kStove, -2, 1, -9, 0, 6)
		b.add(kBed, 0, 13, -7, 0, 20)
		b.add(kFloorLamp, 2, 13, -9, 0, 6)
		b.add(kHammock, -4, 13, 0, 0, 20)
		b.add(kPond, -13, 0, 2, 0, 0)
		b.add(kBench, -13, 0, 8, 2, 0)
		b.add(kTree, 14, 0, -8, 0, 11)
		b.garden(4, 6)
	case 11: // treehouse
		for _, c := range [][2]int{{-8, -10}, {8, -10}, {-8, 2}, {8, 2}, {0, -4}} {
			b.add(kPillar, c[0], 0, c[1], 0, 4)
		}
		b.add(kTree, -11, 0, -12, 0, 11)
		b.add(kTree, 11, 0, -12, 0, 12)
		b.add(kTree, -12, 0, 0, 0, 11)
		b.add(kTree, 12, 0, -2, 0, 11)
		b.floor(x4, z3, 12, 5)
		b.add(kStairs, 2, 0, 6, 2, 5)
		b.add(kSlab, 2, 0, 11, 0, 2)
		in := []int{-8, -4}
		b.walls(x4, in, 13, 5, []int{win, log, door, win}, []int{log, win, win, log}, []int{log, win}, []int{log, win})
		b.steep(in, 25, 11, 5)
		b.add(kRailing, -6, 13, 2, 0, 4)
		b.add(kRailing, -2, 13, 2, 0, 4)
		b.add(kRailing, 6, 13, 2, 0, 4)
		b.add(kRailing, -8, 13, 0, 3, 4)
		b.add(kRailing, 8, 13, 0, 1, 4)
		b.add(kBed, -6, 13, -7, 0, 11)
		b.add(kRug, 0, 13, -6, 0, 10)
		b.add(kShelf, 0, 13, -9, 0, 5)
		b.add(kTable, 6, 13, -7, 0, 5)
		b.add(kFloorLamp, 7, 13, -9, 0, 6)
		b.add(kHammock, -2, 0, -7, 0, 16)
		b.add(kStrings, -4, 5, 2, 0, 0)
		b.garden(13, 4)
	}
	return b.ps
}

// restyle swaps a home for another ready-made building. What it was is gone,
// so the page asks first and offers a copy.
func (t *Town) restyle(h *Home, style int) {
	for _, p := range h.Pieces {
		t.pieceGone(h, p[0])
	}
	h.furnish(style)
	h.Plants, h.Labels, h.Hist = map[int]*Plant{}, nil, nil
	t.touchHome(h)
	t.toHome(h, t.full(h))
	for _, o := range t.clients { // whoever was inside might now be in a wall
		if t.homeAt(o.x, o.z, 0) == h {
			t.toDoor(o, h)
			t.put(o)
		}
	}
}

func (h *Home) furnish(style int) {
	h.Pieces, h.Progs = building(style), nil
	h.Next = len(h.Pieces)
	for _, p := range h.Pieces {
		if p[1] == kComputer {
			h.Progs = map[int]*Prog{p[0]: {Name: "Doorbell", Src: welcomeProgram, On: true}}
		}
	}
}

// styles lets the page draw a picture of every building to choose from.
func (t *Town) styles(c *Client, _ *in) {
	l := [][]Piece{}
	for i := 0; i < Styles; i++ {
		l = append(l, building(i))
	}
	t.send(c, obj{"t": "styles", "l": l})
}
