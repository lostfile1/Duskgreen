package main

import (
	"context"
	"crypto/sha512"
	"encoding/binary"
	"encoding/hex"
	"encoding/json"
	"io"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"sync/atomic"
	"time"
)

// People's own models are files in the data folder, named by their hash. A
// file is checked before it is kept: it has to be one self-contained GLB or
// VRM that loads nothing from anywhere else, so that looking at someone can
// never make a browser fetch from a stranger's computer.

const (
	maxTriangles = 150000
	maxModelJSON = 8 << 20
)

// modelName is the first half of a file's SHA-512, in hex. (Browsers on plain
// http have no SHA-256 of their own, but the page already carries SHA-512.)
func modelName(b []byte) string { h := sha512.Sum512(b); return hex.EncodeToString(h[:32]) }

// checkModel says what is wrong with a file, in words for the person who sent
// it, or "" if it can be kept.
func checkModel(b []byte) string {
	if len(b) < 28 || string(b[:4]) != "glTF" || binary.LittleEndian.Uint32(b[4:]) != 2 || int(binary.LittleEndian.Uint32(b[8:])) != len(b) {
		return "That is not a GLB or VRM file."
	}
	n := int(binary.LittleEndian.Uint32(b[12:]))
	if string(b[16:20]) != "JSON" || n > maxModelJSON || 20+n > len(b) {
		return "That is not a GLB or VRM file."
	}
	var g struct {
		Buffers, Images []struct {
			URI string `json:"uri"`
		}
		ExtensionsRequired []string
		Nodes              []json.RawMessage
		Accessors          []struct{ Count int }
		Meshes             []struct {
			Primitives []struct {
				Indices    *int
				Mode       *int
				Attributes map[string]int
			}
		}
	}
	if json.Unmarshal(b[20:20+n], &g) != nil {
		return "That is not a GLB or VRM file."
	}
	for _, l := range [][]struct {
		URI string `json:"uri"`
	}{g.Buffers, g.Images} {
		for _, x := range l {
			if x.URI != "" && !strings.HasPrefix(x.URI, "data:") {
				return "That model loads parts from other files. Save it as a single GLB or VRM file."
			}
		}
	}
	for _, e := range g.ExtensionsRequired {
		switch e {
		case "KHR_draco_mesh_compression", "EXT_meshopt_compression", "KHR_texture_basisu":
			return "That model is compressed in a way this town cannot open. Save it without Draco, Meshopt or Basis compression."
		}
	}
	tris := 0
	for _, m := range g.Meshes {
		for _, p := range m.Primitives {
			if p.Mode != nil && *p.Mode != 4 {
				continue
			}
			a := p.Attributes["POSITION"]
			if p.Indices != nil {
				a = *p.Indices
			}
			if a < 0 || a >= len(g.Accessors) {
				return "That is not a GLB or VRM file."
			}
			tris += g.Accessors[a].Count / 3
		}
	}
	if tris == 0 {
		return "That model has nothing in it to show."
	}
	if tris > maxTriangles || len(g.Nodes) > 4000 {
		return "That model is too detailed: more than 150,000 triangles. A lighter version will work."
	}
	return ""
}

func (s *server) models(ctx context.Context, mux *http.ServeMux, dir string, mb, spaceMB int) error {
	if err := os.MkdirAll(dir, 0o700); err != nil {
		return err
	}
	file := func(hash string) string { return filepath.Join(dir, hash+".glb") }
	var used atomic.Int64
	count := func() {
		var n int64
		es, _ := os.ReadDir(dir)
		for _, e := range es {
			if i, err := e.Info(); err == nil {
				n += i.Size()
			}
		}
		used.Store(n)
	}
	count()
	s.t.ModelMax = mb << 20
	s.t.HasModel = func(hash string) bool { _, err := os.Stat(file(hash)); return err == nil }
	busy := make(chan struct{}, 4)
	bad := func(w http.ResponseWriter, code int, why string) {
		w.Header().Set("Content-Type", "text/plain; charset=utf-8")
		w.WriteHeader(code)
		io.WriteString(w, why)
	}
	mux.HandleFunc("/model", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != "POST" {
			bad(w, http.StatusMethodNotAllowed, "")
			return
		}
		var who, hash string
		var size int
		var ok bool
		s.t.Wait(func() { who, hash, size, ok = s.t.TakeUpload(r.URL.Query().Get("t")) })
		if !ok {
			bad(w, http.StatusForbidden, "That took too long. Choose the file again.")
			return
		}
		select {
		case busy <- struct{}{}:
			defer func() { <-busy }()
		default:
			bad(w, http.StatusTooManyRequests, "Too many people are sending models right now. Try again in a minute.")
			return
		}
		if used.Load()+int64(size) > int64(spaceMB)<<20 {
			bad(w, http.StatusInsufficientStorage, "This town has no room left for models. The host can make some.")
			return
		}
		b, err := io.ReadAll(http.MaxBytesReader(w, r.Body, int64(size)))
		if err != nil || len(b) != size || modelName(b) != hash {
			bad(w, http.StatusBadRequest, "The file did not arrive whole. Try again.")
			return
		}
		if why := checkModel(b); why != "" {
			bad(w, http.StatusUnprocessableEntity, why)
			return
		}
		tmp := file(hash) + ".part"
		if err := os.WriteFile(tmp, b, 0o600); err == nil {
			err = os.Rename(tmp, file(hash))
		}
		if err != nil {
			log.Printf("models: %v", err)
			bad(w, http.StatusInternalServerError, "The town could not keep the file.")
			return
		}
		used.Add(int64(size))
		s.t.Wait(func() { s.t.SetModel(who, hash) })
		w.WriteHeader(http.StatusNoContent)
	})
	mux.HandleFunc("/model/", func(w http.ResponseWriter, r *http.Request) {
		hash := strings.TrimPrefix(r.URL.Path, "/model/")
		if (r.Method != "GET" && r.Method != "HEAD") || len(hash) != 64 || strings.Trim(hash, "0123456789abcdef") != "" {
			http.NotFound(w, r)
			return
		}
		f, err := os.Open(file(hash))
		if err != nil {
			http.NotFound(w, r)
			return
		}
		defer f.Close()
		h := w.Header() // a file from a stranger: only ever data, never a page
		h.Set("Content-Type", "model/gltf-binary")
		h.Set("X-Content-Type-Options", "nosniff")
		h.Set("Content-Disposition", "attachment")
		h.Set("Content-Security-Policy", "default-src 'none'; sandbox")
		h.Set("Cross-Origin-Resource-Policy", "same-origin")
		h.Set("Cache-Control", "public, max-age=31536000, immutable")
		http.ServeContent(w, r, "", time.Time{}, f)
	})
	go func() { // files nobody wears any more go after a day
		for {
			select {
			case <-time.After(time.Hour):
			case <-ctx.Done():
				return
			}
			var in map[string]bool
			s.t.Wait(func() { in = s.t.ModelsInUse() })
			es, _ := os.ReadDir(dir)
			for _, e := range es {
				i, err := e.Info()
				if err == nil && in != nil && !in[strings.TrimSuffix(e.Name(), ".glb")] && time.Since(i.ModTime()) > 24*time.Hour {
					os.Remove(filepath.Join(dir, e.Name()))
				}
			}
			count()
		}
	}()
	return nil
}
