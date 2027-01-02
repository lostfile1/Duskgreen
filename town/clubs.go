package town

import (
	"fmt"
	"math"
	"sort"
	"strings"
)

// A club is a small group with a house everyone in it can build on, a chat
// that waits for whoever was away, and plans only its members see.

const (
	maxClubs   = 200
	maxMine    = 8 // clubs one person can be in
	maxFounded = 2
	maxMembers = 150
	maxClubLog = 100
	roleMember = 1
	roleKeeper = 2 // may let people in and look after the house
	roleHead   = 3
)

type Club struct {
	ID      int              `json:"id"`
	Name    string           `json:"name"`
	About   string           `json:"about,omitempty"`
	Free    bool             `json:"free,omitempty"` // anyone can walk in; otherwise they ask
	Members map[string]int   `json:"members"`
	Since   map[string]int64 `json:"since"`
	Asks    map[string]bool  `json:"asks,omitempty"`
	Invites map[string]bool  `json:"invites,omitempty"`
	House   int              `json:"house,omitempty"`
	Chat    []Msg            `json:"chat,omitempty"`
	Made    int64            `json:"made"`
}

func (t *Town) touchClub(cl *Club) { t.dirty[fmt.Sprintf("clubs/%d.json", cl.ID)] = true }

// clubOf is the club a house belongs to, or nil for somebody's home.
func (t *Town) clubOf(h *Home) *Club {
	if h == nil || h.Club == 0 {
		return nil
	}
	return t.Clubs[h.Club]
}

// holder is who answers for a home: its owner, or the head of its club.
func (t *Town) holder(h *Home) string {
	if cl := t.clubOf(h); cl != nil {
		return cl.head()
	}
	if h.Public {
		return ""
	}
	return h.Owner
}

func (cl *Club) head() string {
	for h, r := range cl.Members {
		if r == roleHead {
			return h
		}
	}
	return ""
}

// runs says who may change a home's settings: its owner, or a club's keepers.
func (t *Town) runs(c *Client, h *Home) bool {
	if cl := t.clubOf(h); cl != nil {
		return cl.Members[c.H] >= roleKeeper
	}
	if h.Public {
		return c.P.Role != ""
	}
	return h.Owner == c.H
}

// ownHome is the home a settings message is about.
func (t *Town) ownHome(c *Client, id int) *Home {
	if h := t.Homes[id]; h != nil && (h.Club != 0 || h.Public) {
		if t.runs(c, h) {
			return h
		}
		return nil
	}
	return t.Homes[c.P.Home]
}

func (t *Town) clubIDs() []int {
	ids := make([]int, 0, len(t.Clubs))
	for id := range t.Clubs {
		ids = append(ids, id)
	}
	sort.Ints(ids)
	return ids
}

func (t *Town) nameOf(h string) string {
	if p := t.People[h]; p != nil {
		return p.Name
	}
	return "?"
}

func (t *Town) clubsView(c *Client) obj {
	list, mine := []obj{}, []obj{}
	for _, id := range t.clubIDs() {
		cl := t.Clubs[id]
		on := 0
		for h := range cl.Members {
			if o := t.byH[h]; o != nil && ok(c, o) {
				on++
			}
		}
		r := cl.Members[c.H]
		v := obj{"id": id, "n": cl.Name, "about": cl.About, "c": len(cl.Members), "on": on, "free": cl.Free, "house": cl.House, "me": r, "asked": cl.Asks[c.H], "inv": cl.Invites[c.H]}
		list = append(list, v)
		if r == 0 {
			continue
		}
		ms, asks, chat := []obj{}, []obj{}, []Msg{}
		for h, r := range cl.Members {
			ms = append(ms, obj{"h": h, "n": t.nameOf(h), "r": r, "on": t.byH[h] != nil && ok(c, t.byH[h])})
		}
		sort.Slice(ms, func(i, j int) bool {
			if a, b := ms[i]["r"].(int), ms[j]["r"].(int); a != b {
				return a > b
			}
			return ms[i]["n"].(string)+ms[i]["h"].(string) < ms[j]["n"].(string)+ms[j]["h"].(string)
		})
		if r >= roleKeeper {
			for h := range cl.Asks {
				if !c.P.Blocks[h] {
					asks = append(asks, obj{"h": h, "n": t.nameOf(h)})
				}
			}
		}
		for _, m := range cl.Chat {
			if m.T >= cl.Since[c.H] && !c.P.Blocks[m.F] && !(t.People[m.F] != nil && t.People[m.F].Blocks[c.H]) {
				chat = append(chat, m)
			}
		}
		mine = append(mine, obj{"id": id, "members": ms, "asks": asks, "chat": chat})
	}
	sort.SliceStable(list, func(i, j int) bool { return list[i]["c"].(int) > list[j]["c"].(int) })
	return obj{"t": "clubs", "l": list, "mine": mine}
}

// clubChanged tells everyone in a club how it stands now.
func (t *Town) clubChanged(cl *Club) {
	t.touchClub(cl)
	for h := range cl.Members {
		if o := t.byH[h]; o != nil {
			t.send(o, t.clubsView(o))
		}
	}
}

func (t *Town) countClubs(h string) (in, founded int) {
	for _, cl := range t.Clubs {
		if r := cl.Members[h]; r > 0 {
			in++
			if r == roleHead {
				founded++
			}
		}
	}
	return
}

func (t *Town) admit(cl *Club, h string) bool {
	p := t.People[h]
	if n, _ := t.countClubs(h); p == nil || n >= maxMine || len(cl.Members) >= maxMembers {
		return false
	}
	delete(cl.Asks, h)
	delete(cl.Invites, h)
	cl.Members[h], cl.Since[h] = roleMember, t.Now().Unix()
	p.Trace = true
	t.touch(p)
	return true
}

func (t *Town) club(c *Client, m *in) {
	now := t.Now().Unix()
	if m.A == "list" {
		t.send(c, t.clubsView(c))
		return
	}
	if m.A == "found" {
		n := clean(m.N, 32)
		in, founded := t.countClubs(c.H)
		switch {
		case n == "":
			return
		case c.P.Muted > now:
			t.toast(c, "You are muted for now. Others cannot hear you.")
			return
		case founded >= maxFounded || in >= maxMine || len(t.Clubs) >= maxClubs:
			t.toast(c, "You can start %d clubs and be in %d.", maxFounded, maxMine)
			return
		}
		for _, cl := range t.Clubs {
			if strings.EqualFold(cl.Name, n) {
				t.toast(c, "There is already a club called %s.", cl.Name)
				return
			}
		}
		t.St.NextID++
		cl := &Club{ID: t.St.NextID, Name: n, About: clean(m.M, 120), Free: m.On, Made: now, Members: map[string]int{c.H: roleHead}, Since: map[string]int64{c.H: now}, Asks: map[string]bool{}, Invites: map[string]bool{}}
		t.Clubs[cl.ID] = cl
		c.P.Trace = true
		t.touch(c.P)
		t.touchTown()
		t.logAct(c, "started the club "+n, "")
		t.clubChanged(cl)
		return
	}
	cl := t.Clubs[m.ID]
	if cl == nil {
		return
	}
	mine := cl.Members[c.H]
	keeper := mine >= roleKeeper
	switch m.A {
	case "join":
		if mine > 0 {
			return
		}
		if cl.Free || cl.Invites[c.H] {
			if !t.admit(cl, c.H) {
				t.toast(c, "That club is full, or you are in %d already.", maxMine)
				return
			}
			t.clubLine(cl, "", c.P.Name+" joined.", c.P.Name)
		} else {
			if cl.Asks[c.H] || len(cl.Asks) >= 50 || !c.bChat.take(t.Now(), 0.5, 6, 1) {
				return
			}
			cl.Asks[c.H] = true
			for h, r := range cl.Members {
				if r >= roleKeeper {
					t.news(h, "club", c.P.Name, "would like to join %s", cl.Name)
				}
			}
			t.toast(c, "Asked. Someone from the club will answer.")
			t.touchClub(cl)
			t.send(c, t.clubsView(c))
		}
	case "leave":
		delete(cl.Invites, c.H)
		delete(cl.Asks, c.H)
		if mine > 0 {
			t.leaveClub(cl, c.H)
		}
		t.send(c, t.clubsView(c))
		return
	case "say":
		msg := clean(m.M, 400)
		if mine == 0 || msg == "" {
			return
		}
		if c.P.Muted > now {
			t.toast(c, "You are muted for now. Others cannot hear you.")
			return
		}
		if !c.bChat.take(t.Now(), 0.8, 6, 1) {
			t.toast(c, "Slow down a little.")
			return
		}
		if now-c.P.Created < 86400 && c.P.Role == "" && hasLink(msg) {
			t.toast(c, "Links are off for the first day here, to keep out spam.")
			return
		}
		t.lines = append(t.lines, heard{0, 0, clubPlace(cl), now, "(" + cl.Name + ") " + c.P.Name + "#" + c.H[:4] + ": " + msg})
		t.clubLine(cl, c.H, msg, c.P.Name)
		return
	case "invite":
		p := t.People[m.H]
		if mine == 0 || p == nil || cl.Members[m.H] > 0 || cl.Invites[m.H] || !c.P.Friends[m.H] || len(cl.Invites) >= 50 {
			return
		}
		if mine < roleKeeper && !cl.Free {
			t.toast(c, "Only the people who look after the club can invite.")
			return
		}
		cl.Invites[m.H] = true
		t.news(m.H, "club", c.P.Name, "invited you to %s", cl.Name)
		t.toast(c, "Invited %s.", p.Name)
		if o := t.byH[m.H]; o != nil {
			t.send(o, t.clubsView(o))
		}
	case "yes", "no":
		if !keeper || !cl.Asks[m.H] {
			return
		}
		delete(cl.Asks, m.H)
		if m.A == "yes" {
			if !t.admit(cl, m.H) {
				t.toast(c, "That did not work: the club is full, or they are in too many.")
				break
			}
			t.clubLine(cl, "", t.nameOf(m.H)+" joined.", t.nameOf(m.H))
			t.news(m.H, "club", c.P.Name, "let you into %s", cl.Name)
		}
		if o := t.byH[m.H]; o != nil {
			defer func() { t.send(o, t.clubsView(o)) }()
		}
	case "out":
		if !keeper || cl.Members[m.H] == 0 || cl.Members[m.H] >= mine {
			return
		}
		t.leaveClub(cl, m.H)
		if o := t.byH[m.H]; o != nil {
			t.toast(o, "You are no longer in %s.", cl.Name)
			t.send(o, t.clubsView(o))
		}
	case "role":
		if mine != roleHead || cl.Members[m.H] == 0 || m.H == c.H {
			return
		}
		switch m.V {
		case roleMember, roleKeeper:
			cl.Members[m.H] = m.V
		case roleHead:
			cl.Members[m.H], cl.Members[c.H] = roleHead, roleKeeper
		}
	case "set":
		if !keeper {
			return
		}
		if n := clean(m.N, 32); n != "" {
			for _, o := range t.Clubs {
				if o != cl && strings.EqualFold(o.Name, n) {
					t.toast(c, "There is already a club called %s.", o.Name)
					return
				}
			}
			cl.Name = n
		}
		cl.About, cl.Free = clean(m.M, 120), m.On
		t.homeLight(cl.House)
	case "house":
		if !keeper || t.Homes[cl.House] != nil {
			return
		}
		h := t.newHome(max(-1, min(m.V, Styles-1)), clean(cl.Name+" house", 40))
		h.Owner, h.Club = "club", cl.ID
		if len(t.Homes) > MaxHomes || !t.place(h) {
			t.toast(c, "Every lot is taken. The host can wake one up by asking around.")
			return
		}
		t.keepHome(h)
		cl.House = h.ID
		t.logAct(c, "moved in", h.Name)
		t.clubLine(cl, "", cl.Name+" has a house now.", cl.Name)
	case "close":
		if mine != roleHead && c.P.Role == "" {
			return
		}
		if mine == 0 {
			t.logAct(c, "closed the club "+cl.Name, "")
		}
		t.closeClub(cl)
		t.send(c, t.clubsView(c))
		return
	default:
		return
	}
	t.clubChanged(cl)
}

func clubPlace(cl *Club) int { return -1000 - cl.ID }

// clubLine adds to a club's chat. With no author it is a plain announcement.
func (t *Town) clubLine(cl *Club, from, msg, name string) {
	m := Msg{F: from, N: name, M: msg, T: t.Now().Unix()}
	cl.Chat = append(cl.Chat, m)
	if len(cl.Chat) > maxClubLog {
		cl.Chat = append([]Msg{}, cl.Chat[len(cl.Chat)-maxClubLog:]...)
	}
	t.touchClub(cl)
	b, f := enc(obj{"t": "clubsay", "id": cl.ID, "n": cl.Name, "m": m}), t.People[from]
	for h := range cl.Members {
		o := t.byH[h]
		if o == nil || (f != nil && h != from && (o.P.Blocks[from] || f.Blocks[h])) {
			continue
		}
		t.raw(o, b, false)
	}
}

func (t *Town) leaveClub(cl *Club, h string) {
	was := cl.Members[h]
	delete(cl.Members, h)
	delete(cl.Since, h)
	for _, e := range t.St.Events {
		if e.Club == cl.ID {
			delete(e.Going, h)
		}
	}
	if len(cl.Members) == 0 {
		t.closeClub(cl)
		return
	}
	if was == roleHead { // the longest-standing keeper takes over, or failing that member
		best, br, bt := "", 0, int64(math.MaxInt64)
		for k, r := range cl.Members {
			if s := cl.Since[k]; r > br || (r == br && (s < bt || (s == bt && k < best))) {
				best, br, bt = k, r, s
			}
		}
		cl.Members[best] = roleHead
	}
	if o := t.byH[h]; o != nil {
		if hm := t.Homes[cl.House]; hm != nil && t.homeAt(o.x, o.z, 0) == hm && !t.mayEnter(o, hm) {
			t.toDoor(o, hm)
			t.put(o)
		}
	}
	t.eventsChanged()
	t.clubChanged(cl)
}

func (t *Town) closeClub(cl *Club) {
	ms := cl.Members
	delete(t.Clubs, cl.ID)
	n := fmt.Sprintf("clubs/%d.json", cl.ID)
	delete(t.dirty, n)
	t.gone[n] = true
	if h := t.Homes[cl.House]; h != nil {
		t.dropHome(h)
	}
	evs := t.St.Events[:0:0]
	for _, e := range t.St.Events {
		if e.Club != cl.ID {
			evs = append(evs, e)
		}
	}
	t.St.Events = evs
	t.touchTown()
	t.eventsChanged()
	for h := range ms {
		if o := t.byH[h]; o != nil {
			t.toast(o, "%s has closed.", cl.Name)
			t.send(o, t.clubsView(o))
		}
	}
}

// clubsForget takes someone out of every club, for bans and for leaving for good.
func (t *Town) clubsForget(h string) {
	for _, id := range t.clubIDs() {
		cl := t.Clubs[id]
		n := len(cl.Chat)
		keep := cl.Chat[:0:0]
		for _, m := range cl.Chat {
			if m.F != h {
				keep = append(keep, m)
			}
		}
		cl.Chat = keep
		if n != len(keep) || cl.Asks[h] || cl.Invites[h] {
			delete(cl.Asks, h)
			delete(cl.Invites, h)
			t.touchClub(cl)
		}
		if cl.Members[h] > 0 {
			t.leaveClub(cl, h)
		}
	}
}

// clubsArrive keeps a club's house lived-in when any of its members turns up.
func (t *Town) clubsArrive(h string) {
	for _, cl := range t.Clubs {
		if hm := t.Homes[cl.House]; hm != nil && cl.Members[h] > 0 {
			hm.Seen = t.Now().Unix()
			if hm.Lot < 0 && t.place(hm) {
				t.homeLight(hm.ID)
			}
			t.touchHome(hm)
		}
	}
}
