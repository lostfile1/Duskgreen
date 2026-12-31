package lua

import "strings"

// Lua patterns. Every attempt is a counted step, so a pattern that would
// backtrack for ever runs out like any other endless loop.
type matcher struct {
	vm    *VM
	s, p  string
	n     int
	st    [32]int
	ln    [32]int // -1 still open, -2 position
	depth int
}

func (m *matcher) class(p int) int { // where the single item at p ends
	if m.p[p] == '%' {
		if p+1 >= len(m.p) {
			m.vm.throw("a pattern cannot end with %%")
		}
		return p + 2
	}
	if m.p[p] == '[' {
		i := p + 1
		if i < len(m.p) && m.p[i] == '^' {
			i++
		}
		for first := true; ; first = false {
			if i >= len(m.p) {
				m.vm.throw("a pattern has a [ that is never closed")
			}
			if m.p[i] == ']' && !first {
				return i + 1
			}
			if m.p[i] == '%' {
				i++
			}
			i++
		}
	}
	return p + 1
}

func isClass(c, k byte) bool {
	var r bool
	switch k | 32 {
	case 'a':
		r = c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z'
	case 'd':
		r = isDg(c)
	case 'l':
		r = c >= 'a' && c <= 'z'
	case 'u':
		r = c >= 'A' && c <= 'Z'
	case 's':
		r = c == ' ' || c >= 9 && c <= 13
	case 'w':
		r = isDg(c) || c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z'
	case 'x':
		r = isDg(c) || c >= 'a' && c <= 'f' || c >= 'A' && c <= 'F'
	case 'p':
		r = c > 32 && c < 127 && !isClass(c, 'w')
	case 'c':
		r = c < 32 || c == 127
	default:
		return c == k
	}
	if k >= 'A' && k <= 'Z' {
		return !r
	}
	return r
}

func (m *matcher) one(i, p, e int) bool {
	if i >= len(m.s) {
		return false
	}
	c := m.s[i]
	switch m.p[p] {
	case '.':
		return true
	case '%':
		return isClass(c, m.p[p+1])
	case '[':
		neg := false
		p++
		e--
		if m.p[p] == '^' {
			neg = true
			p++
		}
		for ; p < e; p++ {
			if m.p[p] == '%' {
				p++
				if isClass(c, m.p[p]) {
					return !neg
				}
			} else if p+2 < e && m.p[p+1] == '-' {
				if m.p[p] <= c && c <= m.p[p+2] {
					return !neg
				}
				p += 2
			} else if m.p[p] == c {
				return !neg
			}
		}
		return neg
	}
	return m.p[p] == c
}

// match returns where a match starting at i ends, or -1.
func (m *matcher) match(i, p int) int {
	if m.depth++; m.depth > 200 {
		m.vm.fatal("this pattern is too complicated")
	}
	defer func() { m.depth-- }()
	for {
		m.vm.step(1)
		if p >= len(m.p) {
			return i
		}
		switch m.p[p] {
		case '(':
			if m.n >= 32 {
				m.vm.throw("a pattern can have 32 groups at most")
			}
			m.st[m.n], m.ln[m.n] = i, -1
			q := p + 1
			if q < len(m.p) && m.p[q] == ')' {
				m.ln[m.n] = -2
				q++
			}
			m.n++
			r := m.match(i, q)
			if r < 0 {
				m.n--
			}
			return r
		case ')':
			k := m.n - 1
			for k >= 0 && m.ln[k] != -1 {
				k--
			}
			if k < 0 {
				m.vm.throw("a pattern has a ) without a (")
			}
			m.ln[k] = i - m.st[k]
			r := m.match(i, p+1)
			if r < 0 {
				m.ln[k] = -1
			}
			return r
		case '$':
			if p+1 == len(m.p) {
				if i == len(m.s) {
					return i
				}
				return -1
			}
		case '%':
			if p+1 < len(m.p) {
				switch c := m.p[p+1]; {
				case c == 'b':
					if p+3 >= len(m.p) {
						m.vm.throw("%%b in a pattern needs two letters after it")
					}
					if i >= len(m.s) || m.s[i] != m.p[p+2] {
						return -1
					}
					d, j := 1, i+1
					for ; j < len(m.s) && d > 0; j++ {
						m.vm.step(1)
						if m.s[j] == m.p[p+3] {
							d--
						} else if m.s[j] == m.p[p+2] {
							d++
						}
					}
					if d > 0 {
						return -1
					}
					i, p = j, p+4
					continue
				case c == 'f':
					q := p + 2
					if q >= len(m.p) || m.p[q] != '[' {
						m.vm.throw("%%f in a pattern needs a [set] after it")
					}
					e := m.class(q)
					was, is := byte(0), byte(0)
					if i > 0 {
						was = m.s[i-1]
					}
					if i < len(m.s) {
						is = m.s[i]
					}
					t := &matcher{vm: m.vm, s: string([]byte{was, is}), p: m.p}
					if t.one(0, q, e) || !t.one(1, q, e) {
						return -1
					}
					p = e
					continue
				case isDg(c):
					k := int(c - '1')
					if k < 0 || k >= m.n || m.ln[k] < 0 {
						m.vm.throw("a pattern refers to group %%%c, which is not there", c)
					}
					g := m.s[m.st[k] : m.st[k]+m.ln[k]]
					m.vm.step(len(g) >> 3)
					if !strings.HasPrefix(m.s[i:], g) {
						return -1
					}
					i, p = i+len(g), p+2
					continue
				}
			}
		}
		e := m.class(p)
		q := byte(0)
		if e < len(m.p) {
			q = m.p[e]
		}
		switch q {
		case '?':
			if m.one(i, p, e) {
				if r := m.match(i+1, e+1); r >= 0 {
					return r
				}
			}
			p = e + 1
		case '*', '+':
			k := 0
			for m.one(i+k, p, e) {
				m.vm.step(1)
				k++
			}
			lo := 0
			if q == '+' {
				lo = 1
			}
			for ; k >= lo; k-- {
				if r := m.match(i+k, e+1); r >= 0 {
					return r
				}
			}
			return -1
		case '-':
			for {
				if r := m.match(i, e+1); r >= 0 {
					return r
				}
				if !m.one(i, p, e) {
					return -1
				}
				i++
			}
		default:
			if !m.one(i, p, e) {
				return -1
			}
			i, p = i+1, e
		}
	}
}

func (m *matcher) capture(k int) Value {
	switch {
	case m.ln[k] == -2:
		return float64(m.st[k] + 1)
	case m.ln[k] == -1:
		m.vm.throw("a pattern has a ( that is never closed")
	}
	return m.vm.Str(strings.Clone(m.s[m.st[k] : m.st[k]+m.ln[k]]))
}

func (m *matcher) captures(b, e int, whole bool) []Value {
	if m.n == 0 && whole {
		return one(m.vm.Str(strings.Clone(m.s[b:e])))
	}
	r := make([]Value, m.n)
	for i := range r {
		r[i] = m.capture(i)
	}
	return r
}

func (vm *VM) find(a []Value, pos bool) []Value {
	name := "string.match"
	if pos {
		name = "string.find"
	}
	s, p := vm.ArgStr(name, a, 0), vm.ArgStr(name, a, 1)
	i := toInt(vm.OptNum(name, a, 2, 1))
	if i < 0 {
		i = max(len(s)+i+1, 1)
	} else if i == 0 {
		i = 1
	}
	if i > len(s)+1 {
		return one(nil)
	}
	i--
	if pos && (truthy(arg(a, 3)) || !strings.ContainsAny(p, "^$*+?.([%-")) {
		vm.step(len(s) >> 3)
		k := strings.Index(s[i:], p)
		if k < 0 {
			return one(nil)
		}
		return []Value{float64(i + k + 1), float64(i + k + len(p))}
	}
	anchor := strings.HasPrefix(p, "^")
	p = strings.TrimPrefix(p, "^")
	for ; i <= len(s); i++ {
		m := &matcher{vm: vm, s: s, p: p}
		if e := m.match(i, 0); e >= 0 {
			if pos {
				return append([]Value{float64(i + 1), float64(e)}, m.captures(i, e, false)...)
			}
			return m.captures(i, e, true)
		}
		if anchor {
			break
		}
	}
	return one(nil)
}

func (vm *VM) gsub(a []Value) []Value {
	s, p := vm.ArgStr("string.gsub", a, 0), vm.ArgStr("string.gsub", a, 1)
	r := arg(a, 2)
	switch r.(type) {
	case string, float64, *Table, *Func, *Go:
	default:
		vm.throw("string.gsub needs text, a table or a function as its third value, not %s", TypeOf(r))
	}
	limit := toInt(vm.OptNum("string.gsub", a, 3, 1<<30))
	anchor := strings.HasPrefix(p, "^")
	p = strings.TrimPrefix(p, "^")
	var b strings.Builder
	i, n := 0, 0
	for n < limit {
		m := &matcher{vm: vm, s: s, p: p}
		e := m.match(i, 0)
		if e >= 0 {
			n++
			whole := s[i:e]
			var v Value
			switch x := r.(type) {
			case *Table:
				v = vm.index(x, m.captures(i, e, true)[0])
			case *Func, *Go:
				v = first(vm.call(x, m.captures(i, e, true)))
			default:
				t, _ := concatable(r)
				var o strings.Builder
				for j := 0; j < len(t); j++ {
					if t[j] != '%' {
						o.WriteByte(t[j])
						continue
					}
					j++
					switch {
					case j < len(t) && t[j] == '%':
						o.WriteByte('%')
					case j < len(t) && t[j] == '0', j < len(t) && t[j] == '1' && m.n == 0:
						o.WriteString(whole)
					case j < len(t) && isDg(t[j]) && int(t[j]-'1') < m.n:
						c, _ := concatable(m.capture(int(t[j] - '1')))
						o.WriteString(c)
					default:
						vm.throw("string.gsub: %% in the new text has to be followed by a group's number, or written %%%%")
					}
					if o.Len() > 65536 {
						vm.fatal("a text cannot be longer than 65536 letters")
					}
				}
				vm.mem(o.Len())
				v = o.String()
			}
			if !truthy(v) {
				b.WriteString(whole)
			} else if t, ok := concatable(v); ok {
				b.WriteString(t)
			} else {
				vm.throw("string.gsub: the new value has to be text, not %s", TypeOf(v))
			}
		}
		if e > i {
			i = e
		} else if i < len(s) {
			b.WriteByte(s[i])
			i++
		} else {
			i = len(s) + 1
			break
		}
		if b.Len() > 65536 {
			vm.fatal("a text cannot be longer than 65536 letters")
		}
		if anchor {
			break
		}
	}
	if i < len(s) {
		b.WriteString(s[i:])
	}
	return []Value{vm.Str(b.String()), float64(n)}
}
