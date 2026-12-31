package lua

import (
	"fmt"
	"strings"
	"unicode/utf8"
)

type tok struct {
	k    byte // 'n' name, 's' string, '0' number, 'k' keyword or symbol, 0 end
	s    string
	f    float64
	line int
}

type syntaxErr struct{ msg string }

func fail(line int, f string, a ...any) {
	panic(syntaxErr{fmt.Sprintf("line %d: ", line) + fmt.Sprintf(f, a...)})
}

var keywords = map[string]bool{"and": true, "break": true, "do": true, "else": true, "elseif": true, "end": true, "false": true, "for": true, "function": true, "if": true, "in": true,
	"local": true, "nil": true, "not": true, "or": true, "repeat": true, "return": true, "then": true, "true": true, "until": true, "while": true, "goto": true}

func isAl(c byte) bool { return c == '_' || c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z' }
func isDg(c byte) bool { return c >= '0' && c <= '9' }

func lex(s string) []tok {
	var out []tok
	i, line := 0, 1
	long := func() (string, bool) { // at '[': a [[long string]] or not
		j := i + 1
		for j < len(s) && s[j] == '=' {
			j++
		}
		if j >= len(s) || s[j] != '[' {
			return "", false
		}
		end := "]" + s[i+1:j] + "]"
		e := strings.Index(s[j+1:], end)
		if e < 0 {
			fail(line, "this long text or comment is never closed")
		}
		t := s[j+1 : j+1+e]
		i = j + 1 + e + len(end)
		line += strings.Count(t, "\n")
		return strings.TrimPrefix(strings.TrimPrefix(t, "\r"), "\n"), true
	}
	for i < len(s) {
		c := s[i]
		switch {
		case c == '\n':
			line++
			i++
		case c == ' ' || c == '\t' || c == '\r':
			i++
		case strings.HasPrefix(s[i:], "--"):
			i += 2
			if i < len(s) && s[i] == '[' {
				if _, ok := long(); ok {
					continue
				}
			}
			for i < len(s) && s[i] != '\n' {
				i++
			}
		case isAl(c):
			j := i
			for j < len(s) && (isAl(s[j]) || isDg(s[j])) {
				j++
			}
			w := s[i:j]
			k := byte('n')
			if keywords[w] {
				k = 'k'
			}
			out = append(out, tok{k, w, 0, line})
			i = j
		case isDg(c) || c == '.' && i+1 < len(s) && isDg(s[i+1]):
			j := i
			hex := strings.HasPrefix(strings.ToLower(s[i:]), "0x")
			for j < len(s) && (isDg(s[j]) || isAl(s[j]) || s[j] == '.' || !hex && (s[j] == '-' || s[j] == '+') && (s[j-1] == 'e' || s[j-1] == 'E')) {
				j++
			}
			f, ok := strNum(s[i:j])
			if !ok {
				fail(line, "%q is not a number", s[i:j])
			}
			out = append(out, tok{'0', s[i:j], f, line})
			i = j
		case c == '"' || c == '\'':
			var b strings.Builder
			i++
			for {
				if i >= len(s) || s[i] == '\n' {
					fail(line, "this text is missing its closing quote")
				}
				if s[i] == c {
					i++
					break
				}
				if s[i] != '\\' {
					b.WriteByte(s[i])
					i++
					continue
				}
				i++
				if i >= len(s) {
					fail(line, "this text is missing its closing quote")
				}
				e := s[i]
				i++
				switch e {
				case 'n':
					b.WriteByte('\n')
				case 't':
					b.WriteByte('\t')
				case 'r':
					b.WriteByte('\r')
				case 'a':
					b.WriteByte(7)
				case 'b':
					b.WriteByte(8)
				case 'f':
					b.WriteByte(12)
				case 'v':
					b.WriteByte(11)
				case '\\', '"', '\'':
					b.WriteByte(e)
				case '\n':
					line++
					b.WriteByte('\n')
				default:
					if !isDg(e) {
						fail(line, "\\%c means nothing inside text", e)
					}
					n := int(e - '0')
					for k := 0; k < 2 && i < len(s) && isDg(s[i]); k++ {
						n = n*10 + int(s[i]-'0')
						i++
					}
					if n > 255 {
						fail(line, "\\%d is too big", n)
					}
					b.WriteByte(byte(n))
				}
			}
			out = append(out, tok{'s', b.String(), 0, line})
		default:
			if c == '[' {
				l0 := line
				if t, ok := long(); ok {
					out = append(out, tok{'s', t, 0, l0})
					continue
				}
			}
			sym := ""
			for _, x := range []string{"...", "==", "~=", "<=", ">=", "..", "//"} {
				if strings.HasPrefix(s[i:], x) {
					sym = x
					break
				}
			}
			if sym == "" {
				if !strings.ContainsRune("+-*/%^#<>=(){}[];:,.", rune(c)) {
					r, _ := utf8.DecodeRuneInString(s[i:])
					switch {
					case c == '!':
						fail(line, "\"not equal\" is written ~= in Lua")
					case c == '&' || c == '|':
						fail(line, "Lua uses the words and, or")
					}
					fail(line, "%q does not belong here", r)
				}
				sym = string(c)
			}
			out = append(out, tok{'k', sym, 0, line})
			i += len(sym)
		}
		if len(out) > 20000 {
			fail(line, "the program is too long")
		}
	}
	return append(out, tok{0, "", 0, line})
}

// ---- the tree ----

type expr interface{}
type (
	eConst  struct{ v Value }
	eVararg struct{}
	eLocal  struct{ i int }
	eUp     struct{ i int }
	eGlobal struct {
		n    string
		line int
	}
	eIndex struct {
		o, k expr
		line int
	}
	eCall struct {
		f    expr
		m    string // method name, if called with :
		a    []expr
		line int
	}
	eBin struct {
		op   string
		a, b expr
		line int
	}
	eAnd struct{ a, b expr }
	eOr  struct{ a, b expr }
	eUn  struct {
		op   byte
		a    expr
		line int
	}
	eFunc  struct{ p *proto }
	eParen struct{ a expr }
	eTable struct {
		arr  []expr
		k, v []expr
		line int
	}
)

type stmt interface{}
type (
	sLocal struct {
		slots []int
		e     []expr
	}
	sLocalFn struct {
		slot int
		p    *proto
	}
	sAssign struct {
		t, e []expr
		line int
	}
	sCall struct{ c *eCall }
	sDo   struct{ b []stmt }
	sIf   struct {
		c []expr
		b [][]stmt
	}
	sWhile struct {
		c expr
		b []stmt
	}
	sRepeat struct {
		b []stmt
		c expr
	}
	sFor struct {
		slot int
		a    [3]expr
		b    []stmt
		line int
	}
	sForIn struct {
		slots []int
		e     []expr
		b     []stmt
		line  int
	}
	sReturn struct{ e []expr }
	sBreak  struct{}
)

type proto struct {
	name   string
	params int
	vararg bool
	slots  int
	ups    []upref
	body   []stmt
	line   int
}
type upref struct {
	local bool
	i     int
}

type scopeVar struct {
	n    string
	slot int
}
type fnState struct {
	up   *fnState
	p    *proto
	vars []scopeVar
	upn  []string
	loop int
}

type parser struct {
	t     []tok
	i     int
	f     *fnState
	depth int
}

func (p *parser) cur() tok { return p.t[p.i] }
func (p *parser) is(s string) bool {
	t := p.t[p.i]
	return t.k == 'k' && t.s == s
}
func (p *parser) take(s string) bool {
	if p.is(s) {
		p.i++
		return true
	}
	return false
}
func (p *parser) near() string {
	if t := p.cur(); t.k != 0 {
		return fmt.Sprintf("near %q", t.s)
	}
	return "at the end"
}
func (p *parser) want(s, why string) {
	if !p.take(s) {
		fail(p.cur().line, "expected %s%s, %s", s, why, p.near())
	}
}
func (p *parser) name() string {
	t := p.cur()
	if t.k != 'n' {
		fail(t.line, "expected a name, %s", p.near())
	}
	p.i++
	return t.s
}
func (p *parser) deeper() {
	if p.depth++; p.depth > 80 {
		fail(p.cur().line, "this is nested too deeply")
	}
}

func (p *parser) declare(n string) int {
	f := p.f
	s := len(f.vars) // a finished block's places are used again
	f.p.slots = max(f.p.slots, s+1)
	if s > 180 {
		fail(p.cur().line, "too many local names in one function")
	}
	f.vars = append(f.vars, scopeVar{n, s})
	return s
}

func (f *fnState) upval(n string) int {
	for i, u := range f.upn {
		if u == n {
			return i
		}
	}
	if f.up == nil {
		return -1
	}
	for i := len(f.up.vars) - 1; i >= 0; i-- {
		if f.up.vars[i].n == n {
			f.upn = append(f.upn, n)
			f.p.ups = append(f.p.ups, upref{true, f.up.vars[i].slot})
			return len(f.upn) - 1
		}
	}
	if i := f.up.upval(n); i >= 0 {
		f.upn = append(f.upn, n)
		f.p.ups = append(f.p.ups, upref{false, i})
		return len(f.upn) - 1
	}
	return -1
}

func (p *parser) variable(n string, line int) expr {
	for i := len(p.f.vars) - 1; i >= 0; i-- {
		if p.f.vars[i].n == n {
			return &eLocal{p.f.vars[i].slot}
		}
	}
	if i := p.f.upval(n); i >= 0 {
		return &eUp{i}
	}
	return &eGlobal{n, line}
}

func (p *parser) block() []stmt {
	p.deeper()
	n := len(p.f.vars)
	b := p.stmts()
	p.f.vars = p.f.vars[:n]
	p.depth--
	return b
}

func (p *parser) stmts() []stmt {
	var out []stmt
	for {
		t := p.cur()
		if t.k == 0 || p.is("end") || p.is("else") || p.is("elseif") || p.is("until") {
			return out
		}
		if p.take(";") {
			continue
		}
		if p.take("return") {
			var e []expr
			if c := p.cur(); !(c.k == 0 || p.is("end") || p.is("else") || p.is("elseif") || p.is("until") || p.is(";")) {
				e = p.exprs()
			}
			p.take(";")
			if c := p.cur(); !(c.k == 0 || p.is("end") || p.is("else") || p.is("elseif") || p.is("until")) {
				fail(c.line, "return has to be the last thing in its block")
			}
			return append(out, &sReturn{e})
		}
		out = append(out, p.stmt())
	}
}

func (p *parser) stmt() stmt {
	t := p.cur()
	switch {
	case p.take("break"):
		if p.f.loop == 0 {
			fail(t.line, "break only works inside a loop")
		}
		return &sBreak{}
	case p.is("goto"):
		fail(t.line, "goto is not available here")
	case p.take("do"):
		b := p.block()
		p.want("end", "")
		return &sDo{b}
	case p.take("while"):
		c := p.expr(0)
		p.want("do", "")
		p.f.loop++
		b := p.block()
		p.f.loop--
		p.want("end", fmt.Sprintf(" to close the while on line %d", t.line))
		return &sWhile{c, b}
	case p.take("repeat"):
		p.deeper()
		n := len(p.f.vars)
		p.f.loop++
		b := p.stmts()
		p.f.loop--
		p.want("until", fmt.Sprintf(" to close the repeat on line %d", t.line))
		c := p.expr(0) // may use the block's own names
		p.f.vars = p.f.vars[:n]
		p.depth--
		return &sRepeat{b, c}
	case p.take("if"):
		s := &sIf{}
		s.c = append(s.c, p.expr(0))
		p.want("then", "")
		s.b = append(s.b, p.block())
		for {
			if p.take("elseif") {
				s.c = append(s.c, p.expr(0))
				p.want("then", "")
				s.b = append(s.b, p.block())
				continue
			}
			if p.take("else") {
				s.b = append(s.b, p.block())
			}
			p.want("end", fmt.Sprintf(" to close the if on line %d", t.line))
			return s
		}
	case p.take("for"):
		n := p.name()
		m := len(p.f.vars)
		fs := p.f
		defer func() { fs.vars = fs.vars[:min(m, len(fs.vars))] }()
		if p.take("=") {
			s := &sFor{line: t.line}
			s.a[0] = p.expr(0)
			p.want(",", "")
			s.a[1] = p.expr(0)
			if p.take(",") {
				s.a[2] = p.expr(0)
			}
			p.want("do", "")
			s.slot = p.declare(n)
			p.f.loop++
			s.b = p.block()
			p.f.loop--
			p.want("end", fmt.Sprintf(" to close the for on line %d", t.line))
			return s
		}
		ns := []string{n}
		for p.take(",") {
			ns = append(ns, p.name())
		}
		p.want("in", "")
		s := &sForIn{line: t.line, e: p.exprs()}
		p.want("do", "")
		for _, n := range ns {
			s.slots = append(s.slots, p.declare(n))
		}
		p.f.loop++
		s.b = p.block()
		p.f.loop--
		p.want("end", fmt.Sprintf(" to close the for on line %d", t.line))
		return s
	case p.take("function"):
		n := p.name()
		target := p.variable(n, t.line)
		self := false
		for p.is(".") || p.is(":") {
			self = p.is(":")
			p.i++
			k := p.name()
			n += "." + k
			target = &eIndex{target, &eConst{k}, t.line}
			if self {
				break
			}
		}
		return &sAssign{[]expr{target}, []expr{p.function(n, self, t.line)}, t.line}
	case p.take("local"):
		if p.take("function") {
			n := p.name()
			s := p.declare(n)
			return &sLocalFn{s, p.function(n, false, t.line).(*eFunc).p}
		}
		ns := []string{p.name()}
		for p.take(",") {
			ns = append(ns, p.name())
		}
		s := &sLocal{}
		if p.take("=") {
			s.e = p.exprs()
		}
		for _, n := range ns {
			s.slots = append(s.slots, p.declare(n))
		}
		return s
	}
	e := p.suffixed()
	if p.is("=") || p.is(",") {
		ts := []expr{e}
		for p.take(",") {
			ts = append(ts, p.suffixed())
		}
		p.want("=", "")
		for _, x := range ts {
			switch x.(type) {
			case *eLocal, *eUp, *eGlobal, *eIndex:
			default:
				fail(t.line, "you can only assign to a name or a table's field")
			}
		}
		return &sAssign{ts, p.exprs(), t.line}
	}
	c, ok := e.(*eCall)
	if !ok {
		fail(t.line, "this line does nothing by itself, %s", p.near())
	}
	return &sCall{c}
}

func (p *parser) exprs() []expr {
	e := []expr{p.expr(0)}
	for p.take(",") {
		e = append(e, p.expr(0))
	}
	return e
}

func (p *parser) function(name string, self bool, line int) expr {
	f := &fnState{up: p.f, p: &proto{name: name, line: line}}
	p.f = f
	p.deeper()
	if self {
		p.declare("self")
		f.p.params++
	}
	p.want("(", " after function")
	for !p.is(")") {
		if p.take("...") {
			f.p.vararg = true
			break
		}
		p.declare(p.name())
		f.p.params++
		if !p.take(",") {
			break
		}
	}
	p.want(")", "")
	f.p.body = p.stmts()
	p.want("end", fmt.Sprintf(" to close the function on line %d", line))
	p.depth--
	p.f = f.up
	return &eFunc{f.p}
}

func (p *parser) primary() expr {
	t := p.cur()
	if t.k == 'n' {
		p.i++
		return p.variable(t.s, t.line)
	}
	if p.take("(") {
		p.deeper()
		e := p.expr(0)
		p.depth--
		p.want(")", "")
		return &eParen{e}
	}
	fail(t.line, "I did not expect this %s", p.near())
	return nil
}

func (p *parser) suffixed() expr {
	e := p.primary()
	for n := 0; ; n++ {
		if n > 200 {
			fail(p.cur().line, "this is too long a chain")
		}
		t := p.cur()
		switch {
		case p.take("."):
			e = &eIndex{e, &eConst{p.name()}, t.line}
		case p.take("["):
			k := p.expr(0)
			p.want("]", "")
			e = &eIndex{e, k, t.line}
		case p.take(":"):
			m := p.name()
			e = &eCall{e, m, p.args(), t.line}
		case p.is("(") || p.is("{") || t.k == 's':
			e = &eCall{e, "", p.args(), t.line}
		default:
			return e
		}
	}
}

func (p *parser) args() []expr {
	t := p.cur()
	if t.k == 's' {
		p.i++
		return []expr{&eConst{t.s}}
	}
	if p.is("{") {
		return []expr{p.table()}
	}
	p.want("(", "")
	if p.take(")") {
		return nil
	}
	a := p.exprs()
	p.want(")", " to close the call")
	return a
}

func (p *parser) table() expr {
	t := &eTable{line: p.cur().line}
	p.deeper()
	p.want("{", "")
	for !p.is("}") {
		switch {
		case p.take("["):
			k := p.expr(0)
			p.want("]", "")
			p.want("=", "")
			t.k, t.v = append(t.k, k), append(t.v, p.expr(0))
		case p.cur().k == 'n' && p.t[p.i+1].k == 'k' && p.t[p.i+1].s == "=":
			k := p.name()
			p.i++
			t.k, t.v = append(t.k, &eConst{k}), append(t.v, p.expr(0))
		default:
			t.arr = append(t.arr, p.expr(0))
		}
		if !p.take(",") && !p.take(";") {
			break
		}
	}
	p.want("}", fmt.Sprintf(" to close the table on line %d", t.line))
	p.depth--
	return t
}

var prec = map[string][2]int{"or": {1, 1}, "and": {2, 2}, "<": {3, 3}, ">": {3, 3}, "<=": {3, 3}, ">=": {3, 3}, "~=": {3, 3}, "==": {3, 3},
	"..": {9, 8}, "+": {10, 10}, "-": {10, 10}, "*": {11, 11}, "/": {11, 11}, "//": {11, 11}, "%": {11, 11}, "^": {14, 13}}

func (p *parser) expr(limit int) expr {
	p.deeper()
	defer func() { p.depth-- }()
	t := p.cur()
	var e expr
	switch {
	case p.take("not"):
		e = &eUn{'!', p.expr(12), t.line}
	case p.take("-"):
		e = &eUn{'-', p.expr(12), t.line}
	case p.take("#"):
		e = &eUn{'#', p.expr(12), t.line}
	case t.k == '0':
		p.i++
		e = &eConst{t.f}
	case t.k == 's':
		p.i++
		e = &eConst{t.s}
	case p.take("nil"):
		e = &eConst{nil}
	case p.take("true"):
		e = &eConst{true}
	case p.take("false"):
		e = &eConst{false}
	case p.take("..."):
		if !p.f.p.vararg {
			fail(t.line, "... only works in a function that takes ...")
		}
		e = &eVararg{}
	case p.take("function"):
		e = p.function("function", false, t.line)
	case p.is("{"):
		e = p.table()
	default:
		e = p.suffixed()
	}
	for {
		o := p.cur()
		pr, ok := prec[o.s]
		if o.k != 'k' || !ok || pr[0] <= limit {
			return e
		}
		p.i++
		b := p.expr(pr[1])
		switch o.s {
		case "and":
			e = &eAnd{e, b}
		case "or":
			e = &eOr{e, b}
		default:
			e = &eBin{o.s, e, b, o.line}
		}
	}
}

// compile turns source into a runnable main function.
func compile(src string) (p *proto, err error) {
	defer func() {
		if r := recover(); r != nil {
			if s, ok := r.(syntaxErr); ok {
				err = fmt.Errorf("%s", s.msg)
				return
			}
			err = fmt.Errorf("this program could not be read (%v)", r)
		}
	}()
	ps := &parser{t: lex(src)}
	ps.f = &fnState{p: &proto{name: "main", vararg: true}}
	main := ps.f.p
	main.body = ps.stmts()
	if t := ps.cur(); t.k != 0 {
		fail(t.line, "there is one %q too many", t.s)
	}
	return main, nil
}
