package town

// AddExamples furnishes a street for the single-player demo. The homes are
// named as examples, so nobody mistakes them for real neighbours.
func (t *Town) AddExamples() {
	if len(t.Homes) > 1 {
		return
	}
	for i, n := range []string{"Example cottage", "Example workshop", "Example studio", "Example garden", "Example tower", "Example castle", "Example windmill", "Example treehouse"} {
		h := &Home{ID: t.St.NextHome, Owner: "example", Lot: -1, Name: n, Seen: t.Now().Unix(), Plants: map[int]*Plant{}, Music: firstTune()}
		t.St.NextHome++
		add := func(kind, x, y, z, rot, col int) {
			h.Pieces = append(h.Pieces, Piece{len(h.Pieces) + 1, kind, x, y, z, rot, col})
		}
		switch i {
		case 3:
			for x := -14; x <= 14; x += 7 {
				for z := -14; z <= 7; z += 7 {
					add([]int{25, 29, 28}[(x+z+99)%3], x, 0, z, 0, []int{4, 15, 11, 10}[(x*3+z+99)%4])
				}
			}
			add(39, 0, 0, 0, 0, 0)
			for x := -12; x <= 12; x += 8 {
				add(kStrings, x, 0, 14, 0, 0)
			}
			for x := -18; x <= 18; x += 4 {
				add(kFence, x, 0, -19, 0, 0)
			}
			add(kLamp, 6, 0, 16, 0, 6)
			add(31, -6, 0, 11, 2, 5)
		case 4:
			for f := 0; f < 4; f++ {
				y := f * 12
				for x := -2; x <= 2; x += 4 {
					for z := -4; z <= 0; z += 4 {
						add(kFloor, x, y, z, 0, 2)
					}
					k := kWindow
					if f == 0 && x == 2 {
						k = kDoor
					}
					add(k, x, y, 2, 0, []int{1, 9, 14, 21}[f])
					add(kWall, x, y, -6, 2, []int{1, 9, 14, 21}[f])
				}
				for z := -4; z <= 0; z += 4 {
					add(kWindow, -4, y, z, 3, []int{1, 9, 14, 21}[f])
					add(kWall, 4, y, z, 1, []int{1, 9, 14, 21}[f])
				}
			}
			for x := -2; x <= 2; x += 4 {
				for z := -4; z <= 0; z += 4 {
					add(kFloor, x, 48, z, 0, 18)
				}
			}
			add(43, 0, 49, -2, 0, 9)
			add(kLamp, 6, 0, 8, 0, 6)
			for z := 5; z < 20; z += 2 {
				add(kSlab, 1, 0, z, 0, 2)
			}
		default:
			h.Pieces = building([]int{0, 1, 2, 0, 0, 4, 5, 11}[i])
		}
		h.Next = len(h.Pieces)
		t.Homes[h.ID] = h
		t.place(h)
		t.touchHome(h)
	}
	cafe := t.newHome(6, "The café")
	cafe.Owner, cafe.Public = "public", true
	if t.place(cafe) {
		t.keepHome(cafe)
	}
	for id, h := range t.Homes {
		if id == CommonsID || h.Owner != "example" {
			continue
		}
		n := 0
		for _, p := range h.Pieces {
			if p[1] == kPlanter {
				h.Plants[p[0]] = &Plant{Seed: (n*3 + id) % 8, At: t.Now().Unix() - int64(3600*[]int{30, 9, 2, 22}[n%4]), Water: t.Now().Unix() - 25000, By: "example", Name: "Example"}
				n++
			}
		}
	}
	t.touchTown()
}
