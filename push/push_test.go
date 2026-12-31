package push

import (
	"context"
	"crypto/ecdh"
	"crypto/ecdsa"
	"crypto/sha256"
	"io"
	"math/big"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"testing"
)

// The worked example from RFC 8291, appendix A.
const (
	uaPub  = "BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4"
	uaAuth = "BTBZMqHH6r4Tts7J_aSIgg"
	want   = "DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN"
)

func TestMatchesTheStandard(t *testing.T) {
	d, _ := decode("yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw")
	k, err := ecdh.P256().NewPrivateKey(d)
	if err != nil {
		t.Fatal(err)
	}
	salt, _ := decode("DGv6ra1nlYgDCS1FRnbzlw")
	got, err := encrypt([]byte("When I grow up, I want to be a watermelon"), uaPub, uaAuth, k, salt)
	if err != nil || b64.EncodeToString(got) != want {
		t.Fatalf("%v\n%s", err, b64.EncodeToString(got))
	}
}

func TestSendAndToken(t *testing.T) {
	p := filepath.Join(t.TempDir(), "k.pem")
	k, err := LoadKey(p)
	if err != nil {
		t.Fatal(err)
	}
	if again, _ := LoadKey(p); again.Public != k.Public {
		t.Fatal("key changed")
	}
	code := 201
	s := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		b, _ := io.ReadAll(r.Body)
		a := strings.TrimPrefix(r.Header.Get("Authorization"), "vapid t=")
		tok, key, _ := strings.Cut(a, ", k=")
		i := strings.LastIndex(tok, ".")
		sig, _ := decode(tok[i+1:])
		h := sha256.Sum256([]byte(tok[:i]))
		if key != k.Public || len(sig) != 64 || !ecdsa.Verify(&k.priv.PublicKey, h[:], new(big.Int).SetBytes(sig[:32]), new(big.Int).SetBytes(sig[32:])) || len(b) < 100 {
			t.Error("bad request")
		}
		w.WriteHeader(code)
	}))
	defer s.Close()
	if gone, err := k.send(context.Background(), s.Client(), s.URL, uaPub, uaAuth, "https://x.example", []byte("hi")); gone || err != nil {
		t.Fatal(gone, err)
	}
	code = 410
	if gone, _ := k.send(context.Background(), s.Client(), s.URL, uaPub, uaAuth, "https://x.example", []byte("hi")); !gone {
		t.Fatal("should be gone")
	}
}

func TestOnlyPushServices(t *testing.T) {
	for _, u := range []string{"https://fcm.googleapis.com/fcm/send/abc", "https://updates.push.services.mozilla.com/wpush/v2/x", "https://web.push.apple.com/x", "https://wns2-by3p.notify.windows.com/w/?token=x"} {
		if !Allowed(u) {
			t.Error("refused", u)
		}
	}
	for _, u := range []string{"http://fcm.googleapis.com/x", "https://localhost/x", "https://127.0.0.1/", "https://evil.example/fcm.googleapis.com", "https://fcm.googleapis.com.evil.example/", "https://fcm.googleapis.com:22/", "https://a@fcm.googleapis.com/", "https://xnotify.windows.com/", ""} {
		if Allowed(u) {
			t.Error("allowed", u)
		}
	}
}
