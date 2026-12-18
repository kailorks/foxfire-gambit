// The eight rivals of the night market, in the order the road meets them. Each one has a life total,
// a quirk that bends one rule (written the same way as a charm), a temper the rival's omen choice
// follows, and a look for its portrait.
export const RIVALS = [
  {
    id: 'pip', name: 'Pip', title: 'the Lamp-Hare', life: 30, kind: 'hare', fur: '#c9a27a', coat: '#4f7cac',
    quirk: 'New to the table: no tricks.', line: 'Is it my turn? I think it is my turn!',
    temper: { greed: 1, guard: 0.5, mend: 0.5, spite: 0.5, pride: 0.2, thrift: 0.6, sloppy: 5 },
  },
  {
    id: 'bramble', name: 'Bramble', title: 'the Hedge-Witch', life: 34, kind: 'badger', fur: '#5d5a58', coat: '#3c7d3f',
    quirk: 'Her Thorn cards bleed 2 each.', line: 'Every hedge has its prickles, little fox.',
    weigh: (t) => { t.sting += t.gifts.thorn; },
    temper: { greed: 1, guard: 0.6, mend: 0.6, spite: 1.6, pride: 0.4, thrift: 0.8, sloppy: 3 },
  },
  {
    id: 'mirela', name: 'Mirela', title: 'of the Mill-Brook', life: 36, kind: 'otter', fur: '#7a5236', coat: '#2a6fb8',
    quirk: 'Her Brook cards heal 2 each.', line: 'The river always comes back round.',
    weigh: (t) => { t.heal += t.gifts.brook; },
    temper: { greed: 0.9, guard: 0.8, mend: 1.5, spite: 0.6, pride: 0.5, thrift: 0.8, sloppy: 2.5 },
  },
  {
    id: 'sable', name: 'Sable', title: 'the Magpie', life: 38, kind: 'magpie', fur: '#1d1f2b', coat: '#3d3f63',
    quirk: 'Hides one card of every omen face down.', line: 'Shiny. Mine. You will never know which.',
    hideOne: true,
    temper: { greed: 1.1, guard: 0.6, mend: 0.6, spite: 0.8, pride: 0.8, thrift: 0.7, sloppy: 2 },
  },
  {
    id: 'cinder', name: 'Old Cinder', title: 'the Kiln-Cat', life: 40, kind: 'cat', fur: '#d07a35', coat: '#8b2b1a',
    quirk: 'His Ember cards burn for +2.', line: 'Come closer. The kiln is warm.',
    weigh: (t) => { t.damage += t.gifts.ember; },
    temper: { greed: 1.4, guard: 0.4, mend: 0.4, spite: 0.6, pride: 0.6, thrift: 0.6, sloppy: 2 },
  },
  {
    id: 'moths', name: 'The Moth Sisters', title: 'of the Lamp Post', life: 38, kind: 'moth', fur: '#d8cdb5', coat: '#6c5a8e',
    quirk: 'Start every round with 3 ward.', line: 'We go where the light is. We go together.',
    roundWard: 3,
    temper: { greed: 1, guard: 1.2, mend: 0.8, spite: 0.8, pride: 0.9, thrift: 0.8, sloppy: 1.5 },
  },
  {
    id: 'gloam', name: 'Gloam', title: 'the Dice-Owl', life: 42, kind: 'owl', fur: '#8a7458', coat: '#4b3b6b',
    quirk: 'Omens hit +4, but a snuffed omen deals nothing.', line: 'Fortune favours the owl who bets it all.',
    weigh: (t) => { t.damage += 4; }, snuffToNothing: true,
    temper: { greed: 1.3, guard: 0.5, mend: 0.5, spite: 0.7, pride: 1.4, thrift: 0.5, sloppy: 1 },
  },
  {
    id: 'heron', name: 'The Night Heron', title: 'Keeper of the Market', life: 50, kind: 'heron', fur: '#3b4a6b', coat: '#1a2340',
    quirk: 'Holds 8 cards. Every Run hits +3.', line: 'The market closes when I say it closes.',
    handSize: 1,
    weigh: (t) => { if (['run3', 'run4', 'run5', 'royal'].includes(t.pattern.id)) t.damage += 3; },
    temper: { greed: 1.2, guard: 0.8, mend: 0.8, spite: 0.8, pride: 1.2, thrift: 0.7, sloppy: 0.6 },
  },
];

export const RIVAL_BY_ID = Object.fromEntries(RIVALS.map((rival) => [rival.id, rival]));
