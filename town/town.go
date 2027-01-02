package town

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/binary"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"log"
	"math"
	"sort"
	"strings"
	"sync"
	"sync/atomic"
	"time"
)

type bucket struct {
	tok  float64
	last time.Time
}

func (b *bucket) take(now time.Time, rate, burst, cost float64) bool {
	if b.last.IsZero() {
		b.tok = burst
	} else {
		b.tok = math.Min(burst, b.tok+rate*now.Sub(b.last).Seconds())
	}
	b.last = now
	if b.tok < cost {
		return false
	}
	b.tok -= cost
	return true
}

// Client is one person who is here now.
type Client struct {
	ID       uint16
	H        string // handle
	P        *Person
	peer     Peer
	ip       string
	x, y, z  float64
	yaw, an  byte
	moved    bool
	last     time.Time // last movement message
	allow    float64
	near     map[uint16]bool
	loaded   map[int]bool
	hears    bool // wants voice
	capts    bool // wants to read it
	phrase   [][]byte
	fishAt   time.Time // when the fish bites; zero when not fishing
	fishBy   time.Time // and how long it stays on
	spoke    time.Time
	speakers map[uint16]time.Time
	joined   time.Time
	dead     bool

	bAll, bChat, bTown, bInk, bOp, bVoice bucket

	trail   []int16
	runNext int
	runAt   time.Time
	runPath []int16
}

type Town struct {
	Now  func() time.Time
	Logf func(string, ...any)
	St   State

	People  map[string]*Person
	Homes   map[int]*Home
	Clubs   map[int]*Club
	clients map[uint16]*Client
	byH     map[string]*Client

	calls  chan func()
	done   chan struct{}
	store  Store
	dirty  map[string]bool
	gone   map[string]bool
	saveMu sync.Mutex
	busy   atomic.Bool
	saving sync.WaitGroup

	nextID    uint16
	tickN     int
	ball      [6]float64 // pos, vel
	ballLive  bool
	lines     []heard
	HostCode  string
	VAPID     string                            // public key for notifications; empty when they are off
	Push      func(h string, s Sub, msg []byte) // must not block
	Alert     func(title, body string)          // a report is waiting and no staff are here; must not block
	CheckSub  func(Sub) bool
	told      map[string]*bucket
	game      *game
	Listen    func(frames [][]byte, done func(string)) // turns speech into text; must not block. nil: no captions
	HasModel  func(hash string) bool                   // whether the keeper of model files has this one. nil: no own models
	ModelMax  int                                      // the biggest model taken, in bytes
	uploads   map[string]upload
	wanted    map[string]string // person: the model they last asked to wear
	listening int
	Meet      func(url string) bool // ask a town whether it wants to be listed
	Log       []Act
	comps     map[[2]int]*computer
	overs     map[int]map[int]over
	payTok    int
	spots     map[string]lastSpot
	devices   map[string]string // any extra key -> that person's real key
	salt      []byte
	failMu    sync.Mutex
	failed    [][2][]string
	byLot     map[int]*Home
	Panics    int
}

type lastSpot struct {
	x, y, z float64
	at      time.Time
}

type heard struct {
	x, z  float64
	place int
	t     int64
	line  string
}

func New(store Store, now func() time.Time) (*Town, error) {
	t := &Town{Now: now, Logf: log.Printf, store: store,
		People: map[string]*Person{}, Homes: map[int]*Home{}, Clubs: map[int]*Club{},
		clients: map[uint16]*Client{}, byH: map[string]*Client{},
		calls: make(chan func(), 1024), done: make(chan struct{}),
		dirty: map[string]bool{}, gone: map[string]bool{}, byLot: map[int]*Home{}, devices: map[string]string{}, spots: map[string]lastSpot{}, told: map[string]*bucket{}, comps: map[[2]int]*computer{}, overs: map[int]map[int]over{}, salt: []byte("duskgreen-ip")}
	files, err := store.Load()
	if err != nil {
		return nil, err
	}
	for name, b := range files {
		var err error
		switch {
		case name == "town.json":
			err = json.Unmarshal(b, &t.St)
		case name == "log.json":
			err = json.Unmarshal(b, &t.Log)
		case strings.HasPrefix(name, "people/"):
			p := &Person{}
			if err = json.Unmarshal(b, p); err == nil && len(p.Key) >= 16 {
				t.People[p.Key[:16]] = p
				for _, d := range p.Devices {
					t.devices[d] = p.Key
				}
			}
		case strings.HasPrefix(name, "clubs/"):
			cl := &Club{}
			if err = json.Unmarshal(b, cl); err == nil && cl.ID > 0 && len(cl.Members) > 0 {
				for _, m := range []*map[string]bool{&cl.Asks, &cl.Invites} {
					if *m == nil {
						*m = map[string]bool{}
					}
				}
				if cl.Since == nil {
					cl.Since = map[string]int64{}
				}
				t.Clubs[cl.ID] = cl
			}
		case strings.HasPrefix(name, "homes/"):
			h := &Home{}
			if err = json.Unmarshal(b, h); err == nil && h.ID > 0 {
				t.Homes[h.ID] = h
			}
		}
		if err != nil {
			// The store already tried its backup copy. Refuse to run: starting
			// anyway would overwrite whatever could still be rescued.
			return nil, fmt.Errorf("%s is damaged: %w", name, err)
		}
	}
	s := &t.St
	if s.Name == "" {
		s.Name = "Duskgreen"
	}
	if s.NextHome <= CommonsID {
		s.NextHome = CommonsID + 1
	}
	for id := range t.Homes {
		if id >= s.NextHome {
			s.NextHome = id + 1
		}
	}
	if len(s.Wall) != WallW*WallH {
		s.Wall = mural()
	}
	if len(s.WallBy) != WallW*WallH {
		s.WallBy = make([]uint16, WallW*WallH)
	}
	if s.Music.BPM == 0 {
		s.Music = firstTune()
	}
	if s.Bans == nil {
		s.Bans = map[string]Ban{}
	}
	if s.IPBans == nil {
		s.IPBans = map[string]int64{}
	}
	if s.Makings == nil {
		s.Makings = map[int]*Making{}
	}
	if s.Known == nil {
		s.Known = map[string]*Listing{}
	}
	if s.Hidden == nil {
		s.Hidden = map[string]bool{}
	}
	if s.Used == nil {
		s.Used = map[string]int64{}
	}
	if t.Homes[CommonsID] == nil {
		t.Homes[CommonsID] = commons()
		t.touchHome(t.Homes[CommonsID])
	}
	// Two homes can never share a lot, whatever the files say.
	used := map[int]bool{}
	for _, id := range t.homeIDs() {
		h := t.Homes[id]
		if id == CommonsID || h.Lot < 0 {
			continue
		}
		if h.Lot >= len(lots) || used[h.Lot] {
			h.Lot = -1
			t.touchHome(h)
			continue
		}
		used[h.Lot] = true
		t.setLot(h, h.Lot)
	}
	t.ball = [6]float64{pitchX, 0.3, pitchZ}
	t.newDay()
	b := make([]byte, 5)
	rand.Read(b)
	t.HostCode = hex.EncodeToString(b)
	return t, nil
}

func firstTune() Music {
	m := Music{BPM: 92, On: true}
	for i := 0; i < 16; i += 4 {
		m.G[0][i] |= 1
		m.G[0][i+2] |= 4
	}
	m.G[0][4] |= 2
	m.G[0][12] |= 2
	for i, n := range []int{0, -1, -1, 0, -1, -1, 2, -1, 3, -1, -1, 3, -1, 2, -1, -1} {
		if n >= 0 {
			m.G[1][i] |= 1 << n
		}
	}
	for i, n := range []int{4, -1, 5, -1, 7, -1, 5, -1, -1, 4, -1, 2, -1, -1, 3, -1} {
		if n >= 0 {
			m.G[3][i] |= 1 << n
		}
	}
	return m
}

func (t *Town) homeIDs() []int {
	ids := make([]int, 0, len(t.Homes))
	for id := range t.Homes {
		ids = append(ids, id)
	}
	sort.Ints(ids)
	return ids
}

// Do runs f on the town's own goroutine. Everything that touches state goes
// through here, which is why there are no locks and no races.
func (t *Town) Do(f func()) {
	select {
	case t.calls <- f:
	case <-t.done:
	}
}

// Wait is Do, then waits for it to finish.
func (t *Town) Wait(f func()) {
	ch := make(chan struct{})
	t.Do(func() { defer close(ch); f() })
	select {
	case <-ch:
	case <-t.done:
	}
}

func (t *Town) Run(ctx context.Context) {
	tk := time.NewTicker(Tick)
	defer tk.Stop()
	for {
		select {
		case f := <-t.calls:
			t.safely(f)
		case <-tk.C:
			t.safely(t.Step)
		case <-ctx.Done():
			for _, c := range t.all() {
				c.peer.Kick("The town is restarting. You will be reconnected.")
				t.leave(c)
			}
			t.saving.Wait()
			t.Flush(true)
			close(t.done)
			return
		}
	}
}

// safely keeps one bad message from taking the whole town down.
func (t *Town) safely(f func()) {
	defer func() {
		if r := recover(); r != nil {
			t.Logf("recovered: %v", r)
			t.Panics++
		}
	}()
	f()
}

func (t *Town) all() []*Client {
	out := make([]*Client, 0, len(t.clients))
	for _, c := range t.clients {
		out = append(out, c)
	}
	return out
}

// ---- saving ----

func (t *Town) touch(p *Person)   { t.dirty["people/"+p.Key[:16]+".json"] = true }
func (t *Town) touchHome(h *Home) { t.dirty[fmt.Sprintf("homes/%d.json", h.ID)] = true }
func (t *Town) touchTown()        { t.dirty["town.json"] = true }

// Flush writes whatever changed. Encoding happens here; the disk work happens
// off to the side so a slow disk never freezes the world.
func (t *Town) Flush(wait bool) error {
	if !wait && t.busy.Load() {
		return nil // one save at a time, so an older copy can never land on a newer one
	}
	if wait {
		t.saving.Wait()
	}
	t.failMu.Lock()
	for _, f := range t.failed { // whatever did not make it to disk last time
		for _, n := range f[0] {
			if !t.gone[n] {
				t.dirty[n] = true
			}
		}
		for _, n := range f[1] {
			if !t.dirty[n] {
				t.gone[n] = true
			}
		}
	}
	t.failed = nil
	t.failMu.Unlock()
	if len(t.dirty) == 0 && len(t.gone) == 0 {
		return nil
	}
	put := map[string][]byte{}
	for name := range t.dirty {
		var v any
		switch {
		case name == "town.json":
			v = &t.St
		case name == "log.json":
			v = t.Log
		case strings.HasPrefix(name, "people/"):
			p := t.People[strings.TrimSuffix(name[7:], ".json")]
			if p == nil {
				continue
			}
			v = p
		case strings.HasPrefix(name, "clubs/"):
			var id int
			fmt.Sscanf(name, "clubs/%d.json", &id)
			if t.Clubs[id] == nil {
				continue
			}
			v = t.Clubs[id]
		default:
			var id int
			fmt.Sscanf(name, "homes/%d.json", &id)
			h := t.Homes[id]
			if h == nil {
				continue
			}
			v = h
		}
		b, err := json.Marshal(v)
		if err != nil {
			t.Logf("cannot encode %s: %v", name, err)
			continue
		}
		put[name] = b
	}
	var del []string
	for n := range t.gone {
		del = append(del, n)
	}
	t.dirty, t.gone = map[string]bool{}, map[string]bool{}
	t.saving.Add(1)
	work := func() error {
		defer t.saving.Done()
		t.saveMu.Lock()
		defer t.saveMu.Unlock()
		err := t.store.Save(put, del)
		if err != nil {
			t.Logf("save failed, will retry: %v", err)
			var names []string
			for n := range put {
				names = append(names, n)
			}
			t.failMu.Lock()
			t.failed = append(t.failed, [2][]string{names, del})
			t.failMu.Unlock()
		}
		return err
	}
	if wait {
		// Never call Do from here: this may be the town's goroutine shutting down.
		defer t.saving.Done()
		t.saveMu.Lock()
		defer t.saveMu.Unlock()
		err := t.store.Save(put, del)
		if err != nil {
			t.Logf("save failed: %v", err)
		}
		return err
	}
	t.busy.Store(true)
	go func() {
		defer t.busy.Store(false)
		work()
	}()
	return nil
}

// ---- sending ----

func enc(v any) []byte { b, _ := json.Marshal(v); return b }

type obj = map[string]any

func (t *Town) send(c *Client, v any) { t.raw(c, enc(v), false) }

func (t *Town) raw(c *Client, b []byte, bin bool) {
	if !c.dead && !c.peer.Send(b, bin) {
		c.dead = true
		c.peer.Kick("Your connection could not keep up.")
	}
}

func (t *Town) toast(c *Client, format string, a ...any) {
	v := obj{"t": "toast", "m": fmt.Sprintf(format, a...)}
	if len(a) > 0 {
		v["f"], v["a"] = format, a
	}
	t.send(c, v)
}

func (t *Town) cast(v any) {
	b := enc(v)
	for _, c := range t.clients {
		t.raw(c, b, false)
	}
}

// ok reports whether two people can perceive each other. A block works both ways.
func ok(a, b *Client) bool { return !a.P.Blocks[b.H] && !b.P.Blocks[a.H] }

func (t *Town) castAs(from *Client, v any) {
	b := enc(v)
	for _, c := range t.clients {
		if ok(from, c) {
			t.raw(c, b, false)
		}
	}
}

func (t *Town) toHome(h *Home, v any) {
	b := enc(v)
	for _, c := range t.clients {
		if c.loaded[h.ID] {
			t.raw(c, b, false)
		}
	}
}

// ---- views ----

func (t *Town) face(c *Client) obj {
	return obj{"id": c.ID, "h": c.H, "n": c.P.Name, "l": c.P.Look, "r": c.P.Role, "home": c.P.Home, "mdl": t.modelOf(c.P), "w": c.P.wearing(), "pet": c.P.Pet, "petn": c.P.PetName,
		"x": round2(c.x), "y": round2(c.y), "z": round2(c.z)}
}

func round2(f float64) float64 { return math.Round(f*100) / 100 }

func (t *Town) head(h *Home) obj {
	s, okk := homeSpot(h)
	if !okk {
		return nil
	}
	name := ""
	in := t.byH[h.Owner] != nil
	if p := t.People[h.Owner]; p != nil {
		name = p.Name
	}
	if cl := t.clubOf(h); cl != nil {
		name, in = cl.Name, false
		for m := range cl.Members {
			in = in || t.byH[m] != nil
		}
	}
	return obj{"id": h.ID, "o": h.Owner, "on": name, "n": h.Name, "a": h.Access, "x": round2(s.X), "z": round2(s.Z), "r": math.Round(s.R*1e5) / 1e5,
		"c": len(h.Pieces), "in": in, "club": h.Club, "pub": h.Public, "seen": h.Seen}
}

func (t *Town) full(h *Home) obj {
	scr, progs := []obj{}, map[int]string{}
	for r, p := range h.Progs {
		progs[r] = p.Name
		if c := t.comps[compKey(h, r)]; c != nil {
			v := t.screenView(c)
			delete(v, "t")
			scr = append(scr, v)
		}
	}
	builders := []obj{}
	for b := range h.Builders {
		if p := t.People[b]; p != nil {
			builders = append(builders, obj{"h": b, "n": p.Name})
		}
	}
	return obj{"t": "home", "id": h.ID, "p": h.Pieces, "book": h.Book, "b": builders, "plants": h.Plants, "music": h.Music, "lab": h.Labels, "ov": t.overs[h.ID], "scr": scr, "prog": progs}
}

func (t *Town) eventsView(c *Client) []obj {
	out := []obj{}
	for _, e := range t.St.Events {
		if c.P.Blocks[e.By] || !t.mayKnow(c, e) {
			continue
		}
		out = append(out, obj{"id": e.ID, "by": e.By, "n": e.Name, "title": e.Title, "when": e.When, "home": e.Home, "club": e.Club, "going": len(e.Going), "me": e.Going[c.H]})
	}
	return out
}

// mayKnow: a club's plans are its own business.
func (t *Town) mayKnow(c *Client, e *Gathering) bool {
	return e.Club == 0 || (t.Clubs[e.Club] != nil && t.Clubs[e.Club].Members[c.H] > 0)
}

func (t *Town) boardView(c *Client) obj {
	b := t.St.Board
	mine, answered := b.Answers[c.H]
	v := obj{"t": "board", "q": b.Q, "n": len(b.Answers), "mine": mine.M}
	if answered {
		var as []Answer
		for h, a := range b.Answers {
			if !c.P.Blocks[h] {
				as = append(as, a)
			}
		}
		sort.Slice(as, func(i, j int) bool { return as[i].N+as[i].M < as[j].N+as[j].M })
		v["answers"] = as
	}
	if n := len(t.St.Past); n > 0 {
		var as []Answer
		for h, a := range t.St.Past[n-1].Answers {
			if !c.P.Blocks[h] {
				as = append(as, a)
			}
		}
		v["yq"], v["ya"] = t.St.Past[n-1].Q, as
	}
	return v
}

func (t *Town) runsView() obj {
	r := make([]obj, 0, len(t.St.Runs))
	for _, x := range t.St.Runs {
		r = append(r, obj{"h": x.F, "n": x.N, "ms": x.Ms})
	}
	return obj{"t": "runs", "today": r, "best": t.St.Best}
}

func (t *Town) friendsView(c *Client) obj {
	list := func(m map[string]bool) []obj {
		out := []obj{}
		for h := range m {
			if p := t.People[h]; p != nil {
				o := obj{"h": h, "n": p.Name, "on": false, "seen": p.Seen, "home": p.Home}
				if f := t.byH[h]; f != nil && ok(c, f) {
					o["on"], o["id"] = true, f.ID
				}
				out = append(out, o)
			}
		}
		sort.Slice(out, func(i, j int) bool { return out[i]["n"].(string) < out[j]["n"].(string) })
		return out
	}
	blocked := []obj{}
	for h := range c.P.Blocks {
		n := h
		if p := t.People[h]; p != nil {
			n = p.Name
		}
		blocked = append(blocked, obj{"h": h, "n": n})
	}
	return obj{"t": "friends", "f": list(c.P.Friends), "asks": list(c.P.Asks), "blocked": blocked}
}

func (t *Town) echoesView(c *Client) []Echo {
	out := []Echo{}
	for _, e := range t.St.Echoes {
		p := t.People[e.F]
		if e.F == c.H || c.P.Blocks[e.F] || (p != nil && p.Blocks[c.H]) {
			continue
		}
		out = append(out, e)
	}
	return out
}

func pack4(px []byte) []byte {
	out := make([]byte, (len(px)+1)/2)
	for i, v := range px {
		out[i/2] |= (v & 15) << (4 * (i & 1))
	}
	return out
}

// ---- joining and leaving ----

type JoinReq struct {
	Key    string // hex public key, already proven
	Name   string
	Look   Look
	Invite string
	Keep   bool      // arriving on a new device: keep the name and look on file
	At     int       // home to arrive at
	Spot   []float64 // x, y, z of a shared photo; inside the home, if At is set
	IP     string
	Host   string  // the address they reached us by
	Pass   *Signed // from their home town, if they came through a gate
}

func Handle(key string) string {
	if len(key) < 16 {
		return ""
	}
	return key[:16]
}

func (t *Town) ipHash(ip string) string {
	h := sha256.Sum256(append(append([]byte{}, t.salt...), ip...))
	return hex.EncodeToString(h[:8])
}

// Join admits someone, or returns why not.
func (t *Town) Join(peer Peer, r JoinReq) (*Client, string) {
	now := t.Now()
	device := r.Key
	if root := t.devices[r.Key]; root != "" {
		r.Key = root
	}
	pass := t.readPass(r.Pass, r.Host)
	apart := false
	if pass != nil && pass.Key != r.Key {
		if t.devices[device] != "" || t.People[Handle(device)] != nil {
			pass, apart = nil, true // already someone else here; never merge two people by accident
		} else {
			r.Key = pass.Key
		}
	}
	h := Handle(r.Key)
	if h == "" {
		return nil, "That key is not valid."
	}
	if _, bad := t.St.Bans[h]; bad {
		return nil, "The host of this town has banned this identity."
	}
	p := t.People[h]
	isNew := p == nil
	if isNew && r.IP != "" && t.St.IPBans[t.ipHash(r.IP)] > now.Unix() {
		return nil, "New visitors from this connection are paused for now."
	}
	if t.St.Invite != "" && isNew && r.Invite != t.St.Invite {
		return nil, "invite"
	}
	name := clean(r.Name, 24)
	if name == "" {
		if isNew {
			return nil, "Please choose a name first."
		}
		name = p.Name
	}
	if !isNew && p.Key != r.Key {
		return nil, "That key does not match."
	}
	if isNew {
		p = &Person{Key: r.Key, Created: now.Unix(), Coins: startCandles}
		t.People[h] = p
	}
	for i := range r.Look {
		r.Look[i] %= 32
	}
	if isNew || !r.Keep {
		p.Name, p.Look = name, r.Look
	}
	if pass != nil {
		if device != p.Key && t.devices[device] == "" {
			t.devices[device] = p.Key
			p.Devices = append(p.Devices, device)
		}
		t.unpack(p, pass)
	}
	if old := t.byH[h]; old != nil { // same person, second tab: the new one wins
		old.dead = true
		old.peer.Kick("You came in from another window.")
		t.leave(old)
	}
	if len(t.clients) >= 60000 {
		return nil, "The town is full."
	}
	for t.nextID++; t.nextID == 0 || t.clients[t.nextID] != nil; t.nextID++ {
	}
	c := &Client{ID: t.nextID, H: h, P: p, peer: peer, ip: r.IP, joined: now, last: now, allow: 6,
		near: map[uint16]bool{}, loaded: map[int]bool{}, speakers: map[uint16]time.Time{}, moved: true, runNext: -1}
	c.x, c.y, c.z = t.spawn()
	if s, was := t.spots[h]; was && r.At == 0 && now.Sub(s.at) < 3*time.Minute { // a dropped connection should not move you
		c.x, c.y, c.z = s.x, s.y, s.z
		if hm := t.homeAt(c.x, c.z, 0); hm != nil && !t.mayEnter(c, hm) {
			c.x, c.y, c.z = t.spawn()
		}
	}
	delete(t.spots, h)
	if hm := t.Homes[r.At]; hm != nil && t.mayEnter(c, hm) {
		t.toDoor(c, hm)
	}
	t.toSpot(c, r)
	if hm := t.Homes[p.Home]; hm != nil {
		hm.Seen = now.Unix()
		if hm.Lot < 0 { // welcome back: unpack
			t.place(hm)
		}
		t.touchHome(hm)
	}
	t.clubsArrive(h)
	t.clients[c.ID], t.byH[h] = c, c
	t.countVisit(p, isNew)

	homes := []obj{}
	for _, id := range t.homeIDs() {
		if v := t.head(t.Homes[id]); v != nil {
			homes = append(homes, v)
		}
	}
	people := []obj{}
	for _, o := range t.clients {
		if ok(c, o) {
			people = append(people, t.face(o))
		}
	}
	news, mail := p.News, p.Mail
	w := obj{"t": "welcome", "id": c.ID, "h": h, "new": isNew, "now": now.UnixMilli(), "town": obj{"name": t.St.Name, "note": t.St.Note, "rules": t.St.Rules, "closed": t.St.Invite != "", "south": t.St.South},
		"homes": homes, "people": people, "wall": pack4(t.St.Wall), "music": t.St.Music, "events": t.eventsView(c), "news": news, "mail": mail,
		"lanterns": Lanterns, "score": t.St.Score, "ball": t.ball[:3], "echoes": t.echoesView(c), "away": now.Unix() - p.Seen, "blooms": p.Blooms,
		"noecho": p.NoEcho, "role": p.Role, "home": p.Home, "thirsty": t.thirsty(c), "vapid": t.VAPID, "quiet": p.Quiet, "subs": len(p.Subs), "coins": p.Coins, "gates": t.St.Gates, "from": p.From, "apart": apart, "kinds": KindCount, "capts": t.Listen != nil, "fish": p.Fish, "catch": t.St.Catch, "shop": shop, "has": t.shopView(c)["has"], "guided": p.Guided, "wear": p.wearing(), "pet": p.Pet, "petn": p.PetName, "mdl": t.modelOf(p), "models": t.modelLimit()}
	if isNew {
		w["away"] = 0
	}
	if p.Role != "" {
		w["reports"], w["bans"], w["invite"], w["list"], w["noscripts"] = t.St.Reports, t.St.Bans, t.St.Invite, t.listState(), t.St.NoScripts
		w["nomodels"], w["hasmodels"] = t.St.NoModels, t.ModelMax > 0 && t.HasModel != nil
	}
	t.send(c, w)
	t.send(c, t.boardView(c))
	t.send(c, t.runsView())
	t.send(c, t.friendsView(c))
	t.send(c, t.projView(c))
	cv := t.clubsView(c)
	cv["since"] = p.Seen
	t.send(c, cv)
	t.gameBack(c)
	if now.Unix()-p.Seen > 1800 { // really arriving, not a flicker of the network
		for f := range p.Friends {
			t.tell(f, 1, words_("%s is here", p.Name), words_("Your friend just came into %s.", t.St.Name), 0)
		}
	}
	p.News, p.Mail, p.Seen = nil, nil, now.Unix()
	t.touch(p)
	f := t.face(c)
	f["t"] = "join"
	b := enc(f)
	for _, o := range t.clients {
		if o != c && ok(c, o) {
			t.raw(o, b, false)
		}
	}
	t.homeLight(p.Home)
	t.friendsChanged(p)
	return c, ""
}

// Peek is what someone at the gate can see before coming in: the drawing
// wall, unless this is a closed town.
func (t *Town) Peek() string {
	if t.St.Invite != "" {
		return ""
	}
	return base64.StdEncoding.EncodeToString(pack4(t.St.Wall))
}

func (t *Town) spawn() (float64, float64, float64) {
	var b [2]byte
	rand.Read(b[:])
	return float64(b[0])/255*10 - 5, 0, 9 + float64(b[1])/255*4
}

// toSpot puts someone who followed a photo's link where it was taken.
func (t *Town) toSpot(c *Client, r JoinReq) {
	if len(r.Spot) != 3 {
		return
	}
	x, y, z := r.Spot[0], r.Spot[1], r.Spot[2]
	if hm := t.Homes[r.At]; r.At != 0 {
		s, okk := spot{}, false
		if hm != nil {
			s, okk = homeSpot(hm)
		}
		if !okk || !t.mayEnter(c, hm) || !(math.Abs(x) <= PlotHalf && math.Abs(z) <= PlotHalf) {
			return
		}
		x, z = s.world(x, z)
	}
	if !(math.Hypot(x, z) < 480) || !(y >= 0 && y <= 30) {
		return // also catches anything that is not a number
	}
	if hm := t.homeAt(x, z, 0); hm != nil && !t.mayEnter(c, hm) {
		t.toDoor(c, hm)
		return
	}
	c.x, c.y, c.z, c.allow = x, y, z, 6
}

func (t *Town) toDoor(c *Client, h *Home) {
	s, okk := homeSpot(h)
	if !okk {
		return
	}
	c.x, c.z = s.world(0.5, PlotHalf+1.5)
	c.y, c.allow = 0, 6
	c.moved = true
}

func (t *Town) homeLight(id int) {
	if h := t.Homes[id]; h != nil {
		if v := t.head(h); v != nil {
			t.cast(obj{"t": "hd", "h": v})
		}
	}
}

func (t *Town) friendsChanged(p *Person) {
	for h := range p.Friends {
		if f := t.byH[h]; f != nil {
			t.send(f, t.friendsView(f))
		}
	}
}

// Leave removes a client. Safe to call twice.
func (t *Town) Leave(c *Client) { t.leave(c) }

func (t *Town) leave(c *Client) {
	if t.clients[c.ID] != c {
		return
	}
	delete(t.clients, c.ID)
	if t.byH[c.H] == c {
		delete(t.byH, c.H)
	}
	c.dead = true
	t.today().Sec += int(t.Now().Sub(c.joined).Seconds())
	t.spots[c.H] = lastSpot{c.x, c.y, c.z, t.Now()}
	now := t.Now().Unix()
	c.P.Seen = now
	if t.People[c.H] == c.P {
		t.touch(c.P)
	}
	if h := t.Homes[c.P.Home]; h != nil {
		h.Seen = now
		t.touchHome(h)
	}
	t.clubsArrive(c.H)
	if !c.P.NoEcho && t.People[c.H] == c.P {
		t.keepEcho(c, now)
	}
	t.castAs(c, obj{"t": "leave", "id": c.ID})
	t.homeLight(c.P.Home)
	t.friendsChanged(c.P)
}

func (t *Town) keepEcho(c *Client, now int64) {
	d := 0.0
	for i := 2; i+1 < len(c.trail); i += 2 {
		d += math.Hypot(float64(c.trail[i]-c.trail[i-2]), float64(c.trail[i+1]-c.trail[i-1])) / Scale
	}
	if d < 15 {
		return
	}
	es := t.St.Echoes[:0:0]
	for _, e := range t.St.Echoes {
		if e.F != c.H {
			es = append(es, e)
		}
	}
	es = append(es, Echo{c.H, c.P.Name, c.P.Look, now, c.trail})
	if len(es) > 24 {
		es = es[len(es)-24:]
	}
	t.St.Echoes = es
	t.touchTown()
}

// ---- the clock ----

func (t *Town) Step() {
	now := t.Now()
	t.tickN++
	t.stepBall(Tick.Seconds())
	t.stepComputers()
	t.stepGame()
	t.stepFishing()
	t.stepCaptions()
	t.sendPositions()
	if t.tickN%5 == 0 {
		for _, c := range t.clients {
			t.trailStep(c, now)
		}
	}
	if t.tickN%2 == 0 {
		for _, c := range t.clients {
			if c.runNext >= 0 && len(c.runPath) < 5*180*2 {
				c.runPath = append(c.runPath, int16(c.x*Scale), int16(c.z*Scale))
			}
		}
	}
	for _, c := range t.all() {
		if c.dead {
			t.leave(c)
		}
	}
	if t.tickN%50 == 0 {
		t.Flush(false)
	}
	if t.tickN%100 == 0 {
		t.ring(now)
		if t.St.Board.Day != now.Format("2006-01-02") {
			t.newDay()
			for _, c := range t.clients {
				t.send(c, t.boardView(c))
				t.send(c, t.runsView())
			}
		}
	}
	if t.tickN%36000 == 600 {
		t.sweep(now)
	}
}

func (t *Town) trailStep(c *Client, now time.Time) {
	if c.P.NoEcho || t.place_(c) != 0 {
		return
	}
	x, z := int16(c.x*Scale), int16(c.z*Scale)
	if n := len(c.trail); n >= 2 && c.trail[n-2] == x && c.trail[n-1] == z {
		return
	}
	c.trail = append(c.trail, x, z)
	if len(c.trail) > 240 {
		c.trail = append([]int16{}, c.trail[len(c.trail)-240:]...)
	}
}

func (t *Town) newDay() {
	now := t.Now()
	day := now.Format("2006-01-02")
	s := &t.St
	if s.Board.Day != day {
		if s.Board.Day != "" && len(s.Board.Answers) > 0 {
			s.Past = append(s.Past, s.Board)
			if len(s.Past) > 14 {
				s.Past = s.Past[len(s.Past)-14:]
			}
		}
		s.Board = Board{Day: day, Q: questions[int(now.Unix()/86400)%len(questions)], Answers: map[string]Answer{}}
	}
	if s.RunDay != day {
		s.RunDay, s.Runs = day, nil
	}
	if s.Board.Answers == nil {
		s.Board.Answers = map[string]Answer{}
	}
	t.touchTown()
}

func (t *Town) ring(now time.Time) {
	keep := t.St.Events[:0:0]
	changed := false
	for _, e := range t.St.Events {
		if !e.Soon && !e.Rang && e.When <= now.Unix()+900 {
			e.Soon, changed = true, true
			for h := range e.Going {
				t.tell(h, 2, words_("%s starts soon", e.Title), words_("It begins in about fifteen minutes."), e.Home)
			}
		}
		if !e.Rang && e.When <= now.Unix() {
			e.Rang, changed = true, true
			for _, c := range t.clients {
				if !t.mayKnow(c, e) {
					continue
				}
				t.send(c, obj{"t": "bell", "title": e.Title, "home": e.Home, "n": e.Name})
				if e.Going[c.H] && len(e.Going) > 1 {
					t.earn(c, "event", 8, "for turning up")
				}
			}
		}
		if e.When < now.Unix()-3*3600 {
			changed = true
			continue
		}
		keep = append(keep, e)
	}
	if changed {
		t.St.Events = keep
		t.touchTown()
		t.eventsChanged()
	}
}

func (t *Town) eventsChanged() {
	for _, c := range t.clients {
		t.send(c, obj{"t": "events", "e": t.eventsView(c)})
	}
}

// sweep packs away homes nobody has come back to, so streets stay lived-in,
// and forgets passers-by who left nothing. A packed home is kept whole.
func (t *Town) sweep(now time.Time) {
	for _, id := range t.homeIDs() {
		h := t.Homes[id]
		if id != CommonsID && !h.Public && h.Lot >= 0 && t.byH[h.Owner] == nil && now.Unix()-h.Seen > int64(SleepAfter.Seconds()) {
			t.setLot(h, -1)
			t.touchHome(h)
			t.cast(obj{"t": "gone", "id": id})
		}
	}
	for k, p := range t.People {
		if !p.Trace && p.Home == 0 && p.Role == "" && len(p.Friends) == 0 && len(p.Blocks) == 0 && t.byH[k] == nil && now.Unix()-p.Seen > int64(ForgetAfter.Seconds()) {
			t.forget(k)
		}
	}
	for h, b := range t.told {
		if now.Sub(b.last) > 24*time.Hour {
			delete(t.told, h)
		}
	}
	for h, s := range t.spots {
		if now.Sub(s.at) > 3*time.Minute {
			delete(t.spots, h)
		}
	}
	for n, exp := range t.St.Used {
		if exp < now.Unix() {
			delete(t.St.Used, n)
		}
	}
	for ip, until := range t.St.IPBans {
		if until < now.Unix() {
			delete(t.St.IPBans, ip)
		}
	}
}

func (t *Town) forget(h string) {
	if p := t.People[h]; p != nil {
		for _, d := range p.Devices {
			delete(t.devices, d)
		}
	}
	delete(t.People, h)
	n := "people/" + h + ".json"
	delete(t.dirty, n)
	t.gone[n] = true
}

func (t *Town) place(h *Home) bool {
	for i := range lots {
		if t.byLot[i] == nil {
			t.setLot(h, i)
			return true
		}
	}
	return false
}

func (t *Town) setLot(h *Home, lot int) {
	if t.byLot[h.Lot] == h {
		delete(t.byLot, h.Lot)
	}
	h.Lot = lot
	if lot >= 0 {
		t.byLot[lot] = h
	}
}

// ---- where people are ----

func (t *Town) homeAt(x, z, pad float64) *Home {
	for _, i := range lotGrid[cellOf(x, z)] {
		h, s := t.byLot[i], lots[i]
		if h == nil {
			continue
		}
		lx, lz := s.local(x, z)
		if math.Abs(lx) <= PlotHalf-pad && math.Abs(lz) <= PlotHalf-pad {
			return h
		}
	}
	return nil
}

func (t *Town) place_(c *Client) int {
	if h := t.homeAt(c.x, c.z, 0); h != nil {
		return h.ID
	}
	return 0
}

func (t *Town) mayBuild(c *Client, h *Home) bool {
	if cl := t.clubOf(h); cl != nil {
		return cl.Members[c.H] > 0
	}
	if h.Public {
		return c.P.Role != ""
	}
	return h.ID != CommonsID && (h.Owner == c.H || h.Builders[c.H])
}

func (t *Town) mayEnter(c *Client, h *Home) bool {
	if h.ID == CommonsID || t.mayBuild(c, h) || c.P.Role != "" {
		return true
	}
	if h.Club != 0 {
		return h.Access == 0
	}
	o := t.People[h.Owner]
	if o == nil {
		return true
	}
	if o.Blocks[c.H] || c.P.Blocks[h.Owner] {
		return false
	}
	return h.Access == 0 || (h.Access == 1 && o.Friends[c.H])
}

func (t *Town) sendPositions() {
	now := t.Now()
	full := t.tickN%10 == 0
	type cand struct {
		c *Client
		d float64
	}
	var cs []cand
	for _, c := range t.clients {
		cs = cs[:0]
		for _, o := range t.clients {
			if o == c {
				continue
			}
			dx, dz := o.x-c.x, o.z-c.z
			d := dx*dx + dz*dz
			if d < SeeRange*SeeRange && ok(c, o) && !t.unseen(c, o) {
				cs = append(cs, cand{o, d})
			}
		}
		if len(cs) > MaxVisible {
			sort.Slice(cs, func(i, j int) bool { return cs[i].d < cs[j].d })
			cs = cs[:MaxVisible]
		}
		buf := make([]byte, 2, 2+10*len(cs))
		buf[0] = 1
		if full {
			buf[1] = 1
			c.near = make(map[uint16]bool, len(cs))
		}
		for _, k := range cs {
			if !full && !k.c.moved && c.near[k.c.ID] {
				continue
			}
			c.near[k.c.ID] = true
			buf = binary.LittleEndian.AppendUint16(buf, k.c.ID)
			buf = binary.LittleEndian.AppendUint16(buf, uint16(int16(k.c.x*Scale)))
			buf = binary.LittleEndian.AppendUint16(buf, uint16(int16(k.c.y*Scale)))
			buf = binary.LittleEndian.AppendUint16(buf, uint16(int16(k.c.z*Scale)))
			buf = append(buf, k.c.yaw, k.c.an)
		}
		if len(buf) > 2 || full {
			t.raw(c, buf, true)
		}
	}
	for _, c := range t.clients {
		c.moved = false
	}
	_ = now
}

func (t *Town) put(c *Client) {
	t.send(c, obj{"t": "put", "x": round2(c.x), "y": round2(c.y), "z": round2(c.z)})
}

// Move handles one binary movement message.
func (t *Town) move(c *Client, b []byte) {
	if len(b) != 9 {
		return
	}
	if t.held(c) {
		c.last = t.Now()
		return
	}
	now := t.Now()
	x := float64(int16(binary.LittleEndian.Uint16(b[1:]))) / Scale
	y := float64(int16(binary.LittleEndian.Uint16(b[3:]))) / Scale
	z := float64(int16(binary.LittleEndian.Uint16(b[5:]))) / Scale
	c.allow = math.Min(8, c.allow+9.5*now.Sub(c.last).Seconds())
	c.last = now
	d := math.Hypot(x-c.x, z-c.z)
	if d > c.allow+0.5 || y < -1 || y > 40 {
		t.put(c)
		return
	}
	if d > 0 {
		if h := t.homeAt(x, z, 0.1); h != nil && !t.mayEnter(c, h) {
			t.put(c)
			return
		}
	}
	c.allow = math.Max(0, c.allow-d)
	vx, vz := (x-c.x)*10, (z-c.z)*10
	if x != c.x || y != c.y || z != c.z || b[7] != c.yaw || b[8] != c.an {
		c.moved = true
	}
	c.x, c.y, c.z, c.yaw, c.an = x, y, z, b[7], b[8]&31
	// dribbling
	bx, bz := t.ball[0]-x, t.ball[2]-z
	if bd := math.Hypot(bx, bz); bd < 0.85 && t.ball[1] < y+1.5 && d > 0.02 && bd > 0.001 {
		sp := math.Min(9, math.Hypot(vx, vz)) + 1.5
		t.ball[3], t.ball[5] = bx/bd*sp, bz/bd*sp
		t.ball[4] = math.Max(t.ball[4], 1)
		t.ballLive = true
	}
	t.runStep(c, now)
}

func (t *Town) stepBall(dt float64) {
	if !t.ballLive {
		return
	}
	b := &t.ball
	const r = 0.3
	for i := 0; i < 4; i++ {
		h := dt / 4
		b[4] -= 12 * h
		for a := 0; a < 3; a++ {
			b[a] += b[a+3] * h
		}
		if b[1] < r {
			b[1] = r
			if b[4] < 0 {
				b[4] *= -0.55
			}
			if math.Abs(b[4]) < 0.6 {
				b[4] = 0
			}
			f := math.Exp(-0.9 * h)
			b[3] *= f
			b[5] *= f
		}
		lx, lz := b[0]-pitchX, b[2]-pitchZ
		if math.Abs(lx) > pitchHW-r {
			b[0] = pitchX + math.Copysign(pitchHW-r, lx)
			b[3] *= -0.7
		}
		if math.Abs(lz) > pitchHL-r {
			if math.Abs(lx) < goalHalf && b[1] < 2.4 {
				side := 0
				if lz > 0 {
					side = 1
				}
				t.St.Score[1-side]++
				t.touchTown()
				t.ball = [6]float64{pitchX, 3, pitchZ}
				t.cast(obj{"t": "goal", "s": t.St.Score, "side": side})
				break
			}
			b[2] = pitchZ + math.Copysign(pitchHL-r, lz)
			b[5] *= -0.7
		}
	}
	if math.Abs(b[3])+math.Abs(b[4])+math.Abs(b[5]) < 0.15 && b[1] <= r+0.01 {
		b[3], b[4], b[5] = 0, 0, 0
		t.ballLive = false
	}
	out := []byte{3}
	for a := 0; a < 3; a++ {
		out = binary.LittleEndian.AppendUint16(out, uint16(int16(b[a]*Scale)))
	}
	for _, c := range t.clients {
		if math.Hypot(c.x-pitchX, c.z-pitchZ) < SeeRange {
			t.raw(c, out, true)
		}
	}
}

func (t *Town) runStep(c *Client, now time.Time) {
	if c.runNext < 0 {
		return
	}
	if now.Sub(c.runAt) > 3*time.Minute {
		c.runNext = -1
		t.send(c, obj{"t": "run", "a": "over"})
		return
	}
	l := Lanterns[c.runNext%len(Lanterns)]
	if math.Hypot(c.x-l[0], c.z-l[1]) > 3.5 {
		return
	}
	if c.runNext < len(Lanterns) {
		c.runNext++
		t.send(c, obj{"t": "run", "a": "next", "i": c.runNext % len(Lanterns), "n": c.runNext})
		return
	}
	ms := int(now.Sub(c.runAt).Milliseconds())
	rec := RunRec{F: c.H, N: c.P.Name, Ms: ms, L: c.P.Look}
	c.runNext = -1
	s := &t.St
	best := s.Best == nil || ms < s.Best.Ms
	if best {
		full := rec
		full.P = c.runPath
		s.Best = &full
	}
	found := false
	for i := range s.Runs {
		if s.Runs[i].F == c.H {
			found = true
			if ms < s.Runs[i].Ms {
				s.Runs[i] = rec
			}
		}
	}
	if !found {
		s.Runs = append(s.Runs, rec)
	}
	sort.SliceStable(s.Runs, func(i, j int) bool { return s.Runs[i].Ms < s.Runs[j].Ms })
	if len(s.Runs) > 20 {
		s.Runs = s.Runs[:20]
	}
	c.P.Trace = true
	t.earn(c, "run", 4, "for today's lantern run")
	t.touchTown()
	t.send(c, obj{"t": "run", "a": "done", "ms": ms, "best": best})
	t.cast(t.runsView())
}

func clean(s string, max int) string {
	s = strings.Map(func(r rune) rune {
		if r < 32 || r == 127 || (r >= 0x200b && r <= 0x200f) || (r >= 0x202a && r <= 0x202e) || (r >= 0x2066 && r <= 0x2069) || r == 0xfeff || r == 0xfffd {
			return ' '
		}
		return r
	}, s)
	s = strings.Join(strings.Fields(s), " ")
	if rs := []rune(s); len(rs) > max {
		s = strings.TrimSpace(string(rs[:max]))
	}
	return s
}
