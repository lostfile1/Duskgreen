# Porchlight

A small 3D town that opens in a browser. People walk around it, talk, build
homes, make things and trade them. Anyone can run a town, and towns connect to
each other through gates, so a person keeps one identity across all of them.
No company sits in the middle.

This project was built with AI assistance.

## Run a town

    ./porchlight

Open http://localhost:8420. The terminal prints a host code; go in, open
**You**, scroll to the end and enter it to become the host. Everything is kept
in `porchlight-data`. Stop it with Ctrl+C.

| Option | What it does |
|---|---|
| `-addr :8420` | Address to listen on |
| `-data folder` | Where the town is kept |
| `-name "Hollow Pines"` | Name of the town |
| `-domain town.example.org` | Only accept sign-ins for this address. Set it on any public town |
| `-cert` / `-key` | Serve HTTPS directly; the files are re-read hourly |
| `-proxy` | Trust the address headers of a proxy in front |
| `-max 500`, `-per-ip 12` | Limits on people |

### Put it on the internet

Voice and VR only work over HTTPS (a browser rule). The easy way is Caddy,
which gets certificates by itself:

    town.example.org {
        reverse_proxy localhost:8420
    }

    ./porchlight -addr 127.0.0.1:8420 -proxy -domain town.example.org

To keep it running, use a systemd service with `Restart=always` and a
`WorkingDirectory` that holds the data folder.

### Look after it

- Changes are saved every five seconds. Each file is written whole and swapped
  in, with the previous copy kept beside it.
- One backup archive a day goes to `porchlight-data/backups`, last seven kept.
  To restore: stop the server, unpack one over the data folder, start again.
  Copy the backups to another disk too.

## Why it is built this way

| What went wrong elsewhere | What this does |
|---|---|
| Empty worlds (Horizon Worlds, Decentraland) | One green where everyone arrives, never split into copies. Things people leave behind still work when they are gone: notes, drawings, plants, guestbooks, ghost races, labelled echoes of real visitors. Plans with a bell, so people come at the same time |
| Nothing to do | **Now** always lists real things to do at this moment, with a button that takes you there |
| Hours of learning, downloads, headsets (Second Life, Horizon) | A link, a name, and you are in. Works on phones. VR is optional |
| Ghost streets of abandoned buildings (Second Life) | Homes unvisited for 30 days are packed away whole and come back when their owner does |
| Lag from unlimited user content (VRChat, Second Life) | Everything is made from 45 shared shapes. 500 pieces a home; drawing resolution drops before frame rate does |
| Harassment (VRChat, Horizon) | Blocks are mutual, instant and enforced by the server. Voice is off until you turn it on. Nobody can stand in your face. Private messages are for friends. Homes can be locked. Reports carry the last lines said |
| Land and coin speculation (Decentraland) | Land is free, one home each. Candles are earned by taking part and can never be bought or cashed out |
| It shut down and took everything (AltspaceVR, Rec Room) | Every town is somebody's own server. Homes export as JSON and GLB. Objects are signed by their maker and move between towns |

## What makes it a metaverse

Live and persistent 3D world; presence through avatars, voice and gestures;
one identity, friends list, block list and belongings across separately run
towns; things made by the people in it; an economy; open formats; optional VR.

### How identity travels

Your key is made in your browser at your first town and never leaves it. At a
gate, that town's page signs a pass: "the browser holding this is me, at that
one town, for ten minutes". The next town checks the signature, spends the
pass, and ties its own local key to your real one. No town can act as you
anywhere else. Candles stay in the town where they were earned, so a town that
prints them cannot spoil the others.

## Limits worth knowing

- Clear browser data without saving your key (**You**, then **Copy my key**)
  and that identity is gone. Nobody can reset it.
- Voice and chat pass through the town's server and are not end-to-end
  encrypted. Whoever hosts a town could read them.
- Keys are free, so a banned person can return with a new one from another
  address. For a private group, set an invite code.
- A town is for hundreds of people, not millions. Growth is more towns.
- A purchased object is a record of who made it and who has it, not copy
  protection.
- VR has been tested with an emulated headset, not a real one.

## Build it

Go 1.24 or newer, and Node for the client.

    cd web && npm install && node build.mjs && cd .. && go build -o porchlight .
    go test ./...
    go run ./cmd/crowd -n 200 -for 1m      # fill a test town (start it with -proxy)

`town/` is the whole world and knows nothing of networks; `ws/` is the
WebSocket server; `web/src/` is the client. The server uses only Go's standard
library. The client uses three.js, tweetnacl and the Overpass font.

MIT licence.
