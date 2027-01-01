package town

import (
	"encoding/json"
	"os"
	"testing"
)

// BUILDINGS=file go test ./town -run Dump writes every ready-made building,
// for web/test/walk.mjs.
func TestDump(t *testing.T) {
	f := os.Getenv("BUILDINGS")
	if f == "" {
		t.Skip("needs BUILDINGS")
	}
	var l [][]Piece
	for i := 0; i < Styles; i++ {
		l = append(l, building(i))
	}
	b, _ := json.Marshal(l)
	if err := os.WriteFile(f, b, 0o644); err != nil {
		t.Fatal(err)
	}
}
