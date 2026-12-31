package town

import "sort"

// The list of towns has no owner. A host can choose to be listed; towns that
// know each other pass along the ones they know; and a town only ever appears
// after it has been asked directly and said yes.

type Listing struct {
	URL   string `json:"url"`
	Name  string `json:"n"`
	About string `json:"about,omitempty"`
	Here  int    `json:"here"`
	Seen  int64  `json:"seen"` // last time it answered
	Tried int64  `json:"tried"`
	Told  int64  `json:"told,omitempty"` // when we introduced ourselves
}

const maxKnown = 500

// KnownTowns is what we tell other towns, ourselves first.
func (t *Town) KnownTowns() []string {
	var out []string
	if t.St.Listed && t.St.URL != "" {
		out = append(out, t.St.URL)
	}
	for _, l := range t.listings() {
		if len(out) >= 100 {
			break
		}
		out = append(out, l.URL)
	}
	return out
}

func (t *Town) listings() []*Listing {
	var out []*Listing
	for u, l := range t.St.Known {
		if !t.St.Hidden[u] && l.Seen > t.Now().Unix()-86400 && u != t.St.URL {
			out = append(out, l)
		}
	}
	sort.Slice(out, func(i, j int) bool {
		if out[i].Here != out[j].Here {
			return out[i].Here > out[j].Here
		}
		return out[i].URL < out[j].URL
	})
	return out
}

// ToCheck lists the towns worth asking now, longest ago first.
func (t *Town) ToCheck(n int) []string {
	now := t.Now().Unix()
	var ls []*Listing
	for u, l := range t.St.Known {
		if l.Seen < now-7*86400 { // silent for a week
			delete(t.St.Known, u)
			continue
		}
		if now-l.Tried > 540 {
			ls = append(ls, l)
		}
	}
	sort.Slice(ls, func(i, j int) bool { return ls[i].Tried < ls[j].Tried })
	var out []string
	for i, l := range ls {
		if i >= n {
			break
		}
		l.Tried = now
		out = append(out, l.URL)
	}
	return out
}

// Knows reports whether we already have this town, or should not bother.
func (t *Town) Knows(u string) bool {
	return u == t.St.URL || t.St.Known[u] != nil || t.St.Hidden[u] || len(t.St.Known) >= maxKnown
}

// HeardFrom records a town's own answer. listed is its own wish.
func (t *Town) HeardFrom(u, name, about string, here int, listed bool) (introduce bool) {
	if u == t.St.URL {
		return false
	}
	l := t.St.Known[u]
	if !listed {
		if l != nil {
			delete(t.St.Known, u)
			t.touchTown()
		}
		return false
	}
	now := t.Now().Unix()
	if l == nil {
		if len(t.St.Known) >= maxKnown {
			return false
		}
		l = &Listing{URL: u}
		t.St.Known[u] = l
	}
	if l.Name = clean(name, 40); l.Name == "" {
		l.Name = u
	}
	l.About, l.Here, l.Seen, l.Tried = clean(about, 120), max(0, min(here, 100000)), now, now
	t.touchTown()
	if t.St.Listed && now-l.Told > 86400 {
		l.Told = now
		return true
	}
	return false
}

func (t *Town) towns(c *Client, m *in) {
	out := []obj{}
	if !t.St.NoList {
		for i, l := range t.listings() {
			if i >= 100 {
				break
			}
			out = append(out, obj{"url": l.URL, "n": l.Name, "about": l.About, "here": l.Here})
		}
	}
	t.send(c, obj{"t": "towns", "l": out})
}

func (t *Town) listState() obj {
	hidden := []string{}
	for u := range t.St.Hidden {
		hidden = append(hidden, u)
	}
	sort.Strings(hidden)
	return obj{"on": t.St.Listed, "url": t.St.URL, "about": t.St.About, "show": !t.St.NoList, "hidden": hidden, "known": len(t.St.Known)}
}

func (t *Town) hostList(c *Client, m *in) {
	switch m.A {
	case "list":
		if m.On {
			u := CleanURL(m.M)
			if u == "" {
				t.toast(c, "Give this town's own address as visitors type it, like https://town.example.org.")
				return
			}
			t.St.URL, t.St.About, t.St.Listed = u, clean(m.N, 120), true
			t.toast(c, "Listed. Towns you know will hear of it within a few minutes.")
		} else {
			t.St.Listed = false
			t.toast(c, "No longer listed. Other towns drop it the next time they check.")
		}
	case "meet":
		u := CleanURL(m.M)
		if u == "" {
			t.toast(c, "Give the town's full address, like https://town.example.org.")
			return
		}
		delete(t.St.Hidden, u)
		if t.Meet != nil && t.Meet(u) {
			t.toast(c, "Asking that town. If it is listed, it shows up here in a moment.")
		}
	case "hide":
		if m.On {
			if len(t.St.Hidden) < 1000 {
				t.St.Hidden[m.M] = true
			}
			delete(t.St.Known, m.M)
		} else {
			delete(t.St.Hidden, m.M)
		}
	case "showlist":
		t.St.NoList = !m.On
	}
}
