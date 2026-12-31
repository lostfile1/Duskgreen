package main

import (
	"archive/tar"
	"compress/gzip"
	"encoding/json"
	"fmt"
	"io/fs"
	"log"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"time"
)

// disk keeps each home, person and the town in its own JSON file. A write goes
// to a temporary file, is forced to disk, then swapped in, and the previous
// copy is kept beside it. Pulling the plug at any moment loses seconds, not homes.
type disk struct{ dir string }

func (d disk) Load() (map[string][]byte, error) {
	out := map[string][]byte{}
	for _, sub := range []string{"", "people", "homes", "clubs"} {
		if err := os.MkdirAll(filepath.Join(d.dir, sub), 0o700); err != nil {
			return nil, err
		}
		es, err := os.ReadDir(filepath.Join(d.dir, sub))
		if err != nil {
			return nil, err
		}
		for _, e := range es {
			base := strings.TrimSuffix(e.Name(), ".bak")
			if e.IsDir() || !strings.HasSuffix(base, ".json") {
				continue
			}
			name := base
			if sub != "" {
				name = sub + "/" + base
			}
			if out[name] != nil {
				continue
			}
			path := filepath.Join(d.dir, sub, base)
			b, err := os.ReadFile(path)
			if err != nil || !json.Valid(b) {
				bak, err2 := os.ReadFile(path + ".bak")
				if err2 != nil || !json.Valid(bak) {
					return nil, fmt.Errorf("%s cannot be read and has no good spare; restore it from the backups folder", path)
				}
				log.Printf("%s was damaged; using the previous copy", path)
				b = bak
			}
			out[name] = b
		}
	}
	return out, nil
}

func (d disk) Save(put map[string][]byte, del []string) error {
	for name, b := range put {
		p := filepath.Join(d.dir, filepath.FromSlash(name))
		f, err := os.OpenFile(p+".tmp", os.O_CREATE|os.O_TRUNC|os.O_WRONLY, 0o600)
		if err != nil {
			return err
		}
		_, err = f.Write(b)
		if err == nil {
			err = f.Sync()
		}
		if e := f.Close(); err == nil {
			err = e
		}
		if err != nil {
			os.Remove(p + ".tmp")
			return err
		}
		os.Remove(p + ".bak")
		os.Link(p, p+".bak") // best effort: some filesystems have no links
		if err := os.Rename(p+".tmp", p); err != nil {
			return err
		}
	}
	for _, name := range del {
		p := filepath.Join(d.dir, filepath.FromSlash(name))
		os.Remove(p + ".bak")
		if err := os.Remove(p); err != nil && !os.IsNotExist(err) {
			return err
		}
	}
	for _, sub := range []string{"", "people", "homes", "clubs"} {
		if f, err := os.Open(filepath.Join(d.dir, sub)); err == nil {
			f.Sync()
			f.Close()
		}
	}
	return nil
}

// backup makes one archive a day and keeps the last seven.
func (d disk) backup(now time.Time) error {
	dir := filepath.Join(d.dir, "backups")
	if err := os.MkdirAll(dir, 0o700); err != nil {
		return err
	}
	path := filepath.Join(dir, now.Format("2006-01-02")+".tar.gz")
	if _, err := os.Stat(path); err == nil {
		return nil
	}
	f, err := os.CreateTemp(dir, "making-*")
	if err != nil {
		return err
	}
	defer os.Remove(f.Name())
	z := gzip.NewWriter(f)
	t := tar.NewWriter(z)
	err = filepath.WalkDir(d.dir, func(p string, e fs.DirEntry, err error) error {
		if err != nil || e.IsDir() || !strings.HasSuffix(p, ".json") {
			return nil
		}
		b, err := os.ReadFile(p)
		if err != nil {
			return nil // removed meanwhile
		}
		rel, _ := filepath.Rel(d.dir, p)
		if err := t.WriteHeader(&tar.Header{Name: filepath.ToSlash(rel), Mode: 0o600, Size: int64(len(b)), ModTime: now}); err != nil {
			return err
		}
		_, err = t.Write(b)
		return err
	})
	for _, c := range []func() error{t.Close, z.Close, f.Sync, f.Close} {
		if e := c(); err == nil {
			err = e
		}
	}
	if err != nil {
		return err
	}
	if err := os.Rename(f.Name(), path); err != nil {
		return err
	}
	old, _ := filepath.Glob(filepath.Join(dir, "*.tar.gz"))
	sort.Strings(old)
	for len(old) > 7 {
		os.Remove(old[0])
		old = old[1:]
	}
	return nil
}
