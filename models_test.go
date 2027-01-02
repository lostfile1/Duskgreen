package main

import (
	"bytes"
	"encoding/binary"
	"os"
	"strings"
	"testing"
)

// glb wraps a glTF description and some bytes the way a .glb or .vrm file does.
func glb(json string, bin int) []byte {
	for len(json)%4 != 0 {
		json += " "
	}
	var b bytes.Buffer
	n := 12 + 8 + len(json)
	if bin > 0 {
		n += 8 + bin
	}
	b.WriteString("glTF")
	binary.Write(&b, binary.LittleEndian, []uint32{2, uint32(n), uint32(len(json))})
	b.WriteString("JSON" + json)
	if bin > 0 {
		binary.Write(&b, binary.LittleEndian, uint32(bin))
		b.WriteString("BIN\x00")
		b.Write(make([]byte, bin))
	}
	return b.Bytes()
}

const triangle = `{"asset":{"version":"2.0"},"buffers":[{"byteLength":36}],"bufferViews":[{"buffer":0,"byteLength":36}],"accessors":[{"bufferView":0,"componentType":5126,"count":3,"type":"VEC3"}],"meshes":[{"primitives":[{"attributes":{"POSITION":0}}]}],"nodes":[{"mesh":0}],"scenes":[{"nodes":[0]}]}`

func TestCheckModel(t *testing.T) {
	if why := checkModel(glb(triangle, 36)); why != "" {
		t.Fatal(why)
	}
	for name, file := range map[string][]byte{
		"empty":       nil,
		"a web page":  []byte("<!DOCTYPE html><script>alert(1)</script>" + strings.Repeat(" ", 40)),
		"cut short":   glb(triangle, 36)[:60],
		"wrong size":  append(glb(triangle, 36), 0),
		"not json":    glb(`{"asset":`, 0),
		"no mesh":     glb(`{"asset":{"version":"2.0"}}`, 0),
		"far buffer":  glb(strings.Replace(triangle, `{"byteLength":36}`, `{"byteLength":36,"uri":"https://elsewhere.example/a.bin"}`, 1), 36),
		"far picture": glb(strings.Replace(triangle, `"nodes":[{`, `"images":[{"uri":"//elsewhere.example/track.png"}],"nodes":[{`, 1), 36),
		"file beside": glb(strings.Replace(triangle, `"nodes":[{`, `"images":[{"uri":"skin.png"}],"nodes":[{`, 1), 36),
		"basis":       glb(strings.Replace(triangle, `"nodes":[{`, `"extensionsRequired":["KHR_texture_basisu"],"nodes":[{`, 1), 36),
		"too heavy":   glb(strings.Replace(triangle, `"count":3`, `"count":3000000`, 1), 36),
		"bad index":   glb(strings.Replace(triangle, `"POSITION":0`, `"POSITION":7`, 1), 36),
		"huge json":   glb(`{"x":"`+strings.Repeat("a", maxModelJSON)+`"}`, 0),
	} {
		if checkModel(file) == "" {
			t.Error("kept a file that is ", name)
		}
	}
	if why := checkModel(glb(strings.Replace(triangle, `"nodes":[{`, `"images":[{"uri":"data:image/png;base64,AAAA"}],"nodes":[{`, 1), 36)); why != "" {
		t.Fatal("a picture inside the file is fine: ", why)
	}
	if len(modelName([]byte("x"))) != 64 {
		t.Fatal("name")
	}
}

func FuzzCheckModel(f *testing.F) {
	f.Add(glb(triangle, 36))
	f.Add(glb(`{"meshes":[{"primitives":[{"indices":-1}]}]}`, 0))
	f.Fuzz(func(t *testing.T, b []byte) { checkModel(b) })
}

// Models squeezed with Draco or Meshopt are taken; the test files were made
// from web/test/tiny.mjs's pyramid with gltf-transform.
func TestCompressedModels(t *testing.T) {
	for _, n := range []string{"draco", "meshopt"} {
		b, err := os.ReadFile("web/test/" + n + ".glb")
		if err != nil {
			t.Fatal(err)
		}
		if why := checkModel(b); why != "" {
			t.Fatal(n, "refused:", why)
		}
	}
}
