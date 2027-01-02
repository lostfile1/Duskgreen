package town

import "testing"

func TestShop(t *testing.T) {
	w := setup(t)
	a, b := w.join("Ana"), w.join("Bo")
	if a.c.P.Coins != 20 {
		t.Fatal("start", a.c.P.Coins)
	}
	w.do(a, obj{"t": "shop", "a": "buy", "k": "crown"})
	if a.c.P.Has["crown"] || a.c.P.Coins != 20 {
		t.Fatal("bought what they cannot pay for")
	}
	w.do(a, obj{"t": "shop", "a": "wear", "k": "straw", "on": true})
	w.do(a, obj{"t": "shop", "a": "pet", "k": "cat"})
	if len(a.c.P.Wear) != 0 || a.c.P.Pet != "" {
		t.Fatal("wore or walked something never bought")
	}
	b.f.got = nil
	w.do(a, obj{"t": "shop", "a": "buy", "k": "straw"})
	if !a.c.P.Has["straw"] || a.c.P.Coins != 5 || len(a.c.P.Wear) != 1 || !b.f.saw(`"w":["straw"]`) {
		t.Fatal("a hat bought is a hat on, and seen", a.c.P.Coins, a.c.P.Wear)
	}
	w.do(a, obj{"t": "shop", "a": "buy", "k": "straw"})
	if a.c.P.Coins != 5 {
		t.Fatal("paid twice")
	}
	a.c.P.Coins = 500
	for _, k := range []string{"party", "scarf", "cape", "cat", "fox", "k63", "nonsense", ""} {
		w.do(a, obj{"t": "shop", "a": "buy", "k": k})
	}
	// one thing per place on the body: the party hat replaced the straw one
	if got := a.c.P.Wear; len(got) != 3 || got[0] != "party" || got[1] != "scarf" || got[2] != "cape" {
		t.Fatal("wearing", got)
	}
	if a.c.P.Pet != "fox" || a.c.P.Coins != 500-10-15-35-60-90-50 {
		t.Fatal("pet or price", a.c.P.Pet, a.c.P.Coins)
	}
	w.do(a, obj{"t": "shop", "a": "wear", "k": "straw", "on": true})
	w.do(a, obj{"t": "shop", "a": "wear", "k": "scarf", "on": false})
	w.do(a, obj{"t": "shop", "a": "wear", "k": "cat", "on": true}) // a pet is not a hat
	if got := a.c.P.Wear; len(got) != 2 || got[0] != "cape" || got[1] != "straw" {
		t.Fatal("after changing", got)
	}
	b.f.got = nil
	w.do(a, obj{"t": "shop", "a": "pet", "k": "cat"})
	w.do(a, obj{"t": "shop", "a": "petname", "n": "  Miso the very long named cat  "})
	if a.c.P.Pet != "cat" || a.c.P.PetName != "Miso the very lo" || !b.f.saw(`"pet":"cat"`) || !b.f.saw(`"petn":"Miso the very lo"`) {
		t.Fatal("pet", a.c.P.Pet, a.c.P.PetName)
	}
	w.do(a, obj{"t": "shop", "a": "pet", "k": "owl"})
	w.do(a, obj{"t": "shop", "a": "pet", "k": "straw"})
	if a.c.P.Pet != "cat" {
		t.Fatal("a pet never bought, or a hat as a pet")
	}
	w.do(a, obj{"t": "shop", "a": "pet", "k": ""})
	if a.c.P.Pet != "" {
		t.Fatal("the pet would not stay home")
	}
	// newcomers see it all, and the buyer gets their own list back
	c := w.join("Cy")
	if !c.f.saw(`"w":["cape","straw"]`) {
		t.Fatal("newcomers are not told what people wear")
	}
	if v := a.f.last("shop"); v == nil || len(v["has"].([]any)) != 7 {
		t.Fatal("own list", v)
	}
	// shop furniture: only its owner may place it, by hand or from a file
	w.do(a, obj{"t": "claim", "v": -1})
	w.do(b, obj{"t": "claim", "v": -1})
	ha, hb := w.Homes[a.c.P.Home], w.Homes[b.c.P.Home]
	w.do(a, obj{"t": "piece", "id": ha.ID, "a": "add", "p": []int{0, 63, 2, 0, 2, 0, 3}})
	w.do(b, obj{"t": "piece", "id": hb.ID, "a": "add", "p": []int{0, 63, 2, 0, 2, 0, 3}})
	w.do(a, obj{"t": "piece", "id": ha.ID, "a": "add", "p": []int{0, 64, 4, 0, 2, 0, 3}})
	if len(ha.Pieces) != 1 || len(hb.Pieces) != 0 {
		t.Fatal("shop furniture placed by the wrong people", len(ha.Pieces), len(hb.Pieces))
	}
	w.do(b, obj{"t": "import", "ps": [][]int{{0, 63, 2, 0, 2, 0, 3}, {0, 16, 4, 0, 2, 0, 3}}})
	if len(hb.Pieces) != 1 || hb.Pieces[0][1] != 16 {
		t.Fatal("shop furniture came in through a file", hb.Pieces)
	}
	if len(shop) == 0 || KindCount-ShopKind0 != 8 {
		t.Fatal("the shelf and the kinds disagree")
	}
	for _, it := range shop {
		if it.Price <= 0 || (it.Slot == "home") != (it.Kind >= ShopKind0) || (it.Slot == "home" && it.ID != "k"+itoa(it.Kind)) {
			t.Fatal("item", it)
		}
	}
}

func TestGuidedAndAlerts(t *testing.T) {
	w := setup(t)
	a, b := w.join("Ana"), w.join("Bo")
	w.do(a, obj{"t": "guided"})
	w.do(a, obj{"t": "guided"})
	if a.c.P.Coins != 25 || !a.c.P.Guided {
		t.Fatal("the tour pays five, once", a.c.P.Coins)
	}
	var alerts []string
	w.Alert = func(title, body string) { alerts = append(alerts, title+" / "+body) }
	w.do(a, obj{"t": "report", "h": b.c.H, "m": "rude"})
	if len(alerts) != 1 || alerts[0] != "A report is waiting in "+w.St.Name+" / "+a.c.P.Name+"#"+a.c.H[:4]+" reported Bo: rude" {
		t.Fatal("alert", alerts)
	}
	// with a helper in town, the badge is enough
	b.c.P.Role = "helper"
	w.do(a, obj{"t": "report", "h": b.c.H, "m": ""})
	if len(alerts) != 1 {
		t.Fatal("alerted although staff are here")
	}
	// a host who is away and asked for notifications gets one
	var pushed []string
	w.Push = func(h string, s Sub, msg []byte) { pushed = append(pushed, h+string(msg)) }
	host := w.join("Hal")
	host.c.P.Role, host.c.P.Subs = "host", []Sub{{"https://push.example/x", "p", "a"}}
	hh := host.c.H
	w.leave(host.c)
	b.c.P.Role = ""
	w.do(a, obj{"t": "report", "h": b.c.H, "m": "again"})
	if len(pushed) != 1 || pushed[0][:len(hh)] != hh || len(alerts) != 2 {
		t.Fatal("push to the absent host", pushed, alerts)
	}
}
