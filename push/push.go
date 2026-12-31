// Package push sends Web Push notifications (RFC 8030, 8188, 8291, 8292)
// using only the standard library. The message is encrypted for the browser,
// so the push service that carries it cannot read it.
package push

import (
	"bytes"
	"context"
	"crypto/aes"
	"crypto/cipher"
	"crypto/ecdh"
	"crypto/ecdsa"
	"crypto/elliptic"
	"crypto/hkdf"
	"crypto/rand"
	"crypto/sha256"
	"crypto/x509"
	"encoding/base64"
	"encoding/binary"
	"encoding/json"
	"encoding/pem"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"strings"
	"time"
)

var b64 = base64.RawURLEncoding

// Key identifies this town to the push services.
type Key struct {
	priv   *ecdsa.PrivateKey
	Public string // what the browser needs in order to subscribe
}

// LoadKey reads the key, or makes one the first time.
func LoadKey(path string) (*Key, error) {
	b, err := os.ReadFile(path)
	if errors.Is(err, os.ErrNotExist) {
		k, err := ecdsa.GenerateKey(elliptic.P256(), rand.Reader)
		if err != nil {
			return nil, err
		}
		der, err := x509.MarshalECPrivateKey(k)
		if err != nil {
			return nil, err
		}
		b = pem.EncodeToMemory(&pem.Block{Type: "EC PRIVATE KEY", Bytes: der})
		if err := os.WriteFile(path, b, 0o600); err != nil {
			return nil, err
		}
	} else if err != nil {
		return nil, err
	}
	p, _ := pem.Decode(b)
	if p == nil {
		return nil, fmt.Errorf("%s is damaged", path)
	}
	k, err := x509.ParseECPrivateKey(p.Bytes)
	if err != nil {
		return nil, err
	}
	e, err := k.PublicKey.ECDH()
	if err != nil {
		return nil, err
	}
	return &Key{k, b64.EncodeToString(e.Bytes())}, nil
}

// services are the only places we will ever send to. Browsers hand us the
// address, and an address a stranger can choose must not reach other machines.
var services = []string{"fcm.googleapis.com", "updates.push.services.mozilla.com", "web.push.apple.com", ".push.apple.com", ".notify.windows.com"}

// Allowed reports whether endpoint belongs to a known push service.
func Allowed(endpoint string) bool {
	u, err := url.Parse(endpoint)
	if err != nil || u.Scheme != "https" || u.User != nil || u.Port() != "" || len(endpoint) > 1000 {
		return false
	}
	h := strings.ToLower(u.Hostname())
	for _, s := range services {
		if h == s || (s[0] == '.' && strings.HasSuffix(h, s)) {
			return true
		}
	}
	return false
}

func decode(s string) ([]byte, error) { return b64.DecodeString(strings.TrimRight(s, "=")) }

// ValidKeys reports whether the browser's keys are usable.
func ValidKeys(p256dh, auth string) bool {
	p, e1 := decode(p256dh)
	a, e2 := decode(auth)
	if e1 != nil || e2 != nil || len(a) != 16 {
		return false
	}
	_, err := ecdh.P256().NewPublicKey(p)
	return err == nil
}

func encrypt(msg []byte, p256dh, auth string, mine *ecdh.PrivateKey, salt []byte) ([]byte, error) {
	theirs, err := decode(p256dh)
	if err != nil {
		return nil, err
	}
	secret, err := decode(auth)
	if err != nil {
		return nil, err
	}
	pub, err := ecdh.P256().NewPublicKey(theirs)
	if err != nil {
		return nil, err
	}
	shared, err := mine.ECDH(pub)
	if err != nil {
		return nil, err
	}
	my := mine.PublicKey().Bytes()
	ikm, err := hkdf.Key(sha256.New, shared, secret, "WebPush: info\x00"+string(theirs)+string(my), 32)
	if err != nil {
		return nil, err
	}
	key, err := hkdf.Key(sha256.New, ikm, salt, "Content-Encoding: aes128gcm\x00", 16)
	if err != nil {
		return nil, err
	}
	nonce, err := hkdf.Key(sha256.New, ikm, salt, "Content-Encoding: nonce\x00", 12)
	if err != nil {
		return nil, err
	}
	blk, err := aes.NewCipher(key)
	if err != nil {
		return nil, err
	}
	g, err := cipher.NewGCM(blk)
	if err != nil {
		return nil, err
	}
	out := append([]byte{}, salt...)
	out = binary.BigEndian.AppendUint32(out, 4096)
	out = append(out, byte(len(my)))
	out = append(out, my...)
	return g.Seal(out, nonce, append(append([]byte{}, msg...), 2), nil), nil
}

func (k *Key) token(endpoint, subject string, now time.Time) (string, error) {
	u, err := url.Parse(endpoint)
	if err != nil {
		return "", err
	}
	claims, _ := json.Marshal(map[string]any{"aud": u.Scheme + "://" + u.Host, "exp": now.Add(12 * time.Hour).Unix(), "sub": subject})
	t := b64.EncodeToString([]byte(`{"typ":"JWT","alg":"ES256"}`)) + "." + b64.EncodeToString(claims)
	h := sha256.Sum256([]byte(t))
	r, s, err := ecdsa.Sign(rand.Reader, k.priv, h[:])
	if err != nil {
		return "", err
	}
	sig := make([]byte, 64)
	r.FillBytes(sig[:32])
	s.FillBytes(sig[32:])
	return t + "." + b64.EncodeToString(sig), nil
}

var client = &http.Client{Timeout: 15 * time.Second, CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}

// Send delivers msg. gone means the browser has unsubscribed for good.
func (k *Key) Send(ctx context.Context, endpoint, p256dh, auth, subject string, msg []byte) (gone bool, err error) {
	if !Allowed(endpoint) {
		return true, errors.New("not a push service")
	}
	return k.send(ctx, client, endpoint, p256dh, auth, subject, msg)
}

func (k *Key) send(ctx context.Context, c *http.Client, endpoint, p256dh, auth, subject string, msg []byte) (bool, error) {
	mine, err := ecdh.P256().GenerateKey(rand.Reader)
	if err != nil {
		return false, err
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	body, err := encrypt(msg, p256dh, auth, mine, salt)
	if err != nil {
		return true, err
	}
	tok, err := k.token(endpoint, subject, time.Now())
	if err != nil {
		return false, err
	}
	req, err := http.NewRequestWithContext(ctx, "POST", endpoint, bytes.NewReader(body))
	if err != nil {
		return true, err
	}
	req.Header.Set("Content-Encoding", "aes128gcm")
	req.Header.Set("Content-Type", "application/octet-stream")
	req.Header.Set("TTL", "3600")
	req.Header.Set("Urgency", "normal")
	req.Header.Set("Authorization", "vapid t="+tok+", k="+k.Public)
	r, err := c.Do(req)
	if err != nil {
		return false, err
	}
	defer r.Body.Close()
	io.Copy(io.Discard, io.LimitReader(r.Body, 4096))
	if r.StatusCode == 404 || r.StatusCode == 410 {
		return true, nil
	}
	if r.StatusCode >= 300 {
		return false, fmt.Errorf("push service answered %s", r.Status)
	}
	return false, nil
}
