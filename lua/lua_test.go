package lua

import (
	"math/rand"
	"os"
	"strings"
	"testing"
	"time"
)

func run(src string, lim Limits) (string, error, *VM) {
	var b strings.Builder
	vm := New(lim, func(s string) { b.WriteString(s + "\n") })
	err := vm.Run(src)
	return b.String(), err, vm
}

var roomy = Limits{Steps: 1 << 20, Alloc: 8 << 20, Live: 8 << 20, Depth: 100}

// The expected output came from an independent Lua (fengari, Lua 5.3).
func TestAgreesWithRealLua(t *testing.T) {
	for _, f := range []string{"basics", "library", "meta"} {
		src, _ := os.ReadFile("testdata/" + f + ".lua")
		want, err := os.ReadFile("testdata/" + f + ".out")
		if err != nil {
			t.Fatal(err)
		}
		got, err, _ := run(string(src), roomy)
		if err != nil {
			t.Errorf("%s: %v", f, err)
		}
		g, w := strings.Split(got, "\n"), strings.Split(strings.ReplaceAll(string(want), "\r", ""), "\n")
		for i := 0; i < max(len(g), len(w)); i++ {
			a, b := "(nothing)", "(nothing)"
			if i < len(g) {
				a = g[i]
			}
			if i < len(w) {
				b = w[i]
			}
			if a != b {
				t.Errorf("%s output line %d:\n got  %s\n want %s", f, i+1, a, b)
			}
		}
	}
}

// Where the reference prints numbers its own way, these are what C Lua gives (and whole
// numbers up to 1e15 in full).
func TestNumbersPrintLikeC(t *testing.T) {
	got, err, _ := run(`print(1e15, 1e14 + 0.5, 1e20, 123456789012345, -1e-5) print(string.format("%e|%g|%g|%.3g|%10.2e", 12345.678, 1e20, 123456789, 0.00012345, 5))`, Default)
	if want := "1e+15 1e+14 1e+20 123456789012345 -1e-05\n1.234568e+04|1e+20|1.23457e+08|0.000123|  5.00e+00\n"; got != want || err != nil {
		t.Errorf("%v\n got  %s want %s", err, got, want)
	}
}

// Each of these tries to eat a server.
var hostile = []string{
	`while true do end`,
	`local function f() return f() end f()`,
	`local function f() f() end f()`,
	`local s = "x" while true do s = s .. s end`,
	`("x"):rep(1e9)`,
	`("x"):rep(65536, ("y"):rep(65536))`,
	`local t = {} for i = 1, 1e9 do t[i] = i end`,
	`local t = {} while true do t[#t+1] = ("x"):rep(60000) end`,
	`local t = {} while true do t = {t} end`,
	`local t = setmetatable({}, {}) getmetatable(t).__index = function(t, k) return t[k .. "a"] end return t.x`,
	`local t = {} setmetatable(t, {__index = t}) return t.x`,
	`(("a"):rep(5000)):find(("a?"):rep(5000) .. ("a"):rep(5000))`,
	`(("a"):rep(2000) .. "b"):match("(.-)(.-)(.-)(.-)(.-)c")`,
	`pcall(function() while true do end end) while true do pcall(error) end`,
	`table.sort((function() local t = {} for i = 1, 3000 do t[i] = i end return t end)(), function() while true do end end)`,
	`local t = {3, 2, 1, 5, 4} table.sort(t, function(a, b) t[1] = nil return true end)`,
	`string.format("%99999d", 1)`,
	`string.format("%99.99f", 1e308)`,
	`local s = ("%99d"):rep(2000) string.format(s, table.unpack({}))`,
	`for i = 1, math.huge do end`,
	`for i = 1, 2, 1e-300 do end`,
	`local t = {} t[0/0] = 1`,
	`local t = {} t[nil] = 1`,
	`table.unpack({}, 1, 1e9)`,
	`table.concat({}, "x", 1, 1e9)`,
	`string.char(1e99)`,
	`math.random(-1e300, 1e300)`,
	`math.random(0)`,
	`("x"):sub(-1e300, 1e300):byte(1, 1e300)`,
	`string.gsub(("a"):rep(60000), "a", ("b"):rep(60000))`,
	`string.gsub("abc", "(", "x")`, `string.gsub("abc", "%", "x")`, `string.gsub("abc", "[a", "x")`, `("x"):find("%g(")`, `("abc"):match("%1")`, `("a"):match("%f")`, `("a"):match("%b")`,
	`local co = setmetatable({}, {__tostring = function(s) return tostring(s) end}) print(co)`,
	`error(setmetatable({}, {__tostring = function() error("x") end}))`,
	`next({}, "nope")`,
	`local t = {1,2,3} for k in pairs(t) do t[k .. "x"] = 1 end`,
	`return #setmetatable({}, {__len = function(t) return #t end})`,
	`local a = {} a.a = a print(a) return a == a`,
	strings.Repeat("(", 5000), strings.Repeat("{", 5000), "return " + strings.Repeat("-", 5000) + "1", "return " + strings.Repeat("not ", 3000) + "1",
	"return 1" + strings.Repeat("..1", 3000), "x = " + strings.Repeat("function() return ", 500), strings.Repeat("do ", 5000), "local " + strings.Repeat("a,", 9000) + "a", "f" + strings.Repeat("()", 5000), "--[[", "[==[", `"abc`, `"\999"`, "\x00\xff", "a.b.c = = 1", "x = 5 5", "for", "end", "return return",
}

func TestHostileProgramsStop(t *testing.T) {
	for _, src := range hostile {
		start := time.Now()
		_, _, vm := run(src, Default)
		if d := time.Since(start); d > 150*time.Millisecond {
			t.Errorf("took %v: %.80s", d, src)
		}
		if n := vm.live(); n > Default.Live+Default.Alloc {
			t.Errorf("left %d bytes: %.80s", n, src)
		}
	}
}

func TestHoldingOnToMemoryIsCaught(t *testing.T) {
	vm := New(Default, nil)
	if err := vm.Run(`local keep = {} function grow() keep[#keep+1] = ("x"):rep(20000) end`); err != nil {
		t.Fatal(err)
	}
	for i := 0; i < 1000; i++ {
		if _, err := vm.Call(vm.G.Get("grow")); err != nil {
			if n := vm.live(); n > 2*Default.Live {
				t.Fatal("too late", n)
			}
			return
		}
	}
	t.Fatal("never stopped")
}

func TestChurnIsFine(t *testing.T) { // making and dropping things for ever must not count against you
	vm := New(Default, nil)
	vm.Run(`n = 0 function tick() local t = {} for i = 1, 200 do t[i] = "item " .. i end n = n + #t end`)
	for i := 0; i < 3000; i++ {
		if _, err := vm.Call(vm.G.Get("tick")); err != nil {
			t.Fatal(i, err)
		}
	}
	if vm.G.Get("n") != 600000.0 {
		t.Fatal(vm.G.Get("n"))
	}
}

func TestMistakesAreExplained(t *testing.T) {
	for src, want := range map[string]string{
		"x = 1\nif x == 1 the":     "line 2",
		"local a\nprint(a.b)":      "line 2: tried to get .b from a nil value",
		"foo()":                    "there is no function called foo",
		"door.open()":              "door is nil",
		"x = 1 + nil":              "maths on a nil value",
		"if a != b then end":       "~=",
		"while true do end":        "never ends",
		"for x in {1,2} do end":    "pairs(yourtable)",
		"print('hi)":               "closing quote",
		"function f()\nprint(1)":   "close the function on line 1",
		"error('mine')":            "line 1: mine",
		"local s = 'a' .. {}":      "tostring()",
		"local t = {} t.x.y = 1":   "nil value",
		"string.format('%d', 1.5)": "math.floor",
		"local x = 5 x()":          "tried to call a number value",
		"a = {} a:go()":            ":go()",
		"return 1 print(2)":        "last thing",
		"break":                    "inside a loop",
	} {
		_, err, _ := run(src, Default)
		if err == nil || !strings.Contains(err.Error(), want) {
			t.Errorf("%q gave %v, want %q", src, err, want)
		}
	}
}

func FuzzRun(f *testing.F) {
	for _, s := range hostile {
		if len(s) < 300 {
			f.Add(s)
		}
	}
	for _, n := range []string{"basics", "library", "meta"} {
		b, _ := os.ReadFile("testdata/" + n + ".lua")
		for _, l := range strings.Split(string(b), "\n") {
			f.Add(l)
		}
	}
	f.Fuzz(func(t *testing.T, src string) {
		if len(src) > 8192 {
			return
		}
		start := time.Now()
		_, err, vm := run(src, Default)
		if err != nil && strings.Contains(err.Error(), "went wrong inside the computer") || err != nil && strings.Contains(err.Error(), "could not be read") {
			t.Fatal(err)
		}
		if time.Since(start) > 2*time.Second {
			t.Fatal("too slow")
		}
		_ = vm
	})
}

// Shuffled bits of real programs reach places tidy ones do not.
func TestScrambled(t *testing.T) {
	var words []string
	for _, n := range []string{"basics", "library", "meta"} {
		b, _ := os.ReadFile("testdata/" + n + ".lua")
		words = append(words, strings.Fields(string(b))...)
	}
	r := rand.New(rand.NewSource(3))
	for i := 0; i < 20000; i++ {
		var p []string
		for j := r.Intn(14); j >= 0; j-- {
			k := r.Intn(len(words))
			p = append(p, words[k:min(len(words), k+1+r.Intn(6))]...)
		}
		_, err, _ := run(strings.Join(p, " "), Default)
		if err != nil && strings.Contains(err.Error(), "went wrong inside") || err != nil && strings.Contains(err.Error(), "could not be read") {
			t.Fatalf("%v\n%s", err, strings.Join(p, " "))
		}
	}
}

func BenchmarkSteps(b *testing.B) {
	for i := 0; i < b.N; i++ {
		run(`local n = 0 for i = 1, 100000 do n = (n + i * 3) % 1000 end`, Default)
	}
}
