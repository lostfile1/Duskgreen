package town

import (
	"math"
	"math/rand"
	"sort"
	"time"
)

// ---- who came ----
// Counts only. Nothing here says who anybody is or what they did.

type Day struct {
	D    string `json:"d"`
	Came int    `json:"came"` // different people
	New  int    `json:"new"`  // here for the first time
	Kept int    `json:"kept"` // of that day's newcomers, how many came again on a later day
	Peak int    `json:"peak"` // most at once
	Sec  int    `json:"sec"`  // time spent, all together
}

const keepDays = 120

func (t *Town) today() *Day {
	d, s := t.Now().Format("2006-01-02"), &t.St
	if n := len(s.Days); n == 0 || s.Days[n-1].D != d {
		s.Days = append(s.Days, Day{D: d})
		if len(s.Days) > keepDays {
			s.Days = append([]Day{}, s.Days[len(s.Days)-keepDays:]...)
		}
	}
	return &s.Days[len(s.Days)-1]
}

func (t *Town) countVisit(p *Person, isNew bool) {
	d := t.today()
	if p.Came != d.D {
		d.Came++
		if isNew {
			d.New++
		} else if first := time.Unix(p.Created, 0).In(t.Now().Location()).Format("2006-01-02"); !p.Back && first != d.D {
			p.Back = true
			for i := range t.St.Days {
				if t.St.Days[i].D == first {
					t.St.Days[i].Kept++
				}
			}
		}
		p.Came = d.D
	}
	d.Peak = max(d.Peak, len(t.clients))
	t.touchTown()
}

func (t *Town) statsView(c *Client, _ *in) {
	if c.P.Role == "" {
		t.toast(c, hostHelp)
		return
	}
	pub := 0
	for _, h := range t.Homes {
		if h.Public {
			pub++
		}
	}
	t.send(c, obj{"t": "stats", "today": t.today().D, "days": t.St.Days, "people": len(t.People), "homes": len(t.Homes) - 1 - pub - len(t.Clubs), "clubs": len(t.Clubs)})
}

// ---- things the town builds together ----

type Project struct {
	Got  int            `json:"got"`
	By   map[string]int `json:"by,omitempty"`
	Anon int            `json:"anon,omitempty"` // from tills, wishes and people who have since left
	Done int64          `json:"done,omitempty"`
}

var projects = []struct {
	id   string
	cost int
	x, z float64
}{
	{"fountain", 150, 0, -16},
	{"stage", 300, 17, 30},
	{"clock", 500, 13, -24},
	{"lighthouse", 800, 36, -7},
	{"wheel", 1200, 25, -25},
}

func (t *Town) proj(id string) *Project {
	for _, p := range projects {
		if p.id == id {
			if t.St.Proj == nil {
				t.St.Proj = map[string]*Project{}
			}
			if t.St.Proj[id] == nil {
				t.St.Proj[id] = &Project{By: map[string]int{}}
			}
			if t.St.Proj[id].By == nil {
				t.St.Proj[id].By = map[string]int{}
			}
			return t.St.Proj[id]
		}
	}
	return nil
}

func (t *Town) built(id string) bool { p := t.St.Proj[id]; return p != nil && p.Done != 0 }

// current is what candles go towards: the host's choice, or else the next in line.
func (t *Town) current() string {
	if c := t.St.Cur; c != "" && t.proj(c) != nil && !t.built(c) {
		return c
	}
	for _, p := range projects {
		if !t.built(p.id) {
			return p.id
		}
	}
	return ""
}

func (t *Town) projView(c *Client) obj {
	l := []obj{}
	for _, d := range projects {
		p := t.proj(d.id)
		type who struct {
			N string `json:"n"`
			C int    `json:"c"`
		}
		by := []who{}
		for h, n := range p.By {
			if !c.P.Blocks[h] {
				by = append(by, who{t.nameOf(h), n})
			}
		}
		sort.Slice(by, func(i, j int) bool { return by[i].C > by[j].C || (by[i].C == by[j].C && by[i].N < by[j].N) })
		if len(by) > 12 {
			by = by[:12]
		}
		l = append(l, obj{"id": d.id, "cost": d.cost, "got": p.Got, "done": p.Done, "n": len(p.By), "by": by, "mine": p.By[c.H]})
	}
	return obj{"t": "proj", "cur": t.current(), "l": l}
}

func (t *Town) projChanged() {
	for _, c := range t.clients {
		t.send(c, t.projView(c))
	}
}

// fund puts candles towards the current project and finishes it when it is paid for.
func (t *Town) fund(h string, n int) int {
	id := t.current()
	if id == "" || n <= 0 {
		return 0
	}
	p, cost := t.proj(id), 0
	for _, d := range projects {
		if d.id == id {
			cost = d.cost
		}
	}
	n = min(n, cost-p.Got)
	p.Got += n
	if h != "" {
		p.By[h] += n
	} else {
		p.Anon += n
	}
	if p.Got >= cost {
		p.Done = t.Now().Unix()
		t.St.Cur = ""
		t.cast(obj{"t": "built", "id": id, "n": len(p.By)})
		for g := range p.By {
			if t.byH[g] == nil {
				t.builtNews(g, id)
			}
		}
	}
	t.touchTown()
	t.projChanged()
	return n
}

func (t *Town) builtNews(h, id string) {
	who := t.St.Name
	switch id {
	case "fountain":
		t.news(h, "built", who, "has a fountain now, and you helped build it")
	case "stage":
		t.news(h, "built", who, "has a stage now, and you helped build it")
	case "clock":
		t.news(h, "built", who, "has a clock tower now, and you helped build it")
	case "lighthouse":
		t.news(h, "built", who, "has a lighthouse now, and you helped build it")
	case "wheel":
		t.news(h, "built", who, "has a big wheel now, and you helped build it")
	}
}

func (t *Town) project(c *Client, m *in) {
	now := t.Now()
	switch m.A {
	case "give":
		if !c.bChat.take(now, 2, 6, 0.5) {
			return
		}
		if t.current() == "" {
			t.toast(c, "Everything is built. Thank you.")
			return
		}
		n := t.fund(c.H, min(m.V, c.P.Coins))
		if n <= 0 {
			t.toast(c, "You have no candles to give right now.")
			return
		}
		c.P.Coins -= n
		c.P.Trace = true
		t.touch(c.P)
		t.coins(c, -n, "")
	case "wish": // a candle in the fountain goes towards whatever is being built
		if !t.built("fountain") || math.Hypot(c.x, c.z+16) > 6 || !c.bChat.take(now, 0.5, 4, 1) {
			return
		}
		if t.current() != "" {
			if c.P.Coins < 1 {
				t.toast(c, "A wish costs one candle.")
				return
			}
			c.P.Coins--
			t.touch(c.P)
			t.coins(c, -1, "")
			t.fund("", 1)
		}
		b := enc(obj{"t": "wish", "id": c.ID})
		for _, o := range t.clients {
			if ok(c, o) && math.Hypot(o.x, o.z+16) < 60 {
				t.raw(o, b, false)
			}
		}
	default:
		t.send(c, t.projView(c))
	}
}

// onStage: someone standing on the stage is heard across the green.
func (t *Town) onStage(c *Client) bool {
	return c.x > 14 && c.x < 20 && c.z > 26 && c.z < 34 && c.y > 0.4 && c.y < 3 && t.built("stage")
}

func (t *Town) reach(c *Client, base float64) float64 {
	if t.onStage(c) {
		return base * 2.6
	}
	return base
}

// ---- public buildings ----

const maxPublic = 12

func (t *Town) publicHomes() int {
	n := 0
	for _, h := range t.Homes {
		if h.Public {
			n++
		}
	}
	return n
}

// ---- the pond ----

const (
	pondX, pondZ   = -22.0, -25.0
	pondRX, pondRZ = 6.0, 5.0
	biteWindow     = 2500 * time.Millisecond
)

func atPond(c *Client) bool {
	dx, dz := (c.x-pondX)/(pondRX+2.4), (c.z-pondZ)/(pondRZ+2.4)
	return dx*dx+dz*dz < 1
}

// What lives in the pond. Hours are the town's own clock; from > to wraps
// past midnight. The names and pictures are in web/src/places.js, same order.
var fishes = []struct {
	w        float64
	from, to int
	crowd    int // how many have to be fishing at once
	lo, hi   int // centimetres
}{
	{30, 0, 24, 0, 4, 9},      // minnow
	{24, 0, 24, 0, 15, 35},    // perch
	{22, 0, 24, 0, 12, 30},    // roach
	{16, 7, 19, 0, 10, 22},    // sunfish
	{14, 0, 24, 0, 30, 80},    // carp
	{12, 5, 11, 0, 25, 55},    // tench
	{12, 16, 22, 0, 25, 60},   // trout
	{6, 0, 24, 0, 50, 110},    // pike
	{9, 21, 5, 0, 40, 90},     // eel
	{7, 20, 6, 0, 50, 140},    // catfish
	{4, 9, 18, 0, 8, 25},      // goldfish
	{6, 0, 24, 0, 6, 14},      // crayfish
	{6, 18, 2, 0, 5, 10},      // frog
	{3, 23, 3, 0, 40, 70},     // moon carp
	{16, 0, 24, 3, 20, 40},    // silver bream: only when three fish together
	{0.6, 0, 24, 0, 120, 200}, // golden sturgeon
	{7, 0, 24, 0, 0, 0},       // old boot
	{4, 0, 24, 0, 0, 0},       // bottle with a note
}

const (
	Fishes   = 18
	fishJunk = 16 // from here on, not fish
)

type Catch struct {
	H   string `json:"h"`
	N   string `json:"n"`
	K   int    `json:"k"`
	Cm  int    `json:"cm"`
	Day string `json:"day"`
}

func (t *Town) fishing() int {
	n := 0
	for _, c := range t.clients {
		if !c.fishAt.IsZero() {
			n++
		}
	}
	return n
}

func (t *Town) fish(c *Client, m *in) {
	now := t.Now()
	switch m.A {
	case "cast":
		if !atPond(c) || t.place_(c) != 0 || !c.bChat.take(now, 1, 6, 0.5) {
			return
		}
		c.fishAt, c.fishBy = now.Add(4*time.Second+time.Duration(rand.Intn(9000))*time.Millisecond), time.Time{}
		t.send(c, obj{"t": "fish", "a": "cast"})
	case "stop":
		c.fishAt, c.fishBy = time.Time{}, time.Time{}
	case "pull":
		if c.fishAt.IsZero() {
			return
		}
		bit := !c.fishBy.IsZero() && !now.After(c.fishBy)
		c.fishAt, c.fishBy = time.Time{}, time.Time{}
		if !bit || !atPond(c) {
			t.send(c, obj{"t": "fish", "a": "away"})
			return
		}
		t.catch(c)
	}
}

func (t *Town) stepFishing() {
	now := t.Now()
	for _, c := range t.clients {
		switch {
		case c.fishAt.IsZero():
		case !atPond(c), !c.fishBy.IsZero() && now.After(c.fishBy.Add(600*time.Millisecond)):
			c.fishAt, c.fishBy = time.Time{}, time.Time{}
			t.send(c, obj{"t": "fish", "a": "away"})
		case c.fishBy.IsZero() && !now.Before(c.fishAt):
			c.fishBy = now.Add(biteWindow)
			t.send(c, obj{"t": "fish", "a": "bite"})
		}
	}
}

func (t *Town) catch(c *Client) {
	now := t.Now()
	hour, crowd, sum := now.Hour(), t.fishing()+1, 0.0
	can := func(i int) bool {
		f := fishes[i]
		in := hour >= f.from && hour < f.to
		if f.from > f.to {
			in = hour >= f.from || hour < f.to
		}
		return in && crowd >= f.crowd
	}
	for i, f := range fishes {
		if can(i) {
			sum += f.w
		}
	}
	k, r := 0, rand.Float64()*sum
	for i, f := range fishes {
		if can(i) {
			if k = i; r < f.w {
				break
			}
			r -= f.w
		}
	}
	f, p := fishes[k], c.P
	cm := f.lo + int(float64(f.hi-f.lo)*math.Pow(rand.Float64(), 1.7)+0.5)
	if p.Fish == nil {
		p.Fish = map[int][2]int{}
	}
	had := p.Fish[k]
	p.Fish[k] = [2]int{had[0] + 1, max(had[1], cm)}
	p.Trace = true
	t.touch(p)
	was := p.Coins
	if had[0] == 0 {
		t.earn(c, "fish"+itoa(k), 2, "")
	} else {
		t.earn(c, "fishing", 2, "")
	}
	v := obj{"t": "fish", "a": "got", "k": k, "cm": cm, "new": had[0] == 0, "best": cm > had[1] && had[0] > 0, "fish": p.Fish, "earned": p.Coins - was}
	if k == Fishes-1 { // somebody's old answer from the board, unsigned
		var notes []string
		for _, b := range t.St.Past {
			for h, a := range b.Answers {
				if h != c.H && !c.P.Blocks[h] {
					notes = append(notes, a.M)
				}
			}
		}
		if len(notes) > 0 {
			v["note"] = notes[rand.Intn(len(notes))]
		}
	}
	t.send(c, v)
	b := enc(obj{"t": "caught", "id": c.ID, "n": p.Name, "k": k, "cm": cm})
	for _, o := range t.clients {
		if o != c && ok(c, o) && math.Hypot(o.x-c.x, o.z-c.z) < 30 {
			t.raw(o, b, false)
		}
	}
	day := now.Format("2006-01-02")
	if best := t.St.Catch; k < fishJunk && (best == nil || best.Day != day || cm > best.Cm) {
		t.St.Catch = &Catch{c.H, p.Name, k, cm, day}
		t.touchTown()
		t.cast(obj{"t": "catch", "c": t.St.Catch})
	}
}

// placesForget takes a name off the plaques and the pond's record.
func (t *Town) placesForget(h string) {
	for _, p := range t.St.Proj {
		if n, was := p.By[h]; was {
			p.Anon += n
			delete(p.By, h)
		}
	}
	if t.St.Catch != nil && t.St.Catch.H == h {
		t.St.Catch = nil
	}
}
