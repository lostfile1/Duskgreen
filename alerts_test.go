package main

import (
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"net/smtp"
	"strings"
	"testing"
	"time"
)

func TestAlerts(t *testing.T) {
	got := make(chan map[string]string, 4)
	hook := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		b, _ := io.ReadAll(r.Body)
		m := map[string]string{}
		json.Unmarshal(b, &m)
		got <- m
	}))
	defer hook.Close()
	mails := make(chan string, 4)
	a := &alerts{hook: hook.URL, smtp: "mail.example:587", user: "u", pass: "p", from: "town@example.org", to: "host@example.org", every: time.Hour, client: hook.Client(),
		send: func(addr string, _ smtp.Auth, from string, to []string, msg []byte) error {
			mails <- addr + "|" + from + "|" + strings.Join(to, ",") + "|" + string(msg)
			return nil
		}}
	if !a.on() || (&alerts{}).on() || (&alerts{smtp: "x:25"}).on() {
		t.Fatal("on")
	}
	a.tell("A report is waiting in Duskgreen", "Ana#1234 reported Bo: rude\r\nBcc: everyone@example.org")
	select {
	case m := <-got:
		if !strings.Contains(m["content"], "Ana#1234 reported Bo") || m["text"] != m["content"] || m["title"] == "" {
			t.Fatal("webhook said", m)
		}
	case <-time.After(5 * time.Second):
		t.Fatal("no webhook call")
	}
	select {
	case m := <-mails:
		head, body, _ := strings.Cut(m, "\r\n\r\n")
		if !strings.HasPrefix(m, "mail.example:587|town@example.org|host@example.org|") || !strings.Contains(head, "Subject: A report is waiting in Duskgreen\r\n") || strings.Contains(head, "Bcc") || !strings.Contains(body, "rude") {
			t.Fatal("mail was", m)
		}
	case <-time.After(5 * time.Second):
		t.Fatal("no mail")
	}
	// a burst is one message, and the next one says how many were held back
	a.tell("x", "second")
	a.tell("x", "third")
	select {
	case <-got:
		t.Fatal("a second message within the hour")
	case <-time.After(200 * time.Millisecond):
	}
	a.mu.Lock()
	a.last = time.Now().Add(-2 * time.Hour)
	a.mu.Unlock()
	a.tell("x", "fourth")
	if m := <-got; !strings.Contains(m["content"], "and 2 more") {
		t.Fatal("held-back count", m)
	}
	// a subject can never smuggle in a header
	if strings.Contains(string(mail("a@b", "c@d", "Hi\r\nBcc: x@y", "body")), "\r\nBcc:") {
		t.Fatal("header injection")
	}
}
