# Cut Loose

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/kailorks/foxfire-gambit/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/kailorks/foxfire-gambit/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

A kite-fighting card duel between rooftop cats. Your rival ties its line of kites first, face up. Tie yours underneath, slot against slot, and cut it loose. (The repository keeps the name of the game's first version.)

![Your Smoke Shadow outpulls the Queen's Royal Crown by one, and the line is ready to cut her loose](screenshots/1-shadow-the-queens-crown.jpg)

## How it plays

- **Five slots, two lines.** In each slot the stronger kite cuts the weaker one, and the gap between them is the damage. Level kites tangle. An empty slot pulls 0.
- **String.** A kite's number is both its pull and its cost. You get 18 string a round and can save up to 6, so you choose which slots to win and which to give away.
- **Neighbours matter.** Three or more rising numbers make a Climb (+2 each), one shape together a Flock (+1 each), one number together Twins (+3 each). An updraft adds 2 to both kites in its slot.
- **Four shapes**, told apart by colour and outline: Razor cuts for 2 more, Box loses 3 less when beaten, Swallow mends 2 when it cuts, Sun lifts the kites beside it.
- **Rivals you can read, and that read you.** The table says what the rival intends, which slot it guards because you cut it there last round, and where it is weak; every slot shows its result while you tie. Some cats hide kites in the cloud.
- **Eight prize kites.** Every cat flies one kite with a rule of its own: the Pinking Shears snip the combos off the kite they face, the Smoke Shadow pulls one harder than whatever it faces, the Royal Crown cuts twice as hard. In a kite fight you keep what you cut loose, so beat the cat and its prize kite flies for you; one of your prizes joins your hand each round.
- **Three paws, once a duel each**: Tug swaps two neighbouring rival kites and can break their combo, Gust steals the updraft, Knot adds 3 to one of your slots.
- **The Wind Festival**: eight cats on eight rooftops, each with a sky of its own and a trick that bends a rule. Your life carries over, and each win offers three of twenty-four trinkets. Also Quick Flight, a seeded Daily Wind, and an album of all 44 kites.

Click or drag kites, or use the keys: 1 to 9 tie, Q W E R T pick a slot, A S D use a paw, Z undoes, H hints, Enter flies, M mutes.

## Run it

```sh
node serve.ts          # then open http://localhost:8080 in desktop Chrome
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # the hand-in
```

No build step and no network. `game/src` is plain ES modules: `rules/` (combos, pulls, the clash), `duel/`, `paws/`, `rivals/`, `festival/`, `kites/`, `ui/`, `fx/`, `art/`, `audio/` and `screens/`, one job to a file. The screenshots are renders of the game itself: `?photo=table`, `title`, `win` and `loss` play a seeded duel by the game's own rules up to the moment shown (`shots.json`).

All art is drawn by the code in SVG and CSS, and every sound is made with Web Audio. The fonts Caprasimo and Rubik (SIL OFL) are in `game/fonts`. MIT licence.

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
