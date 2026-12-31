package lua

import (
	"fmt"
	"math"
)

// Limits for one program.
type Limits struct {
	Steps int // in one run
	Alloc int // bytes made in one run
	Live  int // bytes still held afterwards
	Depth int // calls inside calls
}

var Default = Limits{Steps: 30000, Alloc: 1 << 20, Live: 256 << 10, Depth: 100}

type VM struct {
	G     *Table
	Lim   Limits
	Print func(string)
	Keep  *Table // values the host holds for the program, such as its handlers

	steps, alloc int
	sinceScan    int
	depth        int
	line         int
	strs         *Table // what "text":method() finds
}

// Error is what a program's mistake looks like from outside.
type Error struct {
	V     Value
	Line  int
	Fatal bool // a limit was hit; pcall cannot catch it
}

func (e *Error) Error() string {
	if s, ok := e.V.(string); ok {
		return s
	}
	return "error: " + TypeOf(e.V)
}

func (vm *VM) throw(f string, a ...any) {
	panic(&Error{V: fmt.Sprintf("line %d: ", vm.line) + fmt.Sprintf(f, a...), Line: vm.line})
}
func (vm *VM) fatal(f string, a ...any) {
	panic(&Error{V: fmt.Sprintf("line %d: ", vm.line) + fmt.Sprintf(f, a...), Line: vm.line, Fatal: true})
}

// Fail lets a host function report the caller's mistake.
func (vm *VM) Fail(f string, a ...any) { vm.throw(f, a...) }

func (vm *VM) step(n int) {
	if vm.steps -= n; vm.steps < 0 {
		vm.fatal("this ran for too long without a rest, so it was stopped. Is there a loop that never ends?")
	}
}

// Step and Mem let host functions count their own work.
func (vm *VM) Step(n int) { vm.step(n) }
func (vm *VM) Mem(n int)  { vm.mem(n) }

func keyCost(k Value) int {
	if s, ok := k.(string); ok {
		return len(s) >> 5
	}
	return 0
}

func (vm *VM) mem(n int) {
	vm.sinceScan += n
	if vm.alloc -= n; vm.alloc < 0 {
		vm.fatal("this used too much memory at once")
	}
}

// Str counts a new string. Every string a program makes comes through here.
func (vm *VM) Str(s string) string {
	if len(s) > 65536 {
		vm.fatal("a text cannot be longer than 65536 letters")
	}
	vm.mem(16 + len(s))
	vm.step(len(s) >> 5)
	return s
}

func (vm *VM) Table() *Table { vm.mem(80); return &Table{} }

func (vm *VM) set(t *Table, k, v Value) {
	vm.step(keyCost(k))
	switch x := k.(type) {
	case nil:
		vm.throw("a table cannot have nil as a key")
	case float64:
		if x != x {
			vm.throw("a table cannot have nan as a key")
		}
	}
	n := len(t.arr) + len(t.ents)
	t.Set(k, v)
	if m := len(t.arr) + len(t.ents); m > n {
		vm.mem(56 * (m - n))
		if m > 65536 {
			vm.fatal("a table cannot hold more than 65536 things")
		}
	}
}

// Run starts a program from its source.
func (vm *VM) Run(src string) error {
	p, err := compile(src)
	if err != nil {
		return err
	}
	_, err = vm.Call(&Func{p: p})
	return err
}

// Call runs a function with a fresh allowance.
func (vm *VM) Call(f Value, a ...Value) (r []Value, err error) {
	vm.steps, vm.alloc, vm.depth = vm.Lim.Steps, vm.Lim.Alloc, 0
	defer func() {
		if x := recover(); x != nil {
			if e, ok := x.(*Error); ok {
				err = e
			} else { // a fault of ours, not the program's; it still only ends this program
				err = &Error{V: fmt.Sprintf("line %d: something went wrong inside the computer (%v)", vm.line, x), Fatal: true}
			}
		}
	}()
	r = vm.call(f, a)
	if vm.sinceScan > vm.Lim.Live/2 {
		vm.sinceScan = 0
		if n := vm.live(f); n > vm.Lim.Live {
			vm.fatal("this is holding on to too much memory (%d KB of %d)", n>>10, vm.Lim.Live>>10)
		}
	}
	return r, nil
}

// Used is how many steps the last call took.
func (vm *VM) Used() int { return vm.Lim.Steps - max(0, vm.steps) }

func (vm *VM) live(extra ...Value) int {
	seen := map[any]bool{}
	n := 0
	todo := append([]Value{vm.G, vm.Keep}, extra...)
	for len(todo) > 0 {
		v := todo[len(todo)-1]
		todo = todo[:len(todo)-1]
		switch x := v.(type) {
		case string:
			n += 16 + len(x)
		case *Table:
			if x == nil || seen[x] {
				continue
			}
			seen[x] = true
			n += 80 + 16*cap(x.arr) + 40*cap(x.ents)
			todo = append(todo, x.arr...)
			for _, e := range x.ents {
				todo = append(todo, e.k, e.v)
			}
			if x.meta != nil {
				todo = append(todo, x.meta)
			}
		case *Go:
			if !seen[x] {
				seen[x] = true
				n += 200
			}
		case *Func:
			if seen[x] {
				continue
			}
			seen[x] = true
			n += 48
			for _, c := range x.up {
				if !seen[c] {
					seen[c] = true
					n += 16
					todo = append(todo, c.v)
				}
			}
		}
	}
	return n
}

func (vm *VM) metaOf(v Value, ev string) Value {
	if t, ok := v.(*Table); ok && t.meta != nil {
		return t.meta.Get(ev)
	}
	return nil
}

func (vm *VM) index(o, k Value) Value {
	vm.step(keyCost(k))
	for i := 0; i < 20; i++ {
		var h Value
		switch t := o.(type) {
		case *Table:
			if v := t.Get(k); v != nil || t.meta == nil {
				return v
			}
			if h = t.meta.Get("__index"); h == nil {
				return nil
			}
		case string:
			return vm.strs.Get(k)
		default:
			if s, ok := k.(string); ok {
				vm.throw("tried to get .%s from %s value", s, aOrAn(TypeOf(o)))
			}
			vm.throw("tried to look inside %s value", aOrAn(TypeOf(o)))
		}
		if _, isT := h.(*Table); !isT {
			return first(vm.call(h, []Value{o, k}))
		}
		vm.step(1)
		o = h
	}
	vm.throw("__index goes round in circles")
	return nil
}

func aOrAn(s string) string {
	if s == "nil" {
		return "a nil"
	}
	return "a " + s
}

func (vm *VM) setIndex(o, k, v Value) {
	for i := 0; i < 20; i++ {
		t, ok := o.(*Table)
		if !ok {
			if s, isS := k.(string); isS {
				vm.throw("tried to set .%s on %s value", s, aOrAn(TypeOf(o)))
			}
			vm.throw("tried to set a field on %s value", aOrAn(TypeOf(o)))
		}
		if t.meta != nil && t.Get(k) == nil {
			if h := t.meta.Get("__newindex"); h != nil {
				if _, isT := h.(*Table); !isT {
					vm.call(h, []Value{o, k, v})
					return
				}
				o = h
				continue
			}
		}
		vm.set(t, k, v)
		return
	}
	vm.throw("__newindex goes round in circles")
}

func first(r []Value) Value {
	if len(r) == 0 {
		return nil
	}
	return r[0]
}

type frame struct {
	c    []*cell
	up   []*cell
	args []Value // extra arguments, for ...
	ret  []Value
}

func (vm *VM) call(f Value, a []Value) []Value {
	vm.step(2)
	switch fn := f.(type) {
	case *Go:
		return fn.F(vm, a)
	case *Func:
		if vm.depth++; vm.depth > vm.Lim.Depth {
			vm.fatal("too many calls inside calls. Does a function call itself for ever?")
		}
		p := fn.p
		vm.mem(48 + 24*p.params)
		fr := &frame{c: make([]*cell, p.slots), up: fn.up}
		vm.step(p.slots >> 3)
		for i := 0; i < p.params; i++ {
			c := &cell{}
			if i < len(a) {
				c.v = a[i]
			}
			fr.c[i] = c
		}
		if p.vararg && len(a) > p.params {
			fr.args = a[p.params:]
		}
		line := vm.line
		vm.block(p.body, fr)
		vm.line = line
		vm.depth--
		return fr.ret
	}
	if h := vm.metaOf(f, "__call"); h != nil {
		if _, again := h.(*Table); !again {
			return vm.call(h, append([]Value{f}, a...))
		}
	}
	vm.throw("tried to call %s value", aOrAn(TypeOf(f)))
	return nil
}

const (
	next = iota
	brk
	ret
)

func (vm *VM) block(b []stmt, f *frame) int {
	for _, s := range b {
		if r := vm.exec(s, f); r != next {
			return r
		}
	}
	return next
}

func (vm *VM) local(f *frame, slot int, v Value) {
	vm.mem(16)
	f.c[slot] = &cell{v}
}

func (vm *VM) exec(s stmt, f *frame) int {
	vm.step(1)
	switch s := s.(type) {
	case *sCall:
		vm.callExpr(s.c, f)
	case *sLocal:
		if len(s.slots) == 1 && len(s.e) == 1 {
			vm.local(f, s.slots[0], vm.eval(s.e[0], f))
			return next
		}
		v := vm.evals(s.e, f)
		for i, sl := range s.slots {
			if i < len(v) {
				vm.local(f, sl, v[i])
			} else {
				vm.local(f, sl, nil)
			}
		}
	case *sLocalFn:
		c := &cell{}
		vm.mem(16)
		f.c[s.slot] = c
		c.v = vm.closure(s.p, f)
	case *sAssign:
		if len(s.t) == 1 && len(s.e) == 1 {
			if ix, ok := s.t[0].(*eIndex); ok {
				o, k := vm.eval(ix.o, f), vm.eval(ix.k, f)
				v := vm.eval(s.e[0], f)
				vm.line = ix.line
				vm.setIndex(o, k, v)
				return next
			}
			vm.assign(s.t[0], vm.eval(s.e[0], f), f)
			return next
		}
		type place struct{ o, k Value }
		ps := make([]place, len(s.t))
		for i, t := range s.t {
			if ix, ok := t.(*eIndex); ok {
				ps[i] = place{vm.eval(ix.o, f), vm.eval(ix.k, f)}
			}
		}
		v := vm.evals(s.e, f)
		for i := len(s.t) - 1; i >= 0; i-- {
			var x Value
			if i < len(v) {
				x = v[i]
			}
			if ix, ok := s.t[i].(*eIndex); ok {
				vm.line = ix.line
				vm.setIndex(ps[i].o, ps[i].k, x)
			} else {
				vm.assign(s.t[i], x, f)
			}
		}
	case *sDo:
		return vm.block(s.b, f)
	case *sIf:
		for i, c := range s.c {
			if truthy(vm.eval(c, f)) {
				return vm.block(s.b[i], f)
			}
		}
		if len(s.b) > len(s.c) {
			return vm.block(s.b[len(s.b)-1], f)
		}
	case *sWhile:
		for truthy(vm.eval(s.c, f)) {
			vm.step(1)
			if r := vm.block(s.b, f); r == brk {
				break
			} else if r == ret {
				return ret
			}
		}
	case *sRepeat:
		for {
			vm.step(1)
			if r := vm.block(s.b, f); r == brk {
				break
			} else if r == ret {
				return ret
			}
			if truthy(vm.eval(s.c, f)) {
				break
			}
		}
	case *sFor:
		var n [3]float64
		n[2] = 1
		for i, e := range s.a {
			if e == nil {
				continue
			}
			x, ok := toNum(vm.eval(e, f))
			if !ok {
				vm.line = s.line
				vm.throw("a for loop counts with numbers")
			}
			n[i] = x
		}
		if n[2] == 0 {
			vm.line = s.line
			vm.throw("a for loop cannot count by zero")
		}
		for i := n[0]; n[2] > 0 && i <= n[1] || n[2] < 0 && i >= n[1]; i += n[2] {
			vm.step(1)
			vm.local(f, s.slot, i)
			if r := vm.block(s.b, f); r == brk {
				break
			} else if r == ret {
				return ret
			}
		}
	case *sForIn:
		v := vm.evals(s.e, f)
		var fn, st, k Value
		if len(v) > 0 {
			fn = v[0]
		}
		if len(v) > 1 {
			st = v[1]
		}
		if len(v) > 2 {
			k = v[2]
		}
		if t, ok := fn.(*Table); ok && vm.metaOf(t, "__call") == nil {
			vm.line = s.line
			vm.throw("write: for key, value in pairs(yourtable) do")
		}
		for {
			vm.line = s.line
			r := vm.call(fn, []Value{st, k})
			if k = first(r); k == nil {
				break
			}
			for i, sl := range s.slots {
				if i < len(r) {
					vm.local(f, sl, r[i])
				} else {
					vm.local(f, sl, nil)
				}
			}
			if r := vm.block(s.b, f); r == brk {
				break
			} else if r == ret {
				return ret
			}
		}
	case *sReturn:
		f.ret = vm.evals(s.e, f)
		return ret
	case *sBreak:
		return brk
	}
	return next
}

func (vm *VM) assign(t expr, v Value, f *frame) {
	switch t := t.(type) {
	case *eLocal:
		f.c[t.i].v = v
	case *eUp:
		f.up[t.i].v = v
	case *eGlobal:
		vm.line = t.line
		vm.set(vm.G, t.n, v)
	}
}

func (vm *VM) closure(p *proto, f *frame) *Func {
	vm.mem(48 + 8*len(p.ups))
	fn := &Func{p: p, up: make([]*cell, len(p.ups))}
	for i, u := range p.ups {
		if u.local {
			fn.up[i] = f.c[u.i]
		} else {
			fn.up[i] = f.up[u.i]
		}
	}
	return fn
}

// evals evaluates a list; the last item may give many values.
func (vm *VM) evals(es []expr, f *frame) []Value {
	if len(es) == 0 {
		return nil
	}
	out := make([]Value, 0, len(es))
	for i, e := range es {
		if i == len(es)-1 {
			switch x := e.(type) {
			case *eCall:
				r := vm.callExpr(x, f)
				vm.mem(16 * len(r))
				return append(out, r...)
			case *eVararg:
				vm.mem(16 * len(f.args))
				vm.step(len(f.args) >> 3)
				return append(out, f.args...)
			}
		}
		out = append(out, vm.eval(e, f))
	}
	return out
}

func (vm *VM) callExpr(c *eCall, f *frame) []Value {
	fn := vm.eval(c.f, f)
	if c.m != "" {
		o := fn
		vm.line = c.line
		fn = vm.index(o, c.m)
		a := append([]Value{o}, vm.evals(c.a, f)...)
		vm.line = c.line
		if fn == nil {
			vm.throw("there is no :%s() here", c.m)
		}
		return vm.call(fn, a)
	}
	a := vm.evals(c.a, f)
	vm.line = c.line
	if fn == nil {
		switch x := c.f.(type) {
		case *eGlobal:
			vm.throw("there is no function called %s", x.n)
		case *eIndex:
			if k, ok := x.k.(*eConst); ok {
				if s, ok := k.v.(string); ok {
					vm.throw("there is no function called .%s here", s)
				}
			}
		}
	}
	return vm.call(fn, a)
}

func (vm *VM) eval(e expr, f *frame) Value {
	vm.step(1)
	switch e := e.(type) {
	case *eConst:
		return e.v
	case *eLocal:
		if c := f.c[e.i]; c != nil {
			return c.v
		}
		return nil
	case *eUp:
		return f.up[e.i].v
	case *eGlobal:
		return vm.G.Get(e.n)
	case *eIndex:
		o, k := vm.eval(e.o, f), vm.eval(e.k, f)
		vm.line = e.line
		if o == nil {
			if g, ok := e.o.(*eGlobal); ok {
				vm.throw("%s is nil, so there is nothing inside it", g.n)
			}
		}
		return vm.index(o, k)
	case *eCall:
		return first(vm.callExpr(e, f))
	case *eVararg:
		return first(f.args)
	case *eParen:
		return vm.eval(e.a, f)
	case *eFunc:
		return vm.closure(e.p, f)
	case *eAnd:
		if a := vm.eval(e.a, f); !truthy(a) {
			return a
		}
		return vm.eval(e.b, f)
	case *eOr:
		if a := vm.eval(e.a, f); truthy(a) {
			return a
		}
		return vm.eval(e.b, f)
	case *eUn:
		a := vm.eval(e.a, f)
		vm.line = e.line
		switch e.op {
		case '!':
			return !truthy(a)
		case '-':
			if n, ok := toNum(a); ok {
				return -n
			}
			if h := vm.metaOf(a, "__unm"); h != nil {
				return first(vm.call(h, []Value{a}))
			}
			vm.throw("tried to do maths on %s value", aOrAn(TypeOf(a)))
		}
		switch x := a.(type) {
		case string:
			return float64(len(x))
		case *Table:
			if h := vm.metaOf(a, "__len"); h != nil {
				return first(vm.call(h, []Value{a}))
			}
			return float64(x.Len())
		}
		vm.throw("%s value has no length", aOrAn(TypeOf(a)))
	case *eBin:
		a, b := vm.eval(e.a, f), vm.eval(e.b, f)
		vm.line = e.line
		return vm.binary(e.op, a, b)
	case *eTable:
		t := vm.Table()
		for i, k := range e.k {
			kv := vm.eval(k, f)
			v := vm.eval(e.v[i], f)
			vm.line = e.line
			vm.set(t, kv, v)
		}
		for i, v := range vm.evals(e.arr, f) {
			if v != nil {
				vm.set(t, float64(i+1), v)
			}
		}
		return t
	}
	return nil
}

var events = map[string]string{"+": "__add", "-": "__sub", "*": "__mul", "/": "__div", "//": "__idiv", "%": "__mod", "^": "__pow", "..": "__concat", "<": "__lt", "<=": "__le"}

func mod(x, y float64) float64 {
	if math.IsInf(y, 0) && !math.IsInf(x, 0) && x == x {
		if x == 0 || (x > 0) == (y > 0) {
			return x
		}
		return y
	}
	r := math.Mod(x, y)
	if r != 0 && (r < 0) != (y < 0) {
		r += y
	}
	return r
}

func (vm *VM) binary(op string, a, b Value) Value {
	switch op {
	case "==", "~=":
		vm.step(min(keyCost(a), keyCost(b)))
		eq := a == b
		if !eq {
			x, ok1 := a.(*Table)
			y, ok2 := b.(*Table)
			if ok1 && ok2 {
				if h := vm.metaOf(x, "__eq"); h != nil && h == vm.metaOf(y, "__eq") {
					eq = truthy(first(vm.call(h, []Value{a, b})))
				}
			}
		}
		return eq == (op == "==")
	case ">":
		return vm.binary("<", b, a)
	case ">=":
		return vm.binary("<=", b, a)
	case "<", "<=":
		if x, ok := a.(float64); ok {
			if y, ok := b.(float64); ok {
				if op == "<" {
					return x < y
				}
				return x <= y
			}
		}
		if x, ok := a.(string); ok {
			if y, ok := b.(string); ok {
				vm.step(min(len(x), len(y)) >> 5)
				if op == "<" {
					return x < y
				}
				return x <= y
			}
		}
	case "..":
		x, ok1 := concatable(a)
		y, ok2 := concatable(b)
		if ok1 && ok2 {
			if len(x)+len(y) > 65536 {
				vm.fatal("a text cannot be longer than 65536 letters")
			}
			vm.mem(16 + len(x) + len(y))
			vm.step((len(x) + len(y)) >> 5)
			return x + y
		}
	default:
		x, ok1 := toNum(a)
		y, ok2 := toNum(b)
		if ok1 && ok2 {
			switch op {
			case "+":
				return x + y
			case "-":
				return x - y
			case "*":
				return x * y
			case "/":
				return x / y
			case "//":
				return math.Floor(x / y)
			case "%":
				return mod(x, y)
			case "^":
				return math.Pow(x, y)
			}
		}
	}
	h := vm.metaOf(a, events[op])
	if h == nil {
		h = vm.metaOf(b, events[op])
	}
	if h != nil {
		r := first(vm.call(h, []Value{a, b}))
		if op == "<" || op == "<=" {
			return truthy(r)
		}
		return r
	}
	bad := a
	switch op {
	case "<", "<=":
		vm.throw("cannot compare %s with %s", aOrAn(TypeOf(a)), aOrAn(TypeOf(b)))
	case "..":
		if _, ok := concatable(a); ok {
			bad = b
		}
		vm.throw("cannot join %s value to text. tostring() turns anything into text", aOrAn(TypeOf(bad)))
	}
	if _, ok := toNum(a); ok {
		bad = b
	}
	vm.throw("tried to do maths on %s value", aOrAn(TypeOf(bad)))
	return nil
}

func concatable(v Value) (string, bool) {
	switch x := v.(type) {
	case string:
		return x, true
	case float64:
		return numStr(x), true
	}
	return "", false
}

// ToString is tostring().
func (vm *VM) ToString(v Value) string {
	switch x := v.(type) {
	case nil:
		return "nil"
	case bool:
		if x {
			return "true"
		}
		return "false"
	case float64:
		return numStr(x)
	case string:
		return x
	case *Table:
		if h := vm.metaOf(v, "__tostring"); h != nil {
			if s, ok := first(vm.call(h, []Value{v})).(string); ok {
				return s
			}
			vm.throw("__tostring has to return text")
		}
		return "table"
	}
	return "function"
}
