// Package town is the whole world: who is here, what they built, what they said.
// It knows nothing about networks or disks, so the same code runs on a server,
// inside a browser tab (the demo) and in tests with a fake clock.
package town

import "time"

// Peer is one connected client. Send must never block; it reports false when
// the client is too far behind to keep up.
type Peer interface {
	Send(b []byte, binary bool) bool
	Kick(reason string)
}

// Store keeps named blobs. Save must be atomic per name.
type Store interface {
	Load() (map[string][]byte, error)
	Save(put map[string][]byte, del []string) error
}

const (
	Scale       = 50.0 // network units per metre
	PlotHalf    = 10.0
	MaxPieces   = 500
	MaxHomes    = 1000
	Tick        = 100 * time.Millisecond
	SeeRange    = 130.0
	HearRange   = 28.0
	VoiceRange  = 22.0
	MaxVisible  = 80
	WallW       = 192
	WallH       = 96
	SleepAfter  = 30 * 24 * time.Hour // unvisited homes are packed away after this
	ForgetAfter = 7 * 24 * time.Hour  // passers-by who left no trace
	CommonsID   = 1
)

// Piece: id, kind, x, y, z, rot, colour. x/z in half metres, y in quarter metres.
type Piece [7]int

type Look [10]uint8

// Sub is where one browser can be reached while the page is closed.
type Sub struct {
	E string `json:"e"`
	P string `json:"p"`
	A string `json:"a"`
}

type News struct {
	K string `json:"k"`           // book, water, friend, event, note
	W string `json:"w,omitempty"` // who
	M string `json:"m"`
	T int64  `json:"at"`
	F string `json:"f,omitempty"` // the sentence before it was filled in, so it can be translated
	A []any  `json:"a,omitempty"`
}

type Msg struct {
	F string `json:"f"` // handle
	N string `json:"n"`
	M string `json:"m"`
	T int64  `json:"at"`
}

type Person struct {
	Key       string          `json:"key"`
	Name      string          `json:"name"`
	Look      Look            `json:"look"`
	Created   int64           `json:"created"`
	Seen      int64           `json:"seen"`
	Friends   map[string]bool `json:"friends,omitempty"`
	Asks      map[string]bool `json:"asks,omitempty"`
	Blocks    map[string]bool `json:"blocks,omitempty"`
	NoEcho    bool            `json:"noecho,omitempty"`
	News      []News          `json:"news,omitempty"`
	Mail      []Msg           `json:"mail,omitempty"`
	Blooms    [8]int          `json:"blooms"`
	Home      int             `json:"home,omitempty"`
	Role      string          `json:"role,omitempty"` // host, helper
	Muted     int64           `json:"muted,omitempty"`
	Coins     int             `json:"coins"`
	EarnDay   string          `json:"earnDay,omitempty"`
	Earned    int             `json:"earned,omitempty"`
	EarnedFor map[string]bool `json:"earnedFor,omitempty"`
	Own       map[int]bool    `json:"own,omitempty"`     // makings
	Devices   []string        `json:"devices,omitempty"` // other keys that are also this person, here
	Claims    map[string]bool `json:"claims,omitempty"`  // friends from other towns
	From      string          `json:"from,omitempty"`    // home town, if elsewhere
	Subs      []Sub           `json:"subs,omitempty"`    // browsers that asked to be told things
	Quiet     int             `json:"quiet,omitempty"`   // bits: 1 friends, 2 plans, 4 messages are off
	Trace     bool            `json:"trace,omitempty"`
	Came      string          `json:"came,omitempty"`  // the last day this visit was counted
	Back      bool            `json:"back,omitempty"`  // has come again after the first day
	Fish      map[int][2]int  `json:"fish,omitempty"`  // kind: how many, biggest
	Model     string          `json:"model,omitempty"` // their own model, by the hash of its file
	Has       map[string]bool `json:"has,omitempty"`   // bought from the town shop
	Wear      []string        `json:"wear,omitempty"`  // what of it is on
	Pet       string          `json:"pet,omitempty"`
	PetName   string          `json:"petName,omitempty"`
	Guided    bool            `json:"guided,omitempty"` // finished the first walk round   // left something behind, so keep
}

type Entry struct {
	F  string `json:"f"`
	N  string `json:"n"`
	M  string `json:"m"`
	Fl int    `json:"fl"` // flower left with the note, -1 none
	T  int64  `json:"at"`
}

type Plant struct {
	Seed  int    `json:"s"`
	At    int64  `json:"at"`
	Water int64  `json:"w"`
	N     int    `json:"n"`
	By    string `json:"by"`
	Name  string `json:"name"`
}

type Music struct {
	BPM int          `json:"bpm"`
	On  bool         `json:"on"`
	G   [4][16]uint8 `json:"g"` // track, step, 8 notes as bits
}

type Home struct {
	ID       int             `json:"id"`
	Owner    string          `json:"owner"`
	Club     int             `json:"club,omitempty"`   // a club's house, not a person's
	Public   bool            `json:"public,omitempty"` // the town's: anyone comes in, the host builds
	Lot      int             `json:"lot"`              // -1 packed away
	Name     string          `json:"name"`
	Access   int             `json:"access"` // 0 everyone, 1 friends, 2 only me and co-builders
	Pieces   []Piece         `json:"pieces"`
	Next     int             `json:"next"`
	Book     []Entry         `json:"book,omitempty"`
	Builders map[string]bool `json:"builders,omitempty"`
	Plants   map[int]*Plant  `json:"plants,omitempty"`
	Music    Music           `json:"music"`
	Seen     int64           `json:"seen"`
	Progs    map[int]*Prog   `json:"progs,omitempty"`  // programs, by computer piece
	Labels   map[int]string  `json:"labels,omitempty"` // names programs know pieces by
	Hist     []Edit          `json:"hist,omitempty"`
}

type Gathering struct {
	ID    int             `json:"id"`
	By    string          `json:"by"`
	Name  string          `json:"name"`
	Title string          `json:"title"`
	When  int64           `json:"when"`
	Home  int             `json:"home"` // 0 = the green
	Club  int             `json:"club,omitempty"`
	Going map[string]bool `json:"going"`
	Rang  bool            `json:"rang"`
	Soon  bool            `json:"soon,omitempty"`
}

type Answer struct {
	N string `json:"n"`
	M string `json:"m"`
}

type Board struct {
	Day     string            `json:"day"`
	Q       string            `json:"q"`
	Answers map[string]Answer `json:"answers"`
}

type RunRec struct {
	F  string  `json:"f"`
	N  string  `json:"n"`
	Ms int     `json:"ms"`
	L  Look    `json:"look"`
	P  []int16 `json:"p,omitempty"` // x,z pairs at 5 Hz
}

type Echo struct {
	F string  `json:"f"`
	N string  `json:"n"`
	L Look    `json:"look"`
	T int64   `json:"at"`
	P []int16 `json:"p"` // x,z pairs at 2 Hz
}

type Report struct {
	ID    int      `json:"id"`
	By    string   `json:"by"`
	About string   `json:"about"`
	Name  string   `json:"name"`
	Why   string   `json:"why"`
	Lines []string `json:"lines"`
	T     int64    `json:"at"`
}

type Ban struct {
	Name string `json:"name"`
	T    int64  `json:"at"`
}

// State is everything about the town that is not a person or a home.
type State struct {
	Name     string           `json:"name"`
	Note     string           `json:"note"`
	Rules    string           `json:"rules,omitempty"`
	Invite   string           `json:"invite,omitempty"` // non-empty: closed town
	NextHome int              `json:"nextHome"`
	NextID   int              `json:"nextId"`
	Wall     []byte           `json:"wall"`
	WallBy   []uint16         `json:"wallBy"`
	Authors  []string         `json:"authors"`
	Music    Music            `json:"music"`
	Board    Board            `json:"board"`
	Past     []Board          `json:"past,omitempty"`
	Events   []*Gathering     `json:"events"`
	RunDay   string           `json:"runDay"`
	Runs     []RunRec         `json:"runs"`
	Best     *RunRec          `json:"best,omitempty"`
	Echoes   []Echo           `json:"echoes"`
	Reports  []Report         `json:"reports"`
	Bans     map[string]Ban   `json:"bans"`
	IPBans   map[string]int64 `json:"ipBans"`
	Score    [2]int           `json:"score"`
	Makings  map[int]*Making  `json:"makings"`
	Gates    []Gate           `json:"gates"`
	Used     map[string]int64 `json:"used"` // passes already spent

	NoScripts bool                `json:"noScripts,omitempty"`
	Listed    bool                `json:"listed,omitempty"`
	NoList    bool                `json:"noList,omitempty"`
	URL       string              `json:"url,omitempty"`
	About     string              `json:"about,omitempty"`
	Known     map[string]*Listing `json:"known,omitempty"`
	Hidden    map[string]bool     `json:"hidden,omitempty"`
	Days      []Day               `json:"days,omitempty"`
	Proj      map[string]*Project `json:"proj,omitempty"`
	Cur       string              `json:"cur,omitempty"`
	Catch     *Catch              `json:"catch,omitempty"`
	NoModels  bool                `json:"nomodels,omitempty"`
	South     bool                `json:"south,omitempty"` // seasons as south of the equator
	BadModels map[string]bool     `json:"badmodels,omitempty"`
}
