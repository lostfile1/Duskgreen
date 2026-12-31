//go:build windows

package main

import (
	"os"
	"path/filepath"
)

// Windows will not remove a file another process has open, which is enough.
func lock(dir string) (*os.File, error) {
	p := filepath.Join(dir, "lock")
	if err := os.Remove(p); err != nil && !os.IsNotExist(err) {
		return nil, err
	}
	return os.OpenFile(p, os.O_CREATE|os.O_RDWR, 0o600)
}
