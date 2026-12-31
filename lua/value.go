// Package lua is a small Lua, made for running strangers' programs inside a
// server. Every step and every byte is counted, so a program that misbehaves
// is stopped at a known limit and nothing else notices.
//
// It is Lua 5.1 as people usually write it, plus // for whole division. It has
// no coroutines, goto, files, or anything that reaches outside.
package lua

import (
	"fmt"
	"math"
	"strconv"
	"strings"
)

// Value is nil, bool, float64, string, *Table, *Func or *Go.
type Value = any

type Func struct {
	p  *proto
	up []*cell
}

type cell struct{ v Value }

// Go is a function the host provides.
type Go struct {
	Name string
	F    func(vm *VM, a []Value) []Value
}

type entry struct{ k, v Value }

type Table struct {
	arr  []Value
	h    map[Value]int
	ents []entry
	dead int
	meta *Table
}

func NewTable() *Table { return &Table{} }

func (t *Table) Get(k Value) Value {
	if f, ok := k.(float64); ok {
		if i := int(f); float64(i) == f && i >= 1 && i <= len(t.arr) {
			return t.arr[i-1]
		}
	}
	if t.h == nil || k == nil {
		return nil
	}
	if i, ok := t.h[k]; ok {
		return t.ents[i].v
	}
	return nil
}

func (t *Table) Len() int { return len(t.arr) }

// Set stores without counting; the VM's own setter counts.
func (t *Table) Set(k, v Value) {
	if f, ok := k.(float64); ok {
		if i := int(f); float64(i) == f && i >= 1 {
			if i <= len(t.arr) {
				t.arr[i-1] = v
				if v == nil && i == len(t.arr) {
					n := i - 1
					for n > 0 && t.arr[n-1] == nil {
						n--
					}
					t.arr = t.arr[:n]
				}
				return
			}
			if i == len(t.arr)+1 && v != nil {
				t.drop(k)
				t.arr = append(t.arr, v)
				for len(t.h) > 0 { // pull in what was waiting just past the end
					n := float64(len(t.arr) + 1)
					x := t.Get(n)
					if x == nil {
						break
					}
					t.drop(n)
					t.arr = append(t.arr, x)
				}
				return
			}
		}
	}
	if i, ok := t.h[k]; ok {
		if v == nil && t.ents[i].v != nil {
			t.dead++
		} else if v != nil && t.ents[i].v == nil {
			t.dead--
		}
		t.ents[i].v = v
		return
	}
	if v == nil {
		return
	}
	if t.h == nil {
		t.h = map[Value]int{}
	}
	if t.dead > 16 && t.dead > len(t.ents)/2 {
		live := make([]entry, 0, len(t.ents)-t.dead+1)
		t.h = map[Value]int{}
		for _, e := range t.ents {
			if e.v != nil {
				t.h[e.k] = len(live)
				live = append(live, e)
			}
		}
		t.ents, t.dead = live, 0
	}
	t.h[k] = len(t.ents)
	t.ents = append(t.ents, entry{k, v})
}

func (t *Table) drop(k Value) {
	if i, ok := t.h[k]; ok && t.ents[i].v != nil {
		t.ents[i].v = nil
		t.dead++
	}
}

// Next walks the table in the order things were added.
func (t *Table) Next(k Value) (Value, Value, bool) {
	i := 0
	if k != nil {
		found := false
		if f, ok := k.(float64); ok {
			if n := int(f); float64(n) == f && n >= 1 && n <= len(t.arr) {
				i, found = n, true
			}
		}
		if !found {
			j, ok := t.h[k]
			if !ok {
				if f, isn := k.(float64); isn && f == math.Trunc(f) && f >= 1 { // the array shrank under us
					j = -1
				} else {
					return nil, nil, false
				}
			}
			i = len(t.arr) + j + 1
		}
	}
	for ; i < len(t.arr); i++ {
		if t.arr[i] != nil {
			return float64(i + 1), t.arr[i], true
		}
	}
	for j := i - len(t.arr); j < len(t.ents); j++ {
		if e := t.ents[j]; e.v != nil {
			return e.k, e.v, true
		}
	}
	return nil, nil, true
}

func TypeOf(v Value) string {
	switch v.(type) {
	case nil:
		return "nil"
	case bool:
		return "boolean"
	case float64:
		return "number"
	case string:
		return "string"
	case *Table:
		return "table"
	}
	return "function"
}

func truthy(v Value) bool {
	if v == nil {
		return false
	}
	b, ok := v.(bool)
	return !ok || b
}

func numStr(f float64) string {
	switch {
	case math.IsInf(f, 1):
		return "inf"
	case math.IsInf(f, -1):
		return "-inf"
	case f != f:
		return "nan"
	case f == math.Trunc(f) && math.Abs(f) < 1e15:
		return strconv.FormatInt(int64(f), 10)
	}
	return fmtG(f, 14)
}

func fmtG(f float64, prec int) string {
	s := strconv.FormatFloat(f, 'e', prec-1, 64)
	m, e, _ := strings.Cut(s, "e")
	x, _ := strconv.Atoi(e)
	if x < -4 || x >= prec {
		if strings.Contains(m, ".") {
			m = strings.TrimRight(strings.TrimRight(m, "0"), ".")
		}
		return fmt.Sprintf("%se%+03d", m, x)
	}
	s = strconv.FormatFloat(f, 'f', max(0, prec-1-x), 64)
	if strings.Contains(s, ".") {
		s = strings.TrimRight(strings.TrimRight(s, "0"), ".")
	}
	return s
}

func strNum(s string) (float64, bool) {
	if len(s) > 200 {
		return 0, false
	}
	s = strings.TrimSpace(s)
	if s == "" || len(s) > 64 {
		return 0, false
	}
	neg := strings.HasPrefix(s, "-")
	b := strings.TrimLeft(s, "+-")
	if len(s)-len(b) > 1 {
		return 0, false
	}
	if l := strings.ToLower(b); strings.HasPrefix(l, "0x") {
		n, err := strconv.ParseUint(l[2:], 16, 53)
		if err != nil {
			return 0, false
		}
		if neg {
			return -float64(n), true
		}
		return float64(n), true
	}
	for i := 0; i < len(b); i++ {
		if c := b[i]; !(c >= '0' && c <= '9' || c == '.' || c == 'e' || c == 'E' || c == '+' || c == '-') {
			return 0, false
		}
	}
	f, err := strconv.ParseFloat(b, 64)
	if err != nil && !math.IsInf(f, 0) {
		return 0, false
	}
	if neg {
		f = -f
	}
	return f, true
}

func toNum(v Value) (float64, bool) {
	switch x := v.(type) {
	case float64:
		return x, true
	case string:
		return strNum(x)
	}
	return 0, false
}
