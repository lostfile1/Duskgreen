package town

import "math"

type spot struct{ X, Z, R float64 }

// lots are the places a home can stand: rings around the green, nearest first,
// each facing the middle, with four streets left clear.
var lots = makeLots()

func makeLots() []spot {
	var out []spot
	for k := 0; len(out) < MaxHomes; k++ {
		r := 62 + 32*float64(k)
		n := int(2 * math.Pi * r / 28)
		for i := 0; i < n; i++ {
			a := (float64(i) + 0.5) * 2 * math.Pi / float64(n)
			x, z := r*math.Cos(a), r*math.Sin(a)
			if math.Abs(x) < 13.5 || math.Abs(z) < 13.5 {
				continue
			}
			out = append(out, spot{x, z, math.Atan2(-math.Cos(a), -math.Sin(a))})
			if len(out) == MaxHomes {
				break
			}
		}
	}
	return out
}

func cellOf(x, z float64) [2]int { return [2]int{int(math.Floor(x / 32)), int(math.Floor(z / 32))} }

// lotGrid finds the few lots that could contain a point without scanning them all.
var lotGrid = func() map[[2]int][]int {
	g := map[[2]int][]int{}
	for i, s := range lots {
		seen := map[[2]int]bool{}
		for _, dx := range []float64{-15, 0, 15} {
			for _, dz := range []float64{-15, 0, 15} {
				if c := cellOf(s.X+dx, s.Z+dz); !seen[c] {
					seen[c] = true
					g[c] = append(g[c], i)
				}
			}
		}
	}
	return g
}()

var commonsSpot = spot{24, 12, -math.Pi / 2}

func homeSpot(h *Home) (spot, bool) {
	if h.ID == CommonsID {
		return commonsSpot, true
	}
	if h.Lot < 0 || h.Lot >= len(lots) {
		return spot{}, false
	}
	return lots[h.Lot], true
}

// local turns world metres into a plot's own coordinates.
func (s spot) local(x, z float64) (float64, float64) {
	dx, dz := x-s.X, z-s.Z
	c, n := math.Cos(s.R), math.Sin(s.R)
	return dx*c - dz*n, dx*n + dz*c
}

func (s spot) world(x, z float64) (float64, float64) {
	c, n := math.Cos(s.R), math.Sin(s.R)
	return s.X + x*c + z*n, s.Z - x*n + z*c
}

// Lanterns for the run, in order; the first is also the start and finish.
var Lanterns = func() [][2]float64 {
	var l [][2]float64
	for i := 0; i < 8; i++ {
		a := math.Pi/2 + float64(i)*math.Pi/4
		r := 42.0
		l = append(l, [2]float64{math.Round(r * math.Cos(a)), math.Round(r * math.Sin(a))})
	}
	return l
}()

const (
	pitchX, pitchZ   = -26.0, 0.0
	pitchHW, pitchHL = 9.0, 14.0
	goalHalf         = 3.0
)

// Piece kinds the server itself needs to know. The full catalogue, with
// shapes, is web/src/pieces.js; KindCount must match its length.
const (
	kFloor, kWall, kLow, kDoor, kWindow = 0, 1, 2, 3, 4
	kRoof, kGable                       = 5, 6
	kFence, kSlab                       = 9, 10
	kLamp, kChair, kTable, kSofa, kBed  = 15, 16, 17, 18, 19
	kShelf, kRug, kFloorLamp, kDesk     = 20, 21, 22, 23
	kFire, kPlanter, kTree, kBush       = 24, 25, 26, 28
	kFlowers, kBench, kMusic, kStrings  = 29, 31, 32, 38
	kComputer                           = 45
	KindCount                           = 47
)

// starter returns a small finished home so nobody begins with an empty lot.
func starter(style int) []Piece {
	var ps []Piece
	add := func(kind, x, y, z, rot, col int) { ps = append(ps, Piece{len(ps) + 1, kind, x, y, z, rot, col}) }
	wall, roof, trim := []int{3, 9, 14}[style], []int{18, 12, 21}[style], []int{0, 1, 22}[style]
	// garden path, fence, lamp
	for z := 9; z < 20; z += 2 {
		add(kSlab, 1, 0, z, 0, 2)
	}
	for _, x := range []int{-18, -14, -10, -6, 8, 12, 16} {
		add(kFence, x+1, 0, 19, 0, trim)
	}
	add(kLamp, 4, 0, 10, 0, 6)
	add(kPlanter, -6, 0, 9, 0, 4)
	add(kPlanter, 10, 0, 9, 0, 4)
	add(kBush, -11, 0, 8, 0, 11)
	add(kTree, -15, 0, -13, 0, 11)
	add(kTree, 15, 0, -10, 0, 12)
	// 8 m x 6 m cottage, door facing the green
	for x := -6; x <= 6; x += 4 {
		for z := -8; z <= 0; z += 4 {
			add(kFloor, x, 0, z, 0, 5)
		}
	}
	for _, x := range []int{-6, -2, 2, 6} {
		if x == 2 {
			add(kDoor, x, 0, 2, 0, wall)
		} else {
			add(kWindow, x, 0, 2, 0, wall)
		}
		add(kWall, x, 0, -10, 2, wall)
	}
	for _, z := range []int{-8, -4, 0} {
		k := kWall
		if z == -4 {
			k = kWindow
		}
		add(k, -8, 0, z, 3, wall)
		add(k, 8, 0, z, 1, wall)
	}
	for _, z := range []int{-8, -4, 0} {
		add(kRoof, -6, 12, z, 1, roof)
		add(kRoof, -2, 16, z, 1, roof)
		add(kRoof, 6, 12, z, 3, roof)
		add(kRoof, 2, 16, z, 3, roof)
	}
	for _, z := range []int{-10, 2} {
		add(kGable, -6, 12, z, 0, wall)
		add(kLow, -2, 12, z, 0, wall)
		add(kGable, -2, 16, z, 0, wall)
		add(kGable, 6, 12, z, 2, wall)
		add(kLow, 2, 12, z, 0, wall)
		add(kGable, 2, 16, z, 2, wall)
	}
	add(kRug, -2, 1, -4, 0, []int{17, 13, 20}[style])
	switch style {
	case 0:
		add(kFire, -4, 1, -9, 0, 2)
		add(kSofa, -3, 1, -3, 2, 17)
		add(kBed, 6, 1, -7, 0, 14)
	case 1:
		add(kDesk, -4, 1, -8, 0, 5)
		add(kComputer, 4, 1, -2, 3, 13)
		add(kShelf, 1, 1, -9, 0, 5)
		add(kBed, 6, 1, -7, 0, 9)
	case 2:
		add(kMusic, -3, 1, -8, 0, 21)
		add(kSofa, -3, 1, -2, 2, 13)
		add(kTable, 5, 1, -6, 0, 5)
		add(kChair, 5, 1, -4, 2, 13)
	}
	add(kFloorLamp, 6, 1, 0, 0, 6)
	return ps
}

func commons() *Home {
	h := &Home{ID: CommonsID, Owner: "town", Name: "The shared garden", Plants: map[int]*Plant{}}
	add := func(kind, x, y, z, rot, col int) {
		h.Next++
		h.Pieces = append(h.Pieces, Piece{h.Next, kind, x, y, z, rot, col})
	}
	for r := -12; r <= 12; r += 8 {
		for c := -13; c <= 13; c += 5 {
			if c > -2 && c < 2 {
				continue
			}
			add(kPlanter, c, 0, r, 0, 4)
		}
	}
	add(kBench, 0, 0, -16, 0, 5)
	add(kBench, 0, 0, 5, 2, 5)
	for i := -16; i <= 16; i += 4 {
		add(kFence, i, 0, -19, 0, 0)
	}
	return h
}

// Questions for the board, one a day.
var questions = []string{
	"What did you have for dinner, honestly?",
	"What sound instantly takes you back to being ten?",
	"What is something small you fixed lately?",
	"Which smell means home?",
	"What are you unreasonably good at?",
	"What is the best thing within ten steps of you right now?",
	"What song have you worn out this month?",
	"What would you put in a tiny museum about your week?",
	"What did you believe for far too long?",
	"What is the oldest thing you still use?",
	"If this town got one more building, what should it be?",
	"What game would you play again for the first time?",
	"What is your most defended food opinion?",
	"What was the last thing that made you laugh out loud?",
	"What is a word you like saying?",
	"What did you make with your hands most recently?",
	"What is outside your nearest window?",
	"What is something you want to learn but keep putting off?",
	"What is the best cheap thing you ever bought?",
	"Which animal has the right idea?",
	"What is a tradition only your family or friends have?",
	"What would the you of five years ago not believe?",
	"What is your comfort rewatch, reread or replay?",
	"What is the worst job you ever had?",
	"What weather suits you?",
	"What do you always pack and never use?",
	"What small thing would you like someone to notice?",
	"What is a place you can still walk through in your head?",
	"What is your least useful talent?",
	"What are you looking forward to?",
}

// mural is what is on the drawing wall before anyone has touched it: an
// evening street, so the first person has something to add to.
func mural() []byte {
	w := make([]byte, WallW*WallH)
	for y := 0; y < WallH; y++ {
		for x := 0; x < WallW; x++ {
			c := byte(12)
			if y > 26 {
				c = 13
			}
			if y > 46 {
				c = 15
			}
			hill := 62 + int(9*math.Sin(float64(x)/21)+5*math.Sin(float64(x)/9))
			if y > hill {
				c = 9
			}
			if y > 76+int(3*math.Sin(float64(x)/13)) {
				c = 7
			}
			w[y*WallW+x] = c
		}
	}
	box := func(x, y, bw, bh int, c byte) {
		for j := max(0, y); j < min(WallH, y+bh); j++ {
			for i := max(0, x); i < min(WallW, x+bw); i++ {
				w[j*WallW+i] = c
			}
		}
	}
	for i := 0; i < 26; i++ {
		box((i*53+11)%WallW, (i*17)%24+1, 1, 1, 3)
	}
	Stroke([]int{158, 15}, 6, func(x, y int) { w[y*WallW+x] = 6 })
	for i, wall := range []byte{4, 11, 5, 8} {
		x := 14 + i*45
		box(x, 62, 26, 20, wall)
		for j := 0; j < 11; j++ {
			box(x-2+j, 61-j, 30-2*j, 1, 14)
		}
		box(x+4, 67, 6, 6, 6)
		box(x+16, 67, 6, 6, 6)
		box(x+11, 74, 5, 8, 1)
	}
	return w
}
