package town

import (
	"encoding/json"
	"fmt"
	"strings"
	"unicode/utf8"
)

// phrase is a sentence and what fills its gaps, so the browser it reaches can
// say it in its own language.
type phrase []any

func words_(f string, a ...any) phrase {
	for i := range a {
		if s, is := a[i].(string); is {
			if r := []rune(s); len(r) > 150 {
				a[i] = string(r[:149]) + "…"
			}
		}
	}
	return append(phrase{f}, a...)
}

func (p phrase) String() string { return fmt.Sprintf(p[0].(string), p[1:]...) }

// tell sends a notification to someone who is not here and asked for them.
// kind: 1 friends arriving, 2 plans, 4 messages. At most a handful a day.
func (t *Town) tell(h string, kind int, title, body phrase, home int) {
	p := t.People[h]
	if p == nil || t.Push == nil || len(p.Subs) == 0 || p.Quiet&kind != 0 || t.byH[h] != nil {
		return
	}
	b := t.told[h]
	if b == nil {
		b = &bucket{}
		t.told[h] = b
	}
	if !b.take(t.Now(), 8.0/86400, 5, 1) {
		return
	}
	m, _ := json.Marshal(obj{"title": title.String(), "body": body.String(), "ti": title, "bo": body, "k": kind, "home": home})
	for _, s := range p.Subs {
		t.Push(h, s, m)
	}
}

func (t *Town) pushSet(c *Client, m *in) {
	switch m.A {
	case "on":
		s := Sub{m.Doc, m.K, m.Sig}
		if t.CheckSub == nil || !t.CheckSub(s) {
			t.toast(c, "This browser's notification service is not one the town knows.")
			return
		}
		for h, p := range t.People { // one browser, one person
			if len(p.Subs) > 0 {
				t.DropSub(h, s.E)
			}
		}
		c.P.Subs = append(c.P.Subs, s)
		if len(c.P.Subs) > 4 {
			c.P.Subs = c.P.Subs[len(c.P.Subs)-4:]
		}
	case "off":
		t.DropSub(c.H, m.Doc)
	case "set":
		c.P.Quiet = m.V & 7
	default:
		return
	}
	t.touch(c.P)
	t.send(c, obj{"t": "push", "quiet": c.P.Quiet, "subs": len(c.P.Subs)})
}

// DropSub forgets a browser that no longer wants to hear from us.
func (t *Town) DropSub(h, endpoint string) {
	p := t.People[h]
	if p == nil {
		return
	}
	keep := p.Subs[:0:0]
	for _, s := range p.Subs {
		if s.E != endpoint {
			keep = append(keep, s)
		}
	}
	if len(keep) != len(p.Subs) {
		p.Subs = keep
		t.touch(p)
	}
}

// cleanLines is clean, but keeps line breaks.
func cleanLines(s string, max int) string {
	var out []string
	for _, l := range strings.Split(s, "\n") {
		if l = clean(l, 200); l != "" && len(out) < 12 {
			out = append(out, l)
		}
	}
	s = strings.Join(out, "\n")
	for utf8.RuneCountInString(s) > max {
		s = string([]rune(s)[:max])
	}
	return s
}
