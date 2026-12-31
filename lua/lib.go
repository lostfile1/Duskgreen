package lua

import (
	"fmt"
	"math"
	"math/rand/v2"
	"sort"
	"strings"
)

// New makes a machine with the standard functions that are safe to share.
func New(lim Limits, print func(string)) *VM {
	vm := &VM{G: &Table{}, Lim: lim, Print: print, Keep: &Table{}}
	vm.base()
	return vm
}

// Def adds a host function.
func (vm *VM) Def(name string, f func(vm *VM, a []Value) []Value) { vm.G.Set(name, &Go{name, f}) }

func arg(a []Value, i int) Value {
	if i < len(a) {
		return a[i]
	}
	return nil
}

// ArgStr, ArgNum and ArgFunc read an argument or explain what was wrong.
func (vm *VM) ArgStr(name string, a []Value, i int) string {
	if s, ok := concatable(arg(a, i)); ok {
		return s
	}
	vm.throw("%s needs text as its %s value, not %s", name, nth(i), TypeOf(arg(a, i)))
	return ""
}
func (vm *VM) ArgNum(name string, a []Value, i int) float64 {
	if f, ok := toNum(arg(a, i)); ok {
		return f
	}
	vm.throw("%s needs a number as its %s value, not %s", name, nth(i), TypeOf(arg(a, i)))
	return 0
}
func (vm *VM) OptNum(name string, a []Value, i int, d float64) float64 {
	if arg(a, i) == nil {
		return d
	}
	return vm.ArgNum(name, a, i)
}
func (vm *VM) ArgFunc(name string, a []Value, i int) Value {
	switch f := arg(a, i).(type) {
	case *Func, *Go:
		return f
	}
	vm.throw("%s needs a function as its %s value, not %s", name, nth(i), TypeOf(arg(a, i)))
	return nil
}
func (vm *VM) ArgTable(name string, a []Value, i int) *Table {
	t, ok := arg(a, i).(*Table)
	if !ok {
		vm.throw("%s needs a table as its %s value, not %s", name, nth(i), TypeOf(arg(a, i)))
	}
	return t
}

func nth(i int) string {
	return []string{"first", "second", "third", "fourth", "fifth", "sixth"}[min(i, 5)]
}

// toInt keeps wild numbers from turning into something surprising.
func toInt(f float64) int {
	switch {
	case f != f:
		return 0
	case f > 1<<40:
		return 1 << 40
	case f < -(1 << 40):
		return -(1 << 40)
	}
	return int(math.Floor(f))
}

func one(v Value) []Value { return []Value{v} }

func (vm *VM) base() {
	vm.Def("print", func(vm *VM, a []Value) []Value {
		var b strings.Builder
		for i, v := range a {
			if i > 0 {
				b.WriteByte(' ')
			}
			x := vm.ToString(v)
			b.WriteString(x[:min(len(x), 1000)])
			vm.step(20)
			if b.Len() > 1000 {
				break
			}
		}
		if vm.Print != nil {
			vm.Print(vm.Str(b.String()))
		}
		return nil
	})
	vm.Def("tostring", func(vm *VM, a []Value) []Value { return one(vm.Str(vm.ToString(arg(a, 0)))) })
	vm.Def("tonumber", func(vm *VM, a []Value) []Value {
		if len(a) > 1 && a[1] != nil {
			base := toInt(vm.ArgNum("tonumber", a, 1))
			s := strings.ToLower(strings.TrimSpace(vm.ArgStr("tonumber", a, 0)))
			if base < 2 || base > 36 || s == "" || len(s) > 60 {
				return one(nil)
			}
			neg := strings.HasPrefix(s, "-")
			n := 0.0
			for _, c := range []byte(strings.TrimPrefix(s, "-")) {
				d := 99
				if isDg(c) {
					d = int(c - '0')
				} else if c >= 'a' && c <= 'z' {
					d = int(c-'a') + 10
				}
				if d >= base {
					return one(nil)
				}
				n = n*float64(base) + float64(d)
			}
			if neg {
				n = -n
			}
			return one(n)
		}
		if f, ok := toNum(arg(a, 0)); ok {
			return one(f)
		}
		return one(nil)
	})
	vm.Def("type", func(vm *VM, a []Value) []Value { return one(TypeOf(arg(a, 0))) })
	nextFn := &Go{"next", func(vm *VM, a []Value) []Value {
		vm.step(keyCost(arg(a, 1)))
		k, v, ok := vm.ArgTable("next", a, 0).Next(arg(a, 1))
		if !ok {
			vm.throw("the table was given new keys while going through it")
		}
		if k == nil {
			return one(nil)
		}
		return []Value{k, v}
	}}
	vm.G.Set("next", nextFn)
	vm.Def("pairs", func(vm *VM, a []Value) []Value { return []Value{nextFn, vm.ArgTable("pairs", a, 0), nil} })
	step := &Go{"ipairs", func(vm *VM, a []Value) []Value {
		i := a[1].(float64) + 1
		v := vm.index(a[0], i)
		if v == nil {
			return one(nil)
		}
		return []Value{i, v}
	}}
	vm.Def("ipairs", func(vm *VM, a []Value) []Value { return []Value{step, vm.ArgTable("ipairs", a, 0), 0.0} })
	vm.Def("select", func(vm *VM, a []Value) []Value {
		if arg(a, 0) == "#" {
			return one(float64(len(a) - 1))
		}
		n := toInt(vm.ArgNum("select", a, 0))
		if n < 0 {
			n = len(a) + n
		}
		if n < 1 {
			vm.throw("select counts from 1")
		}
		if n >= len(a) {
			return nil
		}
		return a[n:]
	})
	vm.Def("error", func(vm *VM, a []Value) []Value {
		v := arg(a, 0)
		if s, ok := v.(string); ok && vm.OptNum("error", a, 1, 1) != 0 {
			v = vm.Str(fmt.Sprintf("line %d: %s", vm.line, s))
		}
		panic(&Error{V: v, Line: vm.line})
	})
	vm.Def("assert", func(vm *VM, a []Value) []Value {
		if !truthy(arg(a, 0)) {
			if len(a) > 1 {
				panic(&Error{V: a[1], Line: vm.line})
			}
			vm.throw("an assert failed")
		}
		return a
	})
	vm.Def("pcall", func(vm *VM, a []Value) (r []Value) {
		if len(a) == 0 {
			vm.throw("pcall needs a function")
		}
		depth := vm.depth
		defer func() {
			if x := recover(); x != nil {
				e, ok := x.(*Error)
				if !ok || e.Fatal {
					panic(x)
				}
				vm.depth = depth
				r = []Value{false, e.V}
			}
		}()
		return append([]Value{true}, vm.call(a[0], a[1:])...)
	})
	vm.Def("setmetatable", func(vm *VM, a []Value) []Value {
		t := vm.ArgTable("setmetatable", a, 0)
		if arg(a, 1) == nil {
			t.meta = nil
		} else {
			t.meta = vm.ArgTable("setmetatable", a, 1)
		}
		return one(t)
	})
	vm.Def("getmetatable", func(vm *VM, a []Value) []Value {
		if t, ok := arg(a, 0).(*Table); ok && t.meta != nil {
			return one(t.meta)
		}
		return one(nil)
	})
	vm.Def("rawget", func(vm *VM, a []Value) []Value {
		vm.step(keyCost(arg(a, 1)))
		return one(vm.ArgTable("rawget", a, 0).Get(arg(a, 1)))
	})
	vm.Def("rawset", func(vm *VM, a []Value) []Value {
		vm.set(vm.ArgTable("rawset", a, 0), arg(a, 1), arg(a, 2))
		return a[:1]
	})
	vm.Def("rawequal", func(vm *VM, a []Value) []Value {
		vm.step(min(keyCost(arg(a, 0)), keyCost(arg(a, 1))))
		return one(arg(a, 0) == arg(a, 1))
	})
	unpack := func(vm *VM, a []Value) []Value {
		t := vm.ArgTable("unpack", a, 0)
		i, j := toInt(vm.OptNum("unpack", a, 1, 1)), toInt(vm.OptNum("unpack", a, 2, float64(t.Len())))
		if j-i >= 250 {
			vm.throw("unpack can give at most 250 values")
		}
		var r []Value
		for ; i <= j; i++ {
			r = append(r, t.Get(float64(i)))
		}
		vm.step(len(r))
		return r
	}
	vm.Def("unpack", unpack)
	vm.math()
	vm.table(unpack)
	vm.text()
}

func (vm *VM) lib(name string, fs map[string]func(vm *VM, a []Value) []Value) *Table {
	t := &Table{}
	names := make([]string, 0, len(fs))
	for k := range fs {
		names = append(names, k)
	}
	sort.Strings(names)
	for _, k := range names {
		t.Set(k, &Go{name + "." + k, fs[k]})
	}
	vm.G.Set(name, t)
	return t
}

type fns = map[string]func(vm *VM, a []Value) []Value

func (vm *VM) math() {
	m := fns{}
	for n, f := range map[string]func(float64) float64{"floor": math.Floor, "ceil": math.Ceil, "abs": math.Abs, "sqrt": math.Sqrt, "sin": math.Sin, "cos": math.Cos, "tan": math.Tan,
		"asin": math.Asin, "acos": math.Acos, "exp": math.Exp, "deg": func(x float64) float64 { return x * 180 / math.Pi }, "rad": func(x float64) float64 { return x * math.Pi / 180 }} {
		m[n] = func(vm *VM, a []Value) []Value { return one(f(vm.ArgNum("math."+n, a, 0))) }
	}
	m["atan"] = func(vm *VM, a []Value) []Value {
		return one(math.Atan2(vm.ArgNum("math.atan", a, 0), vm.OptNum("math.atan", a, 1, 1)))
	}
	m["atan2"] = m["atan"]
	m["log"] = func(vm *VM, a []Value) []Value {
		x := math.Log(vm.ArgNum("math.log", a, 0))
		if arg(a, 1) != nil {
			x /= math.Log(vm.ArgNum("math.log", a, 1))
		}
		return one(x)
	}
	m["pow"] = func(vm *VM, a []Value) []Value {
		return one(math.Pow(vm.ArgNum("math.pow", a, 0), vm.ArgNum("math.pow", a, 1)))
	}
	m["fmod"] = func(vm *VM, a []Value) []Value {
		return one(math.Mod(vm.ArgNum("math.fmod", a, 0), vm.ArgNum("math.fmod", a, 1)))
	}
	m["modf"] = func(vm *VM, a []Value) []Value {
		i, f := math.Modf(vm.ArgNum("math.modf", a, 0))
		return []Value{i, f}
	}
	pick := func(name string, better func(a, b float64) bool) func(vm *VM, a []Value) []Value {
		return func(vm *VM, a []Value) []Value {
			b := vm.ArgNum(name, a, 0)
			for i := 1; i < len(a); i++ {
				if x := vm.ArgNum(name, a, i); better(x, b) {
					b = x
				}
			}
			return one(b)
		}
	}
	m["max"] = pick("math.max", func(a, b float64) bool { return a > b })
	m["min"] = pick("math.min", func(a, b float64) bool { return a < b })
	m["random"] = func(vm *VM, a []Value) []Value {
		if len(a) == 0 {
			return one(rand.Float64())
		}
		lo, hi := 1, toInt(vm.ArgNum("math.random", a, 0))
		if len(a) > 1 {
			lo, hi = hi, toInt(vm.ArgNum("math.random", a, 1))
		}
		if hi < lo {
			vm.throw("math.random needs a range that goes up, not %d to %d", lo, hi)
		}
		return one(float64(lo + rand.IntN(hi-lo+1)))
	}
	m["randomseed"] = func(vm *VM, a []Value) []Value { return nil } // always random here
	t := vm.lib("math", m)
	t.Set("pi", math.Pi)
	t.Set("huge", math.Inf(1))
}

func (vm *VM) table(unpack func(vm *VM, a []Value) []Value) {
	vm.lib("table", fns{
		"unpack": unpack,
		"insert": func(vm *VM, a []Value) []Value {
			t := vm.ArgTable("table.insert", a, 0)
			n := t.Len()
			if len(a) < 3 {
				if arg(a, 1) == nil {
					vm.throw("table.insert was given nothing to insert")
				}
				vm.set(t, float64(n+1), a[1])
				return nil
			}
			i := toInt(vm.ArgNum("table.insert", a, 1))
			if i < 1 || i > n+1 {
				vm.throw("table.insert: place %d is outside the list", i)
			}
			if a[2] == nil {
				vm.throw("table.insert was given nothing to insert")
			}
			vm.step((n - i) >> 3)
			for j := n; j >= i; j-- {
				vm.set(t, float64(j+1), t.arr[j-1])
			}
			vm.set(t, float64(i), a[2])
			return nil
		},
		"remove": func(vm *VM, a []Value) []Value {
			t := vm.ArgTable("table.remove", a, 0)
			n := t.Len()
			if n == 0 {
				return one(nil)
			}
			i := toInt(vm.OptNum("table.remove", a, 1, float64(n)))
			if i < 1 || i > n {
				return one(nil)
			}
			v := t.arr[i-1]
			vm.step((n - i) >> 3)
			copy(t.arr[i-1:], t.arr[i:])
			t.Set(float64(n), nil)
			return one(v)
		},
		"concat": func(vm *VM, a []Value) []Value {
			t := vm.ArgTable("table.concat", a, 0)
			sep := ""
			if arg(a, 1) != nil {
				sep = vm.ArgStr("table.concat", a, 1)
			}
			i, j := toInt(vm.OptNum("table.concat", a, 2, 1)), toInt(vm.OptNum("table.concat", a, 3, float64(t.Len())))
			var b strings.Builder
			for k := i; k <= j; k++ {
				vm.step(1)
				s, ok := concatable(t.Get(float64(k)))
				if !ok {
					vm.throw("table.concat: item %d is %s, not text", k, TypeOf(t.Get(float64(k))))
				}
				if b.Len()+len(s)+len(sep) > 65536 {
					vm.fatal("a text cannot be longer than 65536 letters")
				}
				b.WriteString(s)
				if k < j {
					b.WriteString(sep)
				}
			}
			return one(vm.Str(b.String()))
		},
		"sort": func(vm *VM, a []Value) []Value {
			t := vm.ArgTable("table.sort", a, 0)
			vm.step(t.Len())
			var f Value
			if arg(a, 1) != nil {
				f = vm.ArgFunc("table.sort", a, 1)
			}
			// sort a copy: the comparing function is a stranger's and may change the table
			list := append([]Value(nil), t.arr...)
			vm.mem(16 * len(list))
			for _, v := range list {
				if v == nil {
					vm.throw("table.sort: the list has a gap in it")
				}
			}
			sort.SliceStable(list, func(i, j int) bool {
				vm.step(1)
				if f != nil {
					return truthy(first(vm.call(f, []Value{list[i], list[j]})))
				}
				return vm.binary("<", list[i], list[j]).(bool)
			})
			for i, v := range list {
				vm.set(t, float64(i+1), v)
			}
			return nil
		},
	})
}

func span(i, j, n int) (int, int) { // Lua's string positions to Go's
	if i < 0 {
		i = max(n+i+1, 1)
	} else if i == 0 {
		i = 1
	}
	if j < 0 {
		j = n + j + 1
	} else if j > n {
		j = n
	}
	if i > j {
		return 0, 0
	}
	return i - 1, j
}

func (vm *VM) text() {
	each := func(name string, f func(string) string) func(vm *VM, a []Value) []Value {
		return func(vm *VM, a []Value) []Value { return one(vm.Str(f(vm.ArgStr(name, a, 0)))) }
	}
	ascii := func(lo, hi byte, d int) func(string) string {
		return func(s string) string {
			b := []byte(s)
			for i, c := range b {
				if c >= lo && c <= hi {
					b[i] = byte(int(c) + d)
				}
			}
			return string(b)
		}
	}
	vm.strs = vm.lib("string", fns{
		"len":   func(vm *VM, a []Value) []Value { return one(float64(len(vm.ArgStr("string.len", a, 0)))) },
		"upper": each("string.upper", ascii('a', 'z', -32)),
		"lower": each("string.lower", ascii('A', 'Z', 32)),
		"reverse": each("string.reverse", func(s string) string {
			b := []byte(s)
			for i, j := 0, len(b)-1; i < j; i, j = i+1, j-1 {
				b[i], b[j] = b[j], b[i]
			}
			return string(b)
		}),
		"sub": func(vm *VM, a []Value) []Value {
			s := vm.ArgStr("string.sub", a, 0)
			i, j := span(toInt(vm.OptNum("string.sub", a, 1, 1)), toInt(vm.OptNum("string.sub", a, 2, -1)), len(s))
			return one(vm.Str(strings.Clone(s[i:j]))) // a copy, so a small piece never keeps a big text alive
		},
		"rep": func(vm *VM, a []Value) []Value {
			s, n := vm.ArgStr("string.rep", a, 0), max(0, toInt(vm.ArgNum("string.rep", a, 1)))
			sep := ""
			if arg(a, 2) != nil {
				sep = vm.ArgStr("string.rep", a, 2)
			}
			if n == 0 || len(s)+len(sep) == 0 {
				return one("")
			}
			if n > 65536 || (len(s)+len(sep))*n > 65536+len(sep) {
				vm.fatal("a text cannot be longer than 65536 letters")
			}
			return one(vm.Str(strings.TrimSuffix(strings.Repeat(s+sep, n), sep)))
		},
		"byte": func(vm *VM, a []Value) []Value {
			s := vm.ArgStr("string.byte", a, 0)
			i := toInt(vm.OptNum("string.byte", a, 1, 1))
			i, j := span(i, toInt(vm.OptNum("string.byte", a, 2, float64(i))), len(s))
			if j-i > 250 {
				vm.throw("string.byte can give at most 250 values")
			}
			var r []Value
			for ; i < j; i++ {
				r = append(r, float64(s[i]))
			}
			return r
		},
		"char": func(vm *VM, a []Value) []Value {
			b := make([]byte, len(a))
			for i := range a {
				n := vm.ArgNum("string.char", a, i)
				if n < 0 || n > 255 || n != n {
					vm.throw("string.char takes numbers from 0 to 255")
				}
				b[i] = byte(n)
			}
			return one(vm.Str(string(b)))
		},
		"format": func(vm *VM, a []Value) []Value { return one(vm.Str(vm.format(a))) },
		"find":   func(vm *VM, a []Value) []Value { return vm.find(a, true) },
		"match":  func(vm *VM, a []Value) []Value { return vm.find(a, false) },
		"gmatch": func(vm *VM, a []Value) []Value {
			s, p := vm.ArgStr("string.gmatch", a, 0), vm.ArgStr("string.gmatch", a, 1)
			at, last := 0, -1
			vm.mem(64)
			return one(&Go{"gmatch", func(vm *VM, _ []Value) []Value {
				for ; at <= len(s); at++ {
					m := &matcher{vm: vm, s: s, p: p}
					if e := m.match(at, 0); e >= 0 && e != last {
						b := at
						at, last = e, e
						return m.captures(b, e, true)
					}
				}
				return one(nil)
			}})
		},
		"gsub": func(vm *VM, a []Value) []Value { return vm.gsub(a) },
	})
}

func (vm *VM) format(a []Value) string {
	f := vm.ArgStr("string.format", a, 0)
	var b strings.Builder
	n := 1
	for i := 0; i < len(f); i++ {
		if b.Len() > 65536 {
			vm.fatal("a text cannot be longer than 65536 letters")
		}
		if f[i] != '%' {
			b.WriteByte(f[i])
			continue
		}
		j := i + 1
		if j < len(f) && f[j] == '%' {
			b.WriteByte('%')
			i = j
			continue
		}
		for j < len(f) && strings.IndexByte("-+ #0", f[j]) >= 0 {
			j++
		}
		d := j
		for j < len(f) && (isDg(f[j]) || f[j] == '.') {
			j++
		}
		if j >= len(f) || j-d > 5 || j-i > 10 {
			vm.throw("string.format: there is a broken %% code in the text")
		}
		w, pr, dot := strings.Cut(f[d:j], ".")
		if len(w) > 2 || len(pr) > 2 || strings.Contains(pr, ".") {
			vm.throw("string.format: widths can have two digits at most")
		}
		flags := f[i:d]
		spec := flags + f[d:j]
		if n >= len(a) {
			vm.throw("string.format: there are more %% codes than values")
		}
		switch c := f[j]; c {
		case 'd', 'i':
			x := vm.ArgNum("string.format", a, n)
			if x != math.Trunc(x) || math.Abs(x) > 1<<53 {
				vm.throw("string.format: %%d needs a whole number. math.floor() makes one")
			}
			b.WriteString(fmt.Sprintf(spec+"d", int64(x)))
		case 'x', 'X', 'o', 'c', 'u':
			x := vm.ArgNum("string.format", a, n)
			if x < 0 || x != math.Trunc(x) || x > 1<<53 {
				vm.throw("string.format: %%%c needs a whole number that is not negative", c)
			}
			if c == 'c' {
				b.WriteByte(byte(x))
			} else if c == 'u' {
				b.WriteString(fmt.Sprintf(spec+"d", int64(x)))
			} else {
				b.WriteString(fmt.Sprintf(spec+string(c), int64(x)))
			}
		case 'f', 'e', 'E', 'F':
			b.WriteString(fmt.Sprintf(spec+string(c), vm.ArgNum("string.format", a, n)))
		case 'g', 'G':
			p := 6
			if dot {
				p = 0
				fmt.Sscan(pr, &p)
			}
			s := numStr(math.NaN())
			if x := vm.ArgNum("string.format", a, n); x == x && !math.IsInf(x, 0) {
				s = fmtG(x, max(1, p))
			} else {
				s = numStr(x)
			}
			b.WriteString(fmt.Sprintf(strings.ReplaceAll(flags, "0", "")+w+"s", s))
		case 's':
			s := vm.ToString(arg(a, n))
			if dot {
				k := 0
				fmt.Sscan(pr, &k)
				s = s[:min(len(s), k)]
			}
			if k := 0; w != "" {
				fmt.Sscan(w, &k)
				if pad := k - len(s); pad > 0 && strings.Contains(flags, "-") {
					s += strings.Repeat(" ", pad)
				} else if pad > 0 {
					s = strings.Repeat(" ", pad) + s
				}
			}
			b.WriteString(s)
		case 'q':
			b.WriteString("\"" + strings.NewReplacer("\\", "\\\\", "\"", "\\\"", "\n", "\\n", "\r", "\\r", "\x00", "\\0").Replace(vm.ArgStr("string.format", a, n)) + "\"")
		default:
			vm.throw("string.format: %%%c is not a code it knows", c)
		}
		n++
		i = j
	}
	return b.String()
}
