package town

import (
	"crypto/ed25519"
	"encoding/binary"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"math/rand"
	"os"
	"strings"
	"testing"
	"time"
)

type mem struct {
	f    map[string][]byte
	fail bool
}

func (m *mem) Load() (map[string][]byte, error) { return m.f, nil }
func (m *mem) Save(put map[string][]byte, del []string) error {
	if m.fail {
		return errors.New("disk full")
	}
	for k, v := range put {
		m.f[k] = v
	}
	for _, k := range del {
		delete(m.f, k)
	}
	return nil
}

type fake struct {
	got    []map[string]any
	bin    [][]byte
	kicked string
	quiet  bool
}

func (f *fake) Send(b []byte, bin bool) bool {
	if bin {
		f.bin = append(f.bin, b)
		return true
	}
	if f.quiet {
		if !json.Valid(b) {
			panic("server sent bad JSON")
		}
		return true
	}
	var m map[string]any
	if json.Unmarshal(b, &m) != nil {
		panic("server sent bad JSON")
	}
	f.got = append(f.got, m)
	return true
}
func (f *fake) Kick(w string) { f.kicked = w }
func (f *fake) last(t string) map[string]any {
	for i := len(f.got) - 1; i >= 0; i-- {
		if f.got[i]["t"] == t {
			return f.got[i]
		}
	}
	return nil
}
func (f *fake) saw(sub string) bool {
	for _, m := range f.got {
		b, _ := json.Marshal(m)
		if strings.Contains(string(b), sub) {
			return true
		}
	}
	return false
}

type world struct {
	*Town
	st  *mem
	now time.Time
	t   *testing.T
}

func setup(t *testing.T) *world {
	w := &world{st: &mem{f: map[string][]byte{}}, now: time.Date(2027, 3, 4, 12, 0, 0, 0, time.UTC), t: t}
	w.open()
	return w
}
func (w *world) open() {
	tn, err := New(w.st, func() time.Time { return w.now })
	if err != nil {
		w.t.Fatal(err)
	}
	tn.Logf = func(string, ...any) {}
	w.Town = tn
}

type actor struct {
	c    *Client
	f    *fake
	priv ed25519.PrivateKey
	key  string
	w    *world
}

func key(name string) (string, ed25519.PrivateKey) {
	seed := make([]byte, 32)
	copy(seed, name)
	p := ed25519.NewKeyFromSeed(seed)
	return hex.EncodeToString(p.Public().(ed25519.PublicKey)), p
}
func (w *world) join(name string) *actor {
	k, p := key(name)
	f := &fake{}
	c, why := w.Join(f, JoinReq{Key: k, Name: name, IP: name, Host: "here"})
	if c == nil {
		w.t.Fatal(name, why)
	}
	return &actor{c, f, p, k, w}
}
func (a *actor) say(m string, args ...any) {
	a.w.now = a.w.now.Add(1500 * time.Millisecond)
	a.w.Handle(a.c, []byte(fmt.Sprintf(m, args...)), false)
}
func (a *actor) walk(x, z float64) {
	b := make([]byte, 9)
	b[0] = 1
	binary.LittleEndian.PutUint16(b[1:], uint16(int16(x*Scale)))
	binary.LittleEndian.PutUint16(b[5:], uint16(int16(z*Scale)))
	a.w.Handle(a.c, b, true)
}
func befriend(a, b *actor) {
	a.say(`{"t":"friend","a":"ask","h":"%s"}`, b.c.H)
	b.say(`{"t":"friend","a":"ask","h":"%s"}`, a.c.H)
}

func TestBlockIsMutualAndTotal(t *testing.T) {
	w := setup(t)
	a, b := w.join("ann"), w.join("bob")
	a.say(`{"t":"block","h":"%s","on":true}`, b.c.H)
	a.f.got, b.f.got, b.f.bin = nil, nil, nil
	a.say(`{"t":"say","k":"near","m":"secret-a"}`)
	a.say(`{"t":"say","k":"town","m":"secret-a"}`)
	a.say(`{"t":"emote","v":1}`)
	b.say(`{"t":"say","k":"town","m":"secret-b"}`)
	b.say(`{"t":"friend","a":"ask","h":"%s"}`, a.c.H)
	a.c.hears, b.c.hears = true, true
	w.Handle(b.c, append([]byte{2}, make([]byte, 100)...), true)
	for i := 0; i < 12; i++ {
		w.Step()
	}
	if b.f.saw("secret-a") || a.f.saw("secret-b") || b.f.saw(`"emote"`) || a.f.last("news") != nil {
		t.Fatal("blocked people can still reach each other")
	}
	for _, m := range append(a.f.bin, b.f.bin...) {
		if len(m) > 2 && m[0] != 3 {
			t.Fatal("blocked people can still see or hear each other")
		}
	}
	b.w.Leave(b.c)
	b = w.join("bob")
	if len(b.f.last("welcome")["people"].([]any)) != 1 {
		t.Fatal("blocker listed on return")
	}
	a.say(`{"t":"block","h":"%s","on":false}`, b.c.H)
	if a.f.last("join") == nil {
		t.Fatal("unblock should bring them back")
	}
}

func TestPrivateHomeKeepsPeopleOut(t *testing.T) {
	w := setup(t)
	a, b := w.join("ann"), w.join("bob")
	a.say(`{"t":"claim","v":0}`)
	h := w.Homes[a.c.P.Home]
	s, _ := homeSpot(h)
	b.say(`{"t":"go","k":"home","id":%d}`, h.ID)
	ix, iz := s.world(0.5, 8.5)
	w.now = w.now.Add(time.Second)
	b.walk(ix, iz)
	if w.place_(b.c) != h.ID {
		t.Fatal("an open home should let visitors in")
	}
	a.say(`{"t":"home","a":"access","v":1}`)
	if w.place_(b.c) == h.ID {
		t.Fatal("closing the home should walk strangers out")
	}
	w.now = w.now.Add(time.Second)
	b.walk(ix, iz)
	if w.place_(b.c) == h.ID {
		t.Fatal("a stranger walked into a friends-only home")
	}
	b.f.got = nil
	b.say(`{"t":"go","k":"home","id":%d}`, h.ID)
	b.say(`{"t":"book","id":%d,"m":"hi","v":-1}`, h.ID)
	b.say(`{"t":"piece","id":%d,"a":"add","p":[0,1,0,0,0,0,0]}`, h.ID)
	b.say(`{"t":"piece","id":%d,"a":"del","p":[1,1,0,0,0,0,0]}`, h.ID)
	if len(h.Book) != 0 || len(h.Pieces) != len(starter(0)) {
		t.Fatal("a stranger changed a private home")
	}
	befriend(a, b)
	w.now = w.now.Add(time.Second)
	b.say(`{"t":"go","k":"home","id":%d}`, h.ID)
	w.now = w.now.Add(time.Second)
	b.walk(ix, iz)
	if w.place_(b.c) != h.ID {
		t.Fatal("friends should get in")
	}
}

func TestIndoorTalkStaysIndoors(t *testing.T) {
	w := setup(t)
	a, b := w.join("ann"), w.join("bob")
	a.say(`{"t":"claim","v":0}`)
	h := w.Homes[a.c.P.Home]
	s, _ := homeSpot(h)
	a.c.x, a.c.z = s.world(0, 5)
	b.c.x, b.c.z = s.world(0, 12)
	b.f.got = nil
	a.say(`{"t":"say","k":"near","m":"indoors"}`)
	if b.f.saw("indoors") {
		t.Fatal("heard from the street")
	}
}

func TestSpeedAndTeleportCheating(t *testing.T) {
	w := setup(t)
	a := w.join("ann")
	x := a.c.x
	a.walk(x+60, a.c.z)
	if a.c.x != x || a.f.last("put") == nil {
		t.Fatal("teleport accepted")
	}
	w.now = w.now.Add(20 * time.Second)
	for i := 0; i < 50; i++ {
		w.now = w.now.Add(100 * time.Millisecond)
		a.walk(a.c.x+3, a.c.z)
	}
	if a.c.x-x > 9.5*5+10 {
		t.Fatalf("ran %f m in five seconds", a.c.x-x)
	}
}

func TestEverythingSurvivesARestart(t *testing.T) {
	w := setup(t)
	a, b := w.join("ann"), w.join("bob")
	befriend(a, b)
	a.say(`{"t":"claim","v":1}`)
	a.say(`{"t":"piece","id":%d,"a":"add","p":[0,12,3,0,15,1,8]}`, a.c.P.Home)
	b.say(`{"t":"book","id":%d,"m":"lovely","v":-1}`, a.c.P.Home)
	b.say(`{"t":"draw","c":4,"r":1,"pts":[5,5,40,5]}`)
	b.say(`{"t":"answer","m":"juggling"}`)
	b.say(`{"t":"event","a":"add","m":"Tea","w":%d}`, w.now.Unix()+3600)
	b.say(`{"t":"music","a":"note","c":2,"r":3,"v":4,"on":true}`)
	w.Leave(a.c)
	b.say(`{"t":"say","k":"dm","h":"%s","m":"see you"}`, a.c.H)
	w.Leave(b.c)
	w.Flush(true)
	n := len(w.Homes[a.c.P.Home].Pieces)
	w.open()
	a = w.join("ann")
	wel := a.f.last("welcome")
	if len(w.Homes[a.c.P.Home].Pieces) != n || len(w.Homes[a.c.P.Home].Book) != 1 || w.St.Wall[5*WallW+20] != 4 ||
		len(w.St.Board.Answers) != 1 || len(w.St.Events) != 1 || w.St.Music.G[2][3]&16 == 0 || len(wel["mail"].([]any)) != 1 || !a.c.P.Friends[b.c.H] {
		t.Fatal("something was lost")
	}
}

func TestFailedSaveIsRetried(t *testing.T) {
	w := setup(t)
	a := w.join("ann")
	a.say(`{"t":"claim","v":1}`)
	w.st.fail = true
	w.Flush(false)
	w.saving.Wait()
	w.st.fail = false
	w.Flush(true)
	if w.st.f[fmt.Sprintf("homes/%d.json", a.c.P.Home)] == nil {
		t.Fatal("home was lost when the disk was briefly full")
	}
}

func TestQuietHomesArePackedAndComeBackWhole(t *testing.T) {
	w := setup(t)
	a := w.join("ann")
	a.say(`{"t":"claim","v":1}`)
	id := a.c.P.Home
	n := len(w.Homes[id].Pieces)
	w.Leave(a.c)
	w.now = w.now.Add(SleepAfter + time.Hour)
	w.sweep(w.now)
	if w.Homes[id].Lot != -1 {
		t.Fatal("still on the street")
	}
	b := w.join("bob")
	b.say(`{"t":"claim","v":1}`)
	a = w.join("ann")
	if h := w.Homes[id]; h.Lot < 0 || len(h.Pieces) != n || h.Lot == w.Homes[b.c.P.Home].Lot {
		t.Fatal("did not come back whole")
	}
}

func TestPlantsGrowAndHelpCounts(t *testing.T) {
	w := setup(t)
	a, b := w.join("ann"), w.join("bob")
	r := w.Homes[CommonsID].Pieces[0][0]
	a.say(`{"t":"plant","id":1,"a":"sow","r":%d,"v":2}`, r)
	b.say(`{"t":"plant","id":1,"a":"water","r":%d}`, r)
	p := w.Homes[CommonsID].Plants[r]
	if p.N != 0 {
		t.Fatal("watered too soon")
	}
	w.now = w.now.Add(7 * time.Hour)
	coins := b.c.P.Coins
	b.say(`{"t":"plant","id":1,"a":"water","r":%d}`, r)
	if p.N != 1 || b.c.P.Coins != coins+3 || !a.f.saw("watered your plant") {
		t.Fatal("watering")
	}
	b.say(`{"t":"plant","id":1,"a":"pick","r":%d}`, r)
	w.now = w.now.Add(10*time.Hour + 5*time.Minute)
	b.say(`{"t":"plant","id":1,"a":"pick","r":%d}`, r)
	if b.c.P.Blooms[2] != 0 {
		t.Fatal("picked someone else's flower")
	}
	a.say(`{"t":"plant","id":1,"a":"pick","r":%d}`, r)
	if a.c.P.Blooms[2] != 1 {
		t.Fatal("should be in bloom by now")
	}
}

func (a *actor) make(name string, price int) int {
	doc, _ := json.Marshal(map[string]any{"duskgreen": "making", "n": name, "mk": a.key, "mn": a.c.P.Name, "p": [][]int{{12, 0, 0, 0, 0, 4}, {13, 0, 4, 0, 1, 5}}})
	sig := hex.EncodeToString(ed25519.Sign(a.priv, doc))
	m, _ := json.Marshal(map[string]any{"t": "make", "doc": string(doc), "sig": sig, "v": price})
	a.say("%s", string(m))
	for id, mk := range a.w.St.Makings {
		if mk.Name == name {
			return id
		}
	}
	return 0
}

func total(w *world) int {
	n := 0
	for _, p := range w.People {
		n += p.Coins
	}
	return n
}

func TestTradeMovesCandlesAndNeverMakesThem(t *testing.T) {
	w := setup(t)
	a, b := w.join("ann"), w.join("bob")
	id := a.make("Lamp stack", 15)
	if id == 0 {
		t.Fatal("not made")
	}
	before := total(w)
	b.say(`{"t":"trade","a":"buy","id":%d}`, id)
	b.say(`{"t":"trade","a":"buy","id":%d}`, id)
	if b.c.P.Coins != 5 || a.c.P.Coins != 35 || total(w) != before {
		t.Fatal("bad sums", a.c.P.Coins, b.c.P.Coins)
	}
	c := w.join("cyd")
	c.c.P.Coins = 3
	c.say(`{"t":"trade","a":"buy","id":%d}`, id)
	c.say(`{"t":"trade","a":"price","id":%d,"v":0}`, id)
	if c.c.P.owns(id) || w.St.Makings[id].Price != 15 {
		t.Fatal("got it without paying")
	}
	befriend(b, c)
	b.say(`{"t":"trade","a":"give","h":"%s","v":-50}`, c.c.H)
	b.say(`{"t":"trade","a":"give","h":"%s","v":500}`, c.c.H)
	if c.c.P.Coins != 3 {
		t.Fatal("impossible gift")
	}
	b.say(`{"t":"claim","v":0}`)
	n := len(w.Homes[b.c.P.Home].Pieces)
	b.say(`{"t":"stamp","id":%d,"v":%d,"p":[0,0,2,0,14,1,0]}`, b.c.P.Home, id)
	c.say(`{"t":"stamp","id":%d,"v":%d,"p":[0,0,2,0,14,1,0]}`, b.c.P.Home, id)
	if len(w.Homes[b.c.P.Home].Pieces) != n+2 {
		t.Fatal("stamp")
	}
	// maker leaves for good; the buyer keeps what they paid for
	a.say(`{"t":"forget","m":"forget me"}`)
	if !b.c.P.owns(id) || w.St.Makings[id] == nil {
		t.Fatal("buyer lost their object")
	}
}

func TestForgedMakingIsRefused(t *testing.T) {
	w := setup(t)
	a, b := w.join("ann"), w.join("bob")
	id := a.make("Real", 1)
	mk := w.St.Makings[id]
	for _, s := range []Signed{{strings.Replace(mk.Doc, "Real", "Fake", 1), mk.Sig}, {mk.Doc, mk.Sig}} {
		m, _ := json.Marshal(map[string]any{"t": "make", "doc": s.Doc, "sig": s.Sig, "v": 5})
		b.say("%s", string(m))
	}
	if len(w.St.Makings) != 1 || b.c.P.owns(id) || mk.By != a.c.H {
		t.Fatal("someone took credit for another person's work")
	}
}

func TestDailyEarningsAreCapped(t *testing.T) {
	w := setup(t)
	a := w.join("ann")
	for i := 0; i < 100; i++ {
		w.earn(a.c, fmt.Sprint(i), 5, "")
	}
	if a.c.P.Coins != startCandles+dailyCandles {
		t.Fatal(a.c.P.Coins)
	}
}

func (a *actor) pass(host, nonce string, exp int64, extra map[string]any) *Signed {
	m := map[string]any{"duskgreen": "pass", "key": a.key, "for": host, "exp": exp, "nonce": nonce, "home": "https://home.example/"}
	for k, v := range extra {
		m[k] = v
	}
	d, _ := json.Marshal(m)
	return &Signed{string(d), hex.EncodeToString(ed25519.Sign(a.priv, d))}
}

func TestOneIdentityAcrossTowns(t *testing.T) {
	home, away := setup(t), setup(t)
	a := home.join("ann")
	id := a.make("Souvenir", 0)
	mk := home.St.Makings[id]
	bobKey, _ := key("bob")
	exp := home.now.Unix() + 600
	good := a.pass("here", "nonce-nonce-nonce-1", exp, map[string]any{"pocket": []Signed{{mk.Doc, mk.Sig}}, "blocks": []string{Handle(bobKey)}})
	device, _ := key("ann-device")
	in := func(k string, p *Signed) (*Client, *fake) {
		f := &fake{}
		c, _ := away.Join(f, JoinReq{Key: k, Name: "Ann", Host: "here", Pass: p})
		return c, f
	}
	c, _ := in(device, good)
	if c.H != a.c.H || len(c.P.Own) != 1 || !c.P.Blocks[Handle(bobKey)] {
		t.Fatal("did not arrive as herself")
	}
	// later visits need no pass
	if c, _ = in(device, nil); c.H != a.c.H {
		t.Fatal("forgot who she is")
	}
	// a stolen, spent pass is worthless; so is one for another town, an old one, or an edited one
	thief, _ := key("thief")
	for i, p := range []*Signed{good, a.pass("elsewhere", "nonce-nonce-nonce-2", exp, nil), a.pass("here", "nonce-nonce-nonce-3", exp-2000, nil),
		a.pass("here", "nonce-nonce-nonce-4", exp+99999, nil), {strings.Replace(a.pass("here", "nonce-nonce-nonce-5", exp, nil).Doc, "home.example", "evil.example", 1), good.Sig}} {
		if c, _ := in(thief, p); c.H == a.c.H {
			t.Fatal("impersonated with bad pass", i)
		}
	}
	// it all survives a restart
	away.Flush(true)
	away.open()
	if c, _ = in(device, nil); c.H != a.c.H {
		t.Fatal("lost the link on restart")
	}
}

func TestFriendsFindEachOtherInANewTown(t *testing.T) {
	home, away := setup(t), setup(t)
	a, b := home.join("ann"), home.join("bob")
	exp := home.now.Unix() + 600
	fa, fb := &fake{}, &fake{}
	da, _ := key("da")
	db, _ := key("db")
	ca, _ := away.Join(fa, JoinReq{Key: da, Name: "Ann", Host: "here", Pass: a.pass("here", "nonce-nonce-nonce-a", exp, map[string]any{"friends": []string{b.c.H}})})
	if len(ca.P.Friends) != 0 {
		t.Fatal("one side is not enough")
	}
	cb, _ := away.Join(fb, JoinReq{Key: db, Name: "Bob", Host: "here", Pass: b.pass("here", "nonce-nonce-nonce-b", exp, map[string]any{"friends": []string{a.c.H}})})
	if !ca.P.Friends[cb.H] || !cb.P.Friends[ca.H] {
		t.Fatal("friends did not carry over")
	}
}

func TestHostTools(t *testing.T) {
	w := setup(t)
	a, b := w.join("ann"), w.join("bob")
	b.say(`{"t":"host","a":"ban","h":"%s"}`, a.c.H)
	b.say(`{"t":"host","a":"claim","m":"guess"}`)
	if b.c.P.Role != "" || len(w.St.Bans) != 0 {
		t.Fatal("anyone can be host")
	}
	a.say(`{"t":"host","a":"claim","m":"%s"}`, w.HostCode)
	b.say(`{"t":"draw","c":4,"r":2,"pts":[60,60,90,60]}`)
	b.say(`{"t":"say","k":"near","m":"rude thing"}`)
	b.say(`{"t":"claim","v":0}`)
	id := b.c.P.Home
	a.say(`{"t":"report","h":"%s","m":"rude"}`, b.c.H)
	if len(w.St.Reports) != 1 {
		t.Fatal("no report")
	}
	a.say(`{"t":"host","a":"ban","h":"%s"}`, b.c.H)
	if b.f.kicked == "" || w.Homes[id].Lot != -1 {
		t.Fatal("not banned")
	}
	for i, x := range w.St.Wall {
		if x == 4 && w.St.WallBy[i] != 0 {
			t.Fatal("their drawing is still up")
		}
	}
	k, _ := key("bob")
	if c, _ := w.Join(&fake{}, JoinReq{Key: k, Name: "bob", IP: "bob"}); c != nil {
		t.Fatal("came back")
	}
	k2, _ := key("bob2")
	if c, _ := w.Join(&fake{}, JoinReq{Key: k2, Name: "bob2", IP: "bob"}); c != nil {
		t.Fatal("came back with a new key from the same address")
	}
	a.say(`{"t":"host","a":"invite","m":"letmein"}`)
	k3, _ := key("cyd")
	if _, why := w.Join(&fake{}, JoinReq{Key: k3, Name: "cyd", IP: "c"}); why != "invite" {
		t.Fatal(why)
	}
	if c, _ := w.Join(&fake{}, JoinReq{Key: k3, Name: "cyd", IP: "c", Invite: "letmein"}); c == nil {
		t.Fatal("invite refused")
	}
}

func TestForgetMeLeavesNothing(t *testing.T) {
	w := setup(t)
	a, b := w.join("ann"), w.join("quillon")
	befriend(a, b)
	a.say(`{"t":"claim","v":0}`)
	b.say(`{"t":"claim","v":0}`)
	b.make("Thing", 2)
	b.say(`{"t":"book","id":%d,"m":"from quillon","v":-1}`, a.c.P.Home)
	a.say(`{"t":"home","a":"builder","h":"%s","on":true}`, b.c.H)
	b.say(`{"t":"piece","id":%d,"a":"add","p":[0,12,3,0,18,1,8]}`, a.c.P.Home)
	b.say(`{"t":"answer","m":"x"}`)
	b.say(`{"t":"event","a":"add","m":"Tea","w":%d}`, w.now.Unix()+3600)
	r := w.Homes[CommonsID].Pieces[0][0]
	b.say(`{"t":"plant","id":1,"a":"sow","r":%d,"v":2}`, r)
	w.Flush(true)
	b.say(`{"t":"forget","m":"forget me"}`)
	w.Flush(true)
	for n, d := range w.st.f {
		if s := strings.ToLower(string(d)); strings.Contains(s, "quillon") || strings.Contains(s, b.c.H) {
			t.Fatalf("still in %s: %s", n, d[:min(len(d), 300)])
		}
	}
}

func TestLanternRun(t *testing.T) {
	w := setup(t)
	a := w.join("ann")
	a.say(`{"t":"go","k":"run"}`)
	a.say(`{"t":"run"}`)
	for i := 1; i <= 8; i++ {
		l := Lanterns[i%8]
		for k := 0; k < 200 && (abs(a.c.x-l[0]) > .6 || abs(a.c.z-l[1]) > .6); k++ {
			w.now = w.now.Add(100 * time.Millisecond)
			dx, dz := l[0]-a.c.x, l[1]-a.c.z
			d := max(.001, sqrt(dx*dx+dz*dz))
			s := min(.7, d)
			a.walk(a.c.x+dx/d*s, a.c.z+dz/d*s)
			w.Step()
		}
	}
	if len(w.St.Runs) != 1 || w.St.Best == nil || len(w.St.Best.P) < 100 {
		t.Fatal("run not recorded", len(w.St.Runs))
	}
}
func abs(a float64) float64 { return max(a, -a) }
func sqrt(a float64) float64 {
	x := a
	for i := 0; i < 40; i++ {
		x = (x + a/x) / 2
	}
	return x
}

func TestDamagedFileStopsTheServer(t *testing.T) {
	w := setup(t)
	w.st.f["town.json"] = []byte(`{"name":5`)
	if _, err := New(w.st, time.Now); err == nil {
		t.Fatal("started over damaged data")
	}
}

func TestLotsNeverOverlap(t *testing.T) {
	for i, a := range lots {
		if a.X*Scale > 32000 || a.X*Scale < -32000 || a.Z*Scale > 32000 || a.Z*Scale < -32000 {
			t.Fatal("lot outside what the network can say", a)
		}
		for _, b := range lots[:i] {
			for _, c := range [][2]float64{{-10, -10}, {10, -10}, {-10, 10}, {10, 10}, {0, 0}, {0, 10}, {10, 0}, {-10, 0}, {0, -10}} {
				x, z := a.world(c[0], c[1])
				if lx, lz := b.local(x, z); abs(lx) < 10 && abs(lz) < 10 {
					t.Fatal("lots overlap")
				}
			}
		}
	}
}

func TestPieceCountMatchesTheClient(t *testing.T) {
	b, err := os.ReadFile("../web/src/pieces.js")
	if err != nil {
		t.Skip()
	}
	s := string(b)
	s = s[strings.Index(s, "export const KINDS"):]
	s = s[:strings.Index(s, "export const PLANTER")]
	if n := strings.Count(s, "{ n: '"); n != KindCount {
		t.Fatalf("client has %d kinds, server %d", n, KindCount)
	}
}

// Thousands of random and half-valid messages from a hostile crowd: nothing may
// panic, sums must stay sane, and the result must still save and load.
func TestHostileCrowd(t *testing.T) {
	w := setup(t)
	r := rand.New(rand.NewSource(1))
	var as []*actor
	for i := 0; i < 12; i++ {
		as = append(as, w.join(fmt.Sprintf("p%d", i)))
		as[i].f.quiet = true
	}
	as[0].say(`{"t":"host","a":"claim","m":"%s"}`, w.HostCode)
	var types []string
	for k := range handlers {
		if k != "forget" {
			types = append(types, k)
		}
	}
	acts := []string{"", "add", "set", "del", "name", "access", "builder", "unbook", "sow", "water", "pick", "note", "bpm", "on", "clear", "going", "stop", "ask", "no", "drop", "mute", "kick", "ban", "unban", "clean", "wipe", "done", "role", "gate", "ungate", "invite", "list", "price", "buy", "let", "give"}
	ks := []string{"", "near", "town", "dm", "home", "friend", "wall", "music", "ball", "run", "market", "gates"}
	num := func() int {
		return []int{0, 1, 2, 3, -1, 7, 31, 100, -99999, 1 << 40, r.Intn(60), r.Intn(20)}[r.Intn(12)]
	}
	for i := 0; i < 60000; i++ {
		k := r.Intn(len(as))
		a := as[k]
		if a.f.kicked != "" {
			w.St.Bans, w.St.IPBans, w.St.Invite = map[string]Ban{}, map[string]int64{}, ""
			as[k] = w.join(fmt.Sprintf("p%d", k))
			as[k].f.quiet = true
			continue
		}
		w.now = w.now.Add(time.Duration(r.Intn(400)) * time.Millisecond)
		if r.Intn(5) == 0 {
			b := make([]byte, r.Intn(14))
			r.Read(b)
			if len(b) > 0 {
				b[0] = byte(1 + r.Intn(2))
			}
			w.Handle(a.c, b, true)
		} else {
			m, _ := json.Marshal(map[string]any{"t": types[r.Intn(len(types))], "a": acts[r.Intn(len(acts))], "k": ks[r.Intn(len(ks))], "m": strings.Repeat("ab ", r.Intn(200)), "n": "x\u202ey",
				"h": as[r.Intn(len(as))].c.H, "id": num(), "v": num(), "w": w.now.Unix() + int64(num()), "on": r.Intn(2) == 0, "c": num(), "r": num(),
				"p": []int{num(), num(), num(), num(), num(), num(), num()}, "pts": []int{num(), num(), num(), num()}, "ps": [][]int{{0, num(), num(), num(), num(), num(), num()}}})
			if r.Intn(20) == 0 {
				m = m[:r.Intn(len(m))]
			}
			w.Handle(a.c, m, false)
		}
		if i%10 == 0 {
			w.safely(w.Step)
			for _, x := range as {
				x.f.got, x.f.bin = nil, nil
			}
		}
	}
	w.sweep(w.now)
	if w.Panics > 0 {
		t.Fatal("something panicked")
	}
	for _, p := range w.People {
		if p.Coins < 0 {
			t.Fatal("negative purse")
		}
	}
	for _, h := range w.Homes {
		if len(h.Pieces) > MaxPieces {
			t.Fatal("overfull home")
		}
		for _, p := range h.Pieces {
			if !validPiece(&p) {
				t.Fatal("invalid piece kept", p)
			}
		}
	}
	w.Flush(true)
	w.open()
}

func TestNotifications(t *testing.T) {
	w := setup(t)
	sent := []string{}
	w.CheckSub = func(s Sub) bool { return strings.HasPrefix(s.E, "https://good/") }
	w.Push = func(h string, s Sub, m []byte) { sent = append(sent, s.E+" "+string(m)) }
	a, b := w.join("ann"), w.join("bob")
	befriend(a, b)
	a.say(`{"t":"push","a":"on","doc":"https://evil/1","k":"x","sig":"y"}`)
	a.say(`{"t":"push","a":"on","doc":"https://good/1","k":"x","sig":"y"}`)
	if len(a.c.P.Subs) != 1 {
		t.Fatal("subs")
	}
	b.say(`{"t":"event","a":"add","m":"Tea","w":%d}`, w.now.Unix()+4000)
	a.say(`{"t":"event","a":"going","id":%d,"on":true}`, w.St.Events[0].ID)
	b.say(`{"t":"say","k":"dm","h":"%s","m":"private words"}`, a.c.H)
	if len(sent) != 0 {
		t.Fatal("told someone who is here")
	}
	w.Leave(a.c)
	b.say(`{"t":"say","k":"dm","h":"%s","m":"private words"}`, a.c.H)
	if len(sent) != 1 || strings.Contains(sent[0], "private words") {
		t.Fatal(sent)
	}
	w.Leave(b.c)
	b = w.join("bob") // straight back in: not news
	if len(sent) != 1 {
		t.Fatal("flapping")
	}
	w.Leave(b.c)
	w.now = w.now.Add(55 * time.Minute)
	b = w.join("bob")
	w.ring(w.now)
	w.ring(w.now)
	if len(sent) != 3 || !strings.Contains(sent[1], "bob is here") || !strings.Contains(sent[2], "Tea starts soon") {
		t.Fatal(sent)
	}
	for i := 0; i < 30; i++ {
		b.say(`{"t":"say","k":"dm","h":"%s","m":"x"}`, a.c.H)
	}
	if len(sent) > 6 {
		t.Fatal("flooded", len(sent))
	}
	n := len(sent)
	w.now = w.now.Add(24 * time.Hour)
	w.People[a.c.H].Quiet = 4
	b.say(`{"t":"say","k":"dm","h":"%s","m":"x"}`, a.c.H)
	if len(sent) != n {
		t.Fatal("ignored their choice")
	}
	c := w.join("cyd") // same browser, new person
	c.say(`{"t":"push","a":"on","doc":"https://good/1","k":"x","sig":"y"}`)
	if len(w.People[a.c.H].Subs) != 0 || len(c.c.P.Subs) != 1 {
		t.Fatal("two people on one browser")
	}
}
