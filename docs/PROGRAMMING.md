# Programming the computers

Place a **Computer** in your home (Fun, while building), walk up to it and open
it. Pick an example or write your own, then press **Run**. The language is
[Lua](https://www.lua.org/manual/5.1/).

```lua
show("Press me")

on("use", function(who)
  say("Hello, " .. who.name)
end)
```

A program sets things up once, from top to bottom, and then waits for things to
happen. It runs while someone is around and rests when everybody has left. When
it starts again it starts from the top, so use `save` for what should last.

## Things that happen

| | |
|---|---|
| `on("use", function(who) end)` | Someone pressed it |
| `on("near", function(who) end)` | Someone came within four metres |
| `on("leave", function(who) end)` | They left again |
| `on("say", function(who, words) end)` | Someone nearby said something starting with `!`. `words` comes without the `!`. A computer never hears anything else |
| `on("message", function(text, from) end)` | Another computer in this home used `send` |
| `every(2, f)`, `after(5, f)` | Timers in seconds, from 0.2. Both give a number that `cancel` takes |

`who` has `who.name` and `who.id`. Names can change; ids do not.

## Doing things

| | |
|---|---|
| `show(text)` | Fill the screen, wrapping long lines. `\n` starts a new one |
| `write(line, text)` | One of the eight lines, 22 letters each |
| `clear()`, `color("mint")` | white, red, orange, yellow, green, mint, blue, purple, pink |
| `say(text)` | Speak to everyone in the home |
| `play("bells", 5)` | drums, bass, keys or bells, notes 1 to 8 |
| `send(text)` | To the other computers in this home |
| `save("best", 12)`, `load("best", 0)` | Remember text, numbers, true or false. The second value of `load` is used when there is nothing yet |
| `people()` | A list of who is within twelve metres |
| `clock()`, `date()`, `time()` | `"20:15"`, `"2027-01-31"`, seconds |
| `home`, `owner` | Their names |
| `print(...)` | Shows in the editor, for you |

## Doors, lights and moving things

While building, choose **Change**, tap a piece, then **Name**. Then:

```lua
local door = thing("door")
door:hide()          -- open: people can walk through
door:show()
door:move(0, 2, 0)   -- metres from where you built it: sideways, up, along
door:turn(1)         -- quarter turns
door:paint(9)        -- 1 to 24, along the palette
door:hidden()        -- true or false
door:reset()
```

Several pieces can share a name; they all follow. When the program stops,
everything goes back to how you built it.

## Candles

```lua
charge(who, 3, "a drink", function(who, paid)
  if paid then say("Enjoy!") end
end)
```

They are always asked first. What they pay goes into this computer's own till,
which only the owner can empty. `pay(who, 5)` gives from that till, and
`till()` says how much is in it. A program can never touch the owner's purse.

## Selling what you make

Choose the computer and its pieces under **Make an object**. The program and
the names travel with it, and work wherever it is placed. Anyone who has the
object can read its program.

## Limits

They are there so no program can slow a town down. One that hits a limit stops
and says why; nothing else notices.

- 8000 letters of program, four computers a home
- About 30,000 small steps for each event, 100,000 a second
- 256 KB of memory, and 8000 letters of saved things
- 16 timers, and talking about once every two seconds
- No coroutines, `goto`, files or network
