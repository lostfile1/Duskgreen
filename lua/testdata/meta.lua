local V = {} V.__index = V
V.__add = function(a, b) return V.new(a.x + b.x) end V.__eq = function(a, b) return a.x == b.x end V.__lt = function(a, b) return a.x < b.x end V.__le = function(a, b) return a.x <= b.x end
V.__tostring = function(a) return "V(" .. a.x .. ")" end V.__call = function(self, n) return self.x * n end V.__len = function() return 77 end V.__unm = function(a) return V.new(-a.x) end V.__concat = function(a, b) return "cat" end
function V.new(x) return setmetatable({x = x}, V) end function V:double() return V.new(self.x * 2) end
local a, b = V.new(1), V.new(2)
print(tostring(a + b), a == V.new(1), a ~= b, a < b, a <= b, a > b, a(10), #a, tostring(-a), a .. "x", "x" .. a, tostring(b:double()))
local base = {hi = "base"} local mid = setmetatable({}, {__index = base}) local top = setmetatable({}, {__index = mid}) print(top.hi, rawget(top, "hi"))
local log = {} local p = setmetatable({}, {__index = function(t, k) return k .. "!" end, __newindex = function(t, k, v) rawset(t, k, v * 2) end}) print(p.foo) p.x = 5 print(p.x) p.x = 7 print(p.x)
print(getmetatable(a) == V, getmetatable({}))
local Animal = {} Animal.__index = Animal function Animal.new(n) return setmetatable({name = n}, Animal) end function Animal:speak() return self.name .. " makes a sound" end
local Dog = setmetatable({}, {__index = Animal}) Dog.__index = Dog function Dog.new(n) return setmetatable(Animal.new(n), Dog) end function Dog:speak() return Animal.speak(self) .. ": woof" end print(Dog.new("Rex"):speak())
local function counter() local n = 0 return {inc = function() n = n + 1 return n end, get = function() return n end} end local c, d = counter(), counter() c.inc() c.inc() d.inc() print(c.get(), d.get())
local t = {} for i = 1, 100 do t[i] = i end for i = 1, 100, 2 do t[i] = nil end local s, k = 0, 0 for _, v in pairs(t) do s = s + v k = k + 1 end print(s, k)
local h = {} for i = 1, 50 do h["k" .. i] = i end for i = 1, 49 do h["k" .. i] = nil end h.new = 1 local q = 0 for _ in pairs(h) do q = q + 1 end print(q, h.k50, h.k3)
local r = {} r[3] = "c" r[2] = "b" r[1] = "a" print(#r, table.concat(r)) local del = {a = 1, b = 2, c = 3} for k in pairs(del) do del[k] = nil end print(next(del))
print((function(...) local t = {...} return #t end)(1, 2, 3), (function() end)() == nil)
local function hanoi(n, a, b, c) if n == 0 then return 0 end return hanoi(n - 1, a, c, b) + 1 + hanoi(n - 1, c, b, a) end print(hanoi(8, "a", "b", "c"))
local sieve, primes = {}, {} for i = 2, 60 do if not sieve[i] then primes[#primes + 1] = i for j = i * i, 60, i do sieve[j] = true end end end print(table.concat(primes, " "))
