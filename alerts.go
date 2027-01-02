package main

// Telling the host that a report is waiting when nobody on the staff is in
// town: a webhook (Discord, Slack and the like), an email, or both.

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"net/smtp"
	"strings"
	"sync"
	"time"
)

type alerts struct {
	hook             string // POSTed {"text","content","title"}
	smtp, user, pass string // host:port and, if the server wants them, a name and password
	from, to         string
	every            time.Duration
	mu               sync.Mutex
	last             time.Time
	waiting          int
	send             func(addr string, a smtp.Auth, from string, to []string, msg []byte) error
	client           *http.Client
}

func (a *alerts) on() bool { return a.hook != "" || (a.smtp != "" && a.to != "") }

// tell never blocks: it hands the work to a goroutine. Alerts closer together
// than a.every are held back and counted, so a burst of reports is one message.
func (a *alerts) tell(title, body string) {
	a.mu.Lock()
	if time.Since(a.last) < a.every {
		a.waiting++
		a.mu.Unlock()
		return
	}
	if a.waiting > 0 {
		body += fmt.Sprintf(" (and %d more since the last message)", a.waiting)
	}
	a.last, a.waiting = time.Now(), 0
	a.mu.Unlock()
	go a.deliver(title, body)
}

func (a *alerts) deliver(title, body string) {
	if a.hook != "" {
		ctx, done := context.WithTimeout(context.Background(), 15*time.Second)
		defer done()
		b, _ := json.Marshal(map[string]string{"title": title, "text": title + "\n" + body, "content": title + "\n" + body})
		rq, err := http.NewRequestWithContext(ctx, "POST", a.hook, bytes.NewReader(b))
		if err == nil {
			rq.Header.Set("Content-Type", "application/json")
			var rs *http.Response
			if rs, err = a.client.Do(rq); err == nil {
				rs.Body.Close()
				if rs.StatusCode >= 300 {
					err = fmt.Errorf("it answered %s", rs.Status)
				}
			}
		}
		if err != nil {
			log.Printf("The alert webhook did not take the message: %v", err)
		}
	}
	if a.smtp != "" && a.to != "" {
		var auth smtp.Auth
		if a.user != "" {
			auth = smtp.PlainAuth("", a.user, a.pass, strings.Split(a.smtp, ":")[0])
		}
		if err := a.send(a.smtp, auth, a.from, []string{a.to}, mail(a.from, a.to, title, body)); err != nil {
			log.Printf("The alert email was not sent: %v", err)
		}
	}
}

// mail builds a plain message. Line breaks in what people typed must never
// become new headers.
func mail(from, to, subject, body string) []byte {
	one := func(s string) string { return strings.NewReplacer("\r", " ", "\n", " ").Replace(s) }
	return []byte("From: " + one(from) + "\r\nTo: " + one(to) + "\r\nSubject: " + one(subject) + "\r\nDate: " + time.Now().Format(time.RFC1123Z) +
		"\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=utf-8\r\n\r\n" + strings.ReplaceAll(strings.ReplaceAll(body, "\r", ""), "\n", "\r\n") + "\r\n")
}
