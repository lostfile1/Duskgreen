# Duskgreen

[![Tests](https://github.com/lostfile1/Duskgreen/actions/workflows/test.yml/badge.svg)](https://github.com/lostfile1/Duskgreen/actions/workflows/test.yml)

A small 3D town that opens in a browser. People walk around it, talk, build
homes, make things and trade them. Anyone can run a town, and towns connect to
each other through gates, so a person keeps one identity across all of them.
No company sits in the middle.

![People around the fire on the green, with the shared drawing wall behind](docs/green.jpg)

| Take a free home | Build in it |
|---|---|
| ![A cottage with its porch light on](docs/home.jpg) | ![Furnishing a room](docs/build.jpg) |

<img src="docs/phone.jpg" width="260" alt="The same town on a phone">

The people in these pictures are test characters. This project was built with
AI assistance.

## Run a town

Get it from the [Releases page](https://github.com/lostfile1/Duskgreen/releases/latest),
unpack it, and in its folder run

    ./duskgreen

Open http://localhost:8420. The terminal prints a host code; go in, open
**You**, choose **Host** and enter it to become the host. Everything is kept
in `duskgreen-data`. Stop it with Ctrl+C.

| Option | What it does |
|---|---|
| `-addr :8420` | Address to listen on |
| `-data folder` | Where the town is kept |
| `-name "Hollow Pines"` | Name of the town |
| `-domain town.example.org` | Only accept sign-ins for this address. Set it on any public town |
| `-cert` / `-key` | Serve HTTPS directly; the files are re-read hourly |
| `-captions address` | Speech program for live captions, see below |
| `-alert-webhook address`, `-alert-mail-to address`, `-smtp host:port` | Tell you when a report is waiting and no host or helper is in town, see below |
| `-proxy` | Trust the address headers of a proxy in front |
| `-max 500`, `-per-ip 12` | Limits on people |

### Put it on the internet

Voice, VR and notifications only work over HTTPS (a browser rule). On Linux
with systemd, the installer does all of it: https certificates, starting with
the computer, and restarting after a crash.

    sudo ./install.sh --domain town.example.org --name "Hollow Pines"

The name has to point at your computer, and ports 80 and 443 have to reach it.
Leave out `--domain` for a town on your own network. Run it again with a newer
download to upgrade; `--uninstall` removes it and keeps the town. If you
already have a web server, use `--no-caddy` and forward to port 8420,
WebSockets included.

By hand, with Caddy:

    town.example.org {
        reverse_proxy 127.0.0.1:8420
    }

    ./duskgreen -addr 127.0.0.1:8420 -proxy -domain town.example.org

### Captions for voice

People who cannot hear, or cannot listen right now, can read what is said near
them. A speech program on your own computer writes it down; nothing is sent
anywhere else and nothing is kept. With
[whisper.cpp](https://github.com/ggml-org/whisper.cpp) built and a model
downloaded:

    whisper-server -m models/ggml-base.bin --port 8080
    ./duskgreen -captions http://127.0.0.1:8080/inference

Each person turns captions on under **You**, **Settings**, and anyone who turns their voice on
is told the town writes captions. Any program that takes a WAV file the same way
and answers `{"text": "..."}` will do. One phrase is handled at a time, so a
busy town needs a small model or a fast computer.

### Languages

English, Spanish, French, German and Portuguese, chosen from the browser and
changeable at the door or under **You**, **Settings**. All but English were translated by AI
and could use a native speaker's eye. To add one, copy a file in
`web/src/lang`, translate it and list it in `web/src/i18n.js`;
`node test/strings.mjs` says what is missing. What people write themselves is
not translated.

### Is anyone coming back?

Under **You**, **Host**, **Visitors** shows how many people came each day, how many were
new, and how many newcomers returned on a later day. That last number is the
one that says whether a town is working. Only counts are kept: nothing in them
says who anyone is.

### Public buildings

Under **You**, **Host**, the host can add buildings that belong to the town: a café, a
library, a hall. Anyone can walk in, plans can be held there, and only the
host and helpers can build in them. Whatever their vending machines earn goes
towards the town's current project.

### People's own models

Under **You**, **Look**, anyone can wear a model of their own instead of the built-in
look: a `.vrm` file (VRoid Studio and most avatar tools make these) or a plain
`.glb`. VRM models (1.0 and the older 0.x) walk, sit, wave and blink, and
their faces follow gestures; a plain GLB plays its own
animations if they are named idle, walk, run, jump, sit or dance, and
otherwise glides.

- Every model is brought to the normal height, so nobody can be a giant.
- Files compressed with Draco or Meshopt are fine. Basis (KTX2) textures are
  not.
- The town checks a file before keeping it: one self-contained file, at most
  150,000 triangles, 16 MB unless you change it with `-model-mb` (0 switches
  the feature off). `-model-space-mb` caps the disk all models may use (2048).
- Each visitor can hide other people's models, for everyone or for one person.
  Phones load fewer of them, and only for people close by.
- The host can switch own models off under **You**, **Host**, or take one person's
  model out of the town from their card; that file cannot be worn there again.
- Files live in `duskgreen-data/models` and are **not** in the daily backup:
  everyone keeps their own copy in their browser and sends it again if needed.
- You are hosting what people upload. The page reminds them to use only
  models they have the right to use, and points it out when a VRM's licence
  says only its author may wear it, but it cannot judge that for you.

### Empty lots

Anyone choosing a home can take **Empty lot** instead of a building: bare
ground to build on from nothing. An existing home can be cleared the same way
under Home, Another building.

### House rules

Under **You**, **Host**, the host can write rules that newcomers see and agree to before
they come in, and that everyone sees again when they change.

### Being found

Under **You**, **Host**, the host can list the town and introduce it to one other. Towns
pass on the ones they know, and each is asked directly before it is shown, so
nobody can list a town that does not want it. There is no central list. Any
host can hide a town from their own visitors, or not show the list at all.

### The shop, pets and the first minute

- **Explore, Shop** sells things to wear, pets that follow you, and a few
  pieces of furniture. Everything costs candles, and candles are only ever
  earned in town (fishing, helping the town, turning up): there is nothing to
  buy with real money, and no way to add one without changing the code.
- Anything worn or any pet can be tried on before buying. Pets can be named.
- A newcomer gets five small things to try (walk, look, wave, say hello, take
  a home) and five candles for finishing. It can be skipped.

### Seasons and weather

The town follows the calendar: blossom in spring, orange trees in autumn, snow
on the ground in winter, with rain, snow, falling leaves or petals now and
then. Everyone in a town sees the same weather at the same moment. Under
**You**, **Host**, choose whether the seasons follow the north or the south of
the world; each visitor can switch the effects off under **Settings**.

### When someone makes a mess

- A report reaches you even when you are away. Hosts and helpers who turned
  on notifications get one on their phone. To be told some other way, start
  the town with `-alert-webhook https://...` (a Discord or Slack webhook
  address works) or with `-smtp mail.example.org:587 -alert-mail-to
  you@example.org`, giving the mail server's name and password in the
  `DUSKGREEN_SMTP_USER` and `DUSKGREEN_SMTP_PASS` environment variables.
  These are only used when no host or helper is in town, and at most once
  every two minutes.

- **Home, Recent changes**: an owner can take back one person's changes to
  their home without touching anybody else's.
- **You, Town log**: what people did to shared things. It never holds what
  they said or where they went.
- On a person: what they did, undo all their building, clear their drawings
  and notes, mute, send out, ban.
- Computers can be switched off for the whole town.

### Notifications

People can choose to hear when a friend arrives, a plan is about to start, or
someone leaves them a message, even with the page closed. The town sends these
straight to the browser's own push service (Google, Mozilla, Apple or
Microsoft), encrypted so that service cannot read them, and only a few a day
to each person. On iPhone and iPad the page has to be added to the Home Screen
first. The town's sending key is `push.pem` in the data folder; if it is lost,
people have to turn notifications on again.

### Look after it

- Changes are saved every five seconds. Each file is written whole and swapped
  in, with the previous copy kept beside it.
- One backup archive a day goes to `duskgreen-data/backups`, last seven kept.
  To restore: stop the server, unpack one over the data folder, start again.
  Copy the backups to another disk too.

## Program it

Homes can have computers that run Lua: doors that open for friends, vending
machines, quizzes, games. See [Programming the computers](docs/PROGRAMMING.md).

## Why it is built this way

| What went wrong elsewhere | What this does |
|---|---|
| Empty worlds (Horizon Worlds, Decentraland) | One green where everyone arrives, never split into copies. Things people leave behind still work when they are gone: notes, drawings, plants, guestbooks, ghost races, labelled echoes of real visitors. Plans with a bell, so people come at the same time. Photos carry a link that brings friends to the very spot |
| Everyone starts with an empty lot | A finished home from the first minute, from twelve kinds: cottage, castle, windmill, treehouse and more |
| Nothing to work towards | The town builds things together: a fountain, a stage that carries your voice, a clock tower, a lighthouse, a big wheel to ride. Everyone chips in candles, and the helpers' names stay on it |
| Nothing to do alone | A pond with eighteen things to catch, some only at night and one only when three people fish together, and a book to collect them in |
| Nothing to do | **Explore** always lists real things to do at this moment, with a button that takes you there. Tag, hide and seek, and draw and guess start in one tap |
| No reason to come back | Clubs: a few people with a house they build together, a chat that waits for you, and their own plans |
| Hours of learning, downloads, headsets (Second Life, Horizon) | A link, a name, and you are in. Works on phones. VR is optional |
| Ghost streets of abandoned buildings (Second Life) | Homes unvisited for 30 days are packed away whole and come back when their owner does |
| Lag from unlimited user content (VRChat, Second Life) | Everything is made from 63 shared shapes. 500 pieces a home; drawing resolution drops before frame rate does |
| Harassment (VRChat, Horizon) | Blocks are mutual, instant and enforced by the server. Voice is off until you turn it on. Nobody can stand in your face. Private messages are for friends. Homes can be locked. Reports carry the last lines said |
| Nothing for makers to do beyond decorating | Computers anyone can program, and objects people make, sell and carry between towns |
| Land and coin speculation (Decentraland) | Land is free, one home each. Candles are earned by taking part and can never be bought or cashed out. What they are mostly for is building things the whole town shares |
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

- Your key is your account. The town reminds you to save it, but if you clear
  your browser's data without a copy, that identity is gone. Nobody can reset it.
- Voice and chat pass through the town's server and are not end-to-end
  encrypted. Whoever hosts a town could read them.
- Keys are free, so a banned person can return with a new one from another
  address. For a private group, set an invite code.
- A town is for hundreds of people, not millions. Growth is more towns.
- A purchased object is a record of who made it and who has it, not copy
  protection.
- The list of towns shows places run by strangers. Being on it is not a
  recommendation.
- VR has been tested with an emulated headset, not a real one.
- Own models have been tried with one real VRM 1.0 model and with generated
  test files. Models from other tools may sit, walk or scale oddly.
  The older VRM 0.x format and Draco and Meshopt compression have only been
  tried with small generated files, not with models from real tools.
- Hats, pets and shop furniture belong to one town; they do not travel
  through gates.
- Alert emails have been tested against a stand-in mail server, not a real
  one.

## Build it

Go 1.24 or newer, and Node for the client.

    cd web && npm install && node build.mjs && cd .. && go build -o duskgreen .
    go test ./...
    ./build.sh 0.8.0                       # downloads for every system, in release/
    go run ./cmd/crowd -n 200 -for 1m      # fill a test town (start it with -proxy)

`town/` is the whole world and knows nothing of networks; `ws/` is the
WebSocket server; `push/` sends notifications; `lua/` runs
people's programs, counting every step and byte; `web/src/` is the client. The server uses only Go's standard
library. The client uses three.js, tweetnacl and the Overpass font.

MIT licence.
