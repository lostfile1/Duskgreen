package town

import (
	"math"
	"strings"
	"time"
)

// Captions: when somebody nearby has asked to read what is said, a speaker's
// phrases go to the speech program the host runs, and come back as text for
// the people who could have heard them. Neither sound nor text is kept.

const (
	phraseGap  = 550 * time.Millisecond
	phraseMin  = 9   // frames of 40 ms; shorter is a cough
	phraseMax  = 250 // ten seconds
	phraseWait = 20  // the most phrases waiting at once
)

func (t *Town) wantsCaptions(c *Client, place int) bool {
	for _, o := range t.clients {
		if o != c && o.capts && ok(c, o) && t.hears(c, o, place, t.reach(c, VoiceRange)) {
			return true
		}
	}
	return false
}

func (t *Town) overhear(c *Client, b []byte, place int) {
	if t.Listen == nil {
		return
	}
	if len(c.phrase) == 0 && !t.wantsCaptions(c, place) {
		return
	}
	c.phrase = append(c.phrase, append([]byte{}, b...))
	c.spoke = t.Now()
	if len(c.phrase) >= phraseMax {
		t.phrase(c)
	}
}

func (t *Town) stepCaptions() {
	if t.Listen == nil {
		return
	}
	now := t.Now()
	for _, c := range t.clients {
		if len(c.phrase) > 0 && now.Sub(c.spoke) > phraseGap {
			t.phrase(c)
		}
	}
}

func (t *Town) phrase(c *Client) {
	fr := c.phrase
	c.phrase = nil
	if len(fr) < phraseMin || t.listening >= phraseWait {
		return // too short, or the speech program is behind: late captions help nobody
	}
	t.listening++
	t.Listen(fr, func(text string) {
		t.Do(func() {
			t.listening--
			t.caption(c, text)
		})
	})
}

func (t *Town) caption(c *Client, text string) {
	text = clean(spoken(text), 300)
	if text == "" || t.clients[c.ID] != c || c.P.Muted > t.Now().Unix() {
		return
	}
	b, pl := enc(obj{"t": "cap", "id": c.ID, "h": c.H, "n": c.P.Name, "m": text}), t.place_(c)
	for _, o := range t.clients {
		if o.capts && ok(c, o) && (o == c || (t.place_(o) == pl && math.Hypot(c.x-o.x, c.z-o.z) < t.reach(c, VoiceRange)+4)) {
			t.raw(o, b, false)
		}
	}
}

// spoken drops what speech programs write when there are no words, such as
// [BLANK_AUDIO] or (music).
func spoken(s string) string {
	var out strings.Builder
	deep := 0
	for _, r := range s {
		switch r {
		case '[', '(', '{':
			deep++
		case ']', ')', '}':
			deep = max(0, deep-1)
		case '♪', '*':
		default:
			if deep == 0 {
				out.WriteRune(r)
			}
		}
	}
	return out.String()
}
