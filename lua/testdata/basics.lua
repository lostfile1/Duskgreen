print(1+2*3^2, 7//2, -7//2, 7%3, -7%3, 7%-3, 2^-1, 1e3, 0x1F, .5, 3 == 3.0)
print("a".."b"..1 ..2, #"hello", not nil, not 0, nil == false)
print(1 < 2, "a" < "b", "Z" < "a", 2 >= 2, "10"+5, "3"*"4")
print(1 and 2, nil and 1, false or "x", nil or false, 1 or error("no"))
local a, b, c = 1, 2
print(a, b, c)
a, b = b, a
print(a, b)
local t = {10, 20, 30, x = 1, ["y z"] = 2, [100] = 3, nested = {deep = {5}}}
print(#t, t[1], t.x, t["y z"], t[100], t.nested.deep[1], t.nope)
t[#t+1] = 40; print(#t); t[#t] = nil; print(#t)
for i = 1, 3 do io = i end print(io)
for i = 10, 1, -4 do print(i) end
for i = 1, 0 do print("never") end
for i, v in ipairs({"a", "b", nil, "d"}) do print(i, v) end
local n = 0 for k, v in pairs({1, 2, 3, a = 4, b = 5}) do n = n + v end print(n)
local i = 0 while true do i = i + 1 if i > 5 then break end end print(i)
repeat local z = i i = i - 1 until z < 3 print(i)
if i == 99 then print("a") elseif i == 1 then print("one") else print("b") end
local function fact(n) if n <= 1 then return 1 end return n * fact(n - 1) end
print(fact(10))
local fs = {} for i = 1, 3 do fs[i] = function() i = i + 1 return i end end
print(fs[1](), fs[1](), fs[2](), fs[3]())
local function va(...) local a, b = ... return select("#", ...), a, b, ... end
print(va()) print(va(1, nil, 3)) print((va(1, 2)))
print(select(2, "a", "b", "c"), select(-1, "a", "b"))
local obj = {v = 1} function obj:add(n) self.v = self.v + n return self end
print(obj:add(2):add(3).v)
print(type(nil), type(1), type("s"), type({}), type(print), type(true))
print(tostring(nil), tostring(1.5), tostring(true), tonumber("0x10"), tonumber("  12  "), tonumber("1e2"), tonumber("abc"), tonumber("z", 36), tonumber("101", 2), tonumber("9", 8))
print(1e100, 0.1, 1/3, -0.5, 123456789012)
do local x = 1 do local x = 2 print(x) end print(x) end
print([[long
text]], [==[with ]] inside]==]) -- comment
--[[ block
comment ]] print("after")
--[==[ x ]] ]==] print('it\'s "quoted"\t\65\10end')
goes = {f = function(...) return ... end} print(goes.f(1, 2, 3)) print(#{goes.f(1, 2, 3)}, #{goes.f(1, 2, 3), 9}, #{(goes.f(1, 2, 3))})
