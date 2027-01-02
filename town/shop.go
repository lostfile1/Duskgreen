package town

// The town shop: hats and other things to wear, pets that follow you, and a
// few pieces of furniture that have to be earned. Everything is paid for in
// candles, and candles are only ever earned here, never bought.

// ShopKind0 is the first furniture kind that has to be bought before it can
// be placed. The kinds from here to KindCount are the shop's.
const ShopKind0 = 63

// Item is one thing on the shelf. Slot says where it goes: head, face, neck,
// back or hand for things worn (one of each at a time), pet, or home.
type Item struct {
	ID    string `json:"id"`
	Slot  string `json:"slot"`
	Price int    `json:"price"`
	Kind  int    `json:"kind,omitempty"`
}

var shop = []Item{
	{"party", "head", 10, 0}, {"straw", "head", 15, 0}, {"flowers", "head", 20, 0}, {"top", "head", 25, 0}, {"phones", "head", 30, 0}, {"wizard", "head", 40, 0}, {"crown", "head", 120, 0},
	{"glasses", "face", 15, 0}, {"scarf", "neck", 15, 0}, {"bow", "neck", 10, 0},
	{"pack", "back", 20, 0}, {"cape", "back", 35, 0}, {"wings", "back", 80, 0},
	{"balloon", "hand", 12, 0}, {"lantern", "hand", 25, 0},
	{"slime", "pet", 30, 0}, {"duck", "pet", 40, 0}, {"rabbit", "pet", 50, 0}, {"cat", "pet", 60, 0}, {"dog", "pet", 60, 0}, {"fox", "pet", 90, 0}, {"owl", "pet", 100, 0}, {"robot", "pet", 150, 0},
	{"k63", "home", 50, 63}, {"k64", "home", 60, 64}, {"k65", "home", 60, 65}, {"k66", "home", 70, 66}, {"k67", "home", 80, 67}, {"k68", "home", 90, 68}, {"k69", "home", 100, 69}, {"k70", "home", 120, 70},
}

func item(id string) *Item {
	for i := range shop {
		if shop[i].ID == id {
			return &shop[i]
		}
	}
	return nil
}

// mayPlace says whether this person may put down a piece of this kind.
func mayPlace(p *Person, kind int) bool {
	return kind < ShopKind0 || p.Has["k"+itoa(kind)]
}

func (t *Town) shopView(c *Client) obj {
	has := []string{}
	for _, it := range shop {
		if c.P.Has[it.ID] {
			has = append(has, it.ID)
		}
	}
	return obj{"t": "shop", "has": has, "wear": c.P.wearing(), "pet": c.P.Pet, "petn": c.P.PetName, "coins": c.P.Coins}
}

func (p *Person) wearing() []string {
	if p.Wear == nil {
		return []string{}
	}
	return p.Wear
}

func (t *Town) faceChanged(c *Client) {
	t.touch(c.P)
	f := t.face(c)
	f["t"] = "join"
	t.castAs(c, f)
}

func (t *Town) shop_(c *Client, m *in) {
	it := item(m.K)
	switch m.A {
	case "list":
	case "buy":
		if it == nil || c.P.Has[it.ID] {
			return
		}
		if c.P.Coins < it.Price {
			t.toast(c, "That costs %d candles and you have %d.", it.Price, c.P.Coins)
			return
		}
		if c.P.Has == nil {
			c.P.Has = map[string]bool{}
		}
		c.P.Coins -= it.Price
		c.P.Has[it.ID] = true
		c.P.Trace = true
		t.touch(c.P)
		t.coins(c, -it.Price, "")
		switch it.Slot { // new things go straight on, so the purchase shows
		case "pet":
			c.P.Pet = it.ID
			t.faceChanged(c)
		case "home":
		default:
			c.P.wear(it, true)
			t.faceChanged(c)
		}
	case "wear":
		if it == nil || !c.P.Has[it.ID] || it.Slot == "pet" || it.Slot == "home" {
			return
		}
		c.P.wear(it, m.On)
		t.faceChanged(c)
	case "pet":
		if m.K != "" && (it == nil || it.Slot != "pet" || !c.P.Has[it.ID]) {
			return
		}
		c.P.Pet = m.K
		t.faceChanged(c)
	case "petname":
		if c.P.Muted > t.Now().Unix() {
			return
		}
		c.P.PetName = clean(m.N, 16)
		t.faceChanged(c)
	default:
		return
	}
	t.send(c, t.shopView(c))
}

// wear puts something on or takes it off. One thing per slot.
func (p *Person) wear(it *Item, on bool) {
	out := p.Wear[:0:0]
	for _, id := range p.Wear {
		if o := item(id); o != nil && o.Slot != it.Slot {
			out = append(out, id)
		}
	}
	if on {
		out = append(out, it.ID)
	}
	p.Wear = out
}

// guided pays a newcomer once for finishing the first walk round.
func (t *Town) guided(c *Client, m *in) {
	if c.P.Guided {
		return
	}
	c.P.Guided = true
	c.P.Coins += 5
	t.touch(c.P)
	t.coins(c, 5, "")
}

// alertStaff tells the host and helpers who are away that a report is
// waiting: by notification if they asked for those, and by whatever the town
// was started with (a webhook, an email) when nobody on the staff is here.
func (t *Town) alertStaff(r Report) {
	title, body := words_("A report is waiting in %s", t.St.Name), words_("%s reported %s", r.By, r.Name)
	here := false
	for h, p := range t.People {
		if p.Role == "" {
			continue
		}
		if t.byH[h] != nil {
			here = true
		} else {
			t.tell(h, 0, title, body, 0)
		}
	}
	if !here && t.Alert != nil {
		why := r.Why
		if why == "" {
			why = "no details"
		}
		t.Alert(title.String(), body.String()+": "+why)
	}
}
