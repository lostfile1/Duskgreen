package main

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"io"
	"net"
	"net/http"
	"net/netip"
	"net/url"
	"syscall"
	"time"

	"duskgreen/town"
)

// Addresses on the list come from strangers, so the requests we make for them
// may only go to public machines on ordinary web ports. The check is made on
// the final address, after the name has been looked up.
func publicOnly(_, addr string, _ syscall.RawConn) error {
	ap, err := netip.ParseAddrPort(addr)
	if err != nil {
		return err
	}
	ip := ap.Addr().Unmap()
	bad := !ip.IsGlobalUnicast() || ip.IsPrivate() || ip.IsLoopback() || ip.IsLinkLocalUnicast()
	for _, p := range []string{"100.64.0.0/10", "192.0.0.0/24", "192.0.2.0/24", "198.18.0.0/15", "198.51.100.0/24", "203.0.113.0/24", "240.0.0.0/4", "64:ff9b::/96", "2001:db8::/32", "2002::/16", "2001::/32"} {
		bad = bad || netip.MustParsePrefix(p).Contains(ip)
	}
	if bad {
		return errors.New("not a public address")
	}
	if p := ap.Port(); p != 80 && p != 443 && p != 8420 {
		return errors.New("not a web port")
	}
	return nil
}

func (s *server) listClient() *http.Client {
	d := &net.Dialer{Timeout: 5 * time.Second, Control: publicOnly}
	if s.listLAN {
		d.Control = nil
	}
	return &http.Client{Timeout: 8 * time.Second, Transport: &http.Transport{DialContext: d.DialContext, Proxy: nil, MaxIdleConns: 4, IdleConnTimeout: 20 * time.Second, TLSHandshakeTimeout: 5 * time.Second, MaxResponseHeaderBytes: 16 << 10},
		CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
}

func getJSON(ctx context.Context, c *http.Client, u string, v any) bool {
	r, err := http.NewRequestWithContext(ctx, "GET", u, nil)
	if err != nil {
		return false
	}
	res, err := c.Do(r)
	if err != nil {
		return false
	}
	defer res.Body.Close()
	return res.StatusCode == 200 && json.NewDecoder(io.LimitReader(res.Body, 32<<10)).Decode(v) == nil
}

// watchTowns keeps the list fresh: it asks towns we know how they are, looks
// at towns we hear about, and introduces us to new ones.
func (s *server) watchTowns(ctx context.Context) {
	c := s.listClient()
	look := func(u string, passOn bool) {
		var v struct {
			Name, Version, URL, About string
			Here                      int
			Listed                    bool
		}
		if !getJSON(ctx, c, u+"status", &v) || v.Version == "" {
			return
		}
		introduce, self := false, ""
		s.t.Wait(func() {
			// it has to call itself by the address we reached it at
			introduce = s.t.HeardFrom(u, v.Name, v.About, v.Here, v.Listed && town.CleanURL(v.URL) == u)
			self = s.t.St.URL
		})
		if introduce {
			b, _ := json.Marshal(map[string]string{"url": self})
			if r, err := http.NewRequestWithContext(ctx, "POST", u+"towns", bytes.NewReader(b)); err == nil {
				if res, err := c.Do(r); err == nil {
					res.Body.Close()
				}
			}
		}
		var l struct{ Towns []string }
		if passOn && getJSON(ctx, c, u+"towns", &l) {
			n := 0
			for _, x := range l.Towns {
				if x = town.CleanURL(x); x == "" || n >= 20 {
					continue
				}
				known := true
				s.t.Wait(func() { known = s.t.Knows(x) })
				if !known {
					n++
					select {
					case s.ask <- x:
					default:
					}
				}
			}
		}
	}
	first := time.After(10 * time.Second)
	round := time.NewTicker(time.Minute)
	defer round.Stop()
	check := func() {
		var us []string
		s.t.Wait(func() {
			us = s.t.ToCheck(20)
			for _, g := range s.t.St.Gates {
				if !s.t.Knows(g.URL) {
					us = append(us, g.URL)
				}
			}
		})
		for _, u := range us {
			if ctx.Err() != nil {
				return
			}
			look(u, true)
		}
	}
	for {
		select {
		case <-ctx.Done():
			return
		case u := <-s.ask:
			look(u, true)
		case <-first:
			check()
		case <-round.C:
			check()
		}
	}
}

// townList answers "which towns do you know?" and takes introductions.
func (s *server) townList(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "no-store")
	switch r.Method {
	case "GET":
		l := []string{}
		s.t.Wait(func() { l = append(l, s.t.KnownTowns()...) })
		json.NewEncoder(w).Encode(map[string]any{"towns": l})
	case "POST":
		var v struct{ URL string }
		if json.NewDecoder(io.LimitReader(r.Body, 1024)).Decode(&v) != nil {
			http.Error(w, "{}", http.StatusBadRequest)
			return
		}
		u := town.CleanURL(v.URL)
		if p, err := url.Parse(u); u == "" || err != nil || p.Host == "" {
			http.Error(w, "{}", http.StatusBadRequest)
			return
		}
		s.mu.Lock()
		now := time.Now()
		for k, t := range s.told {
			if now.Sub(t) > time.Minute {
				delete(s.told, k)
			}
		}
		_, soon := s.told[s.ip(r)]
		full := len(s.told) > 100
		if !soon && !full {
			s.told[s.ip(r)] = now
		}
		s.mu.Unlock()
		known := false
		s.t.Wait(func() { known = s.t.Knows(u) })
		if soon || full {
			http.Error(w, "{}", http.StatusTooManyRequests)
			return
		}
		if !known {
			select {
			case s.ask <- u:
			default:
			}
		}
		w.Write([]byte("{}\n"))
	default:
		http.Error(w, "{}", http.StatusMethodNotAllowed)
	}
}
