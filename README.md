# Foxfire Gambit

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/kailorks/foxfire-gambit/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/kailorks/foxfire-gambit/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

A card duel at the night market. Your rival lays its next strike face up before you play: its **omen**. Answer with a better pattern and you **snuff** it: it lands at half strength and loses its gifts. Fail, and it lands in full.

![The table: the Night Heron's omen (Run of 4) against your Run of 5](screenshots/1-snuff-the-herons-omen.jpg)

## How it plays

- **One deck of forty**: the values A to 10 in four suits, each told apart by colour *and* shape. Ember (a red flame) burns for +1 damage, Brook (a blue pool) heals 1, Thorn (a green leaf) makes the rival bleed 1 next round, Moon (a gold crescent) wards 1 this round.
- **Strike with one to five cards.** The best pattern among them counts (thirteen, from a Loose Card to a Royal Run); the other cards ride along for their suit gifts. Damage is the pattern's base, plus 1 for every 8 points of value in it, plus the gifts.
- **Snuff the omen.** A higher pattern, or the same pattern with a higher top card, snuffs it. So every hand is a choice: the big pattern that snuffs, the Moon cards that block, the Brook cards that mend, or keeping your run for next round.
- **Swap** up to three cards once a round. **Fox sense** (H) suggests an answer.
- **The Night Market Road**: eight rivals in a row, each with a quirk (Bramble's thorns bleed twice, Sable the Magpie hides one omen card, Gloam the Dice-Owl hits harder but loses everything when snuffed, the Night Heron holds eight cards). Your lantern carries its life from duel to duel, and each win offers three of twenty-four charms.
- Also: **Quick Duel** against any rival you have reached, and a seeded **Daily Duel**.

Keys: 1 to 8 choose cards, Enter strikes, S swaps, H hints, Esc clears, M mutes. Everything also works with the mouse.

## Run it

```sh
node serve.ts          # then open http://localhost:8080 in desktop Chrome
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # the hand-in
```

No build step and no network: `game/index.html` loads plain ES modules from `game/src`, each file one job, named for what it does (`rules/read-the-best-pattern-in-a-strike.js`, `rivals/the-rival-chooses-its-omen.js`, `ui/cards-slide-flip-and-snap-into-place.js`). The screenshots are real renders: `?shot=cover`, `?shot=title`, `?shot=win` and `?shot=lose` stage fixed deals with the game's own code (see `shots.json`).

All art (cards, suit marks, portraits, table) is drawn by the code here in SVG and CSS, and every sound is made with Web Audio. The fonts Caprasimo and Rubik (SIL OFL) are in `game/fonts`. MIT licence.

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
