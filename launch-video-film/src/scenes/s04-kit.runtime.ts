import {createScene, ease, drift, wordReveal} from '@launch/kit';

const S = createScene('s04-kit', 30);

// The print is the frame; the line lands over it, a row at a time.
wordReveal(S, 's04-l1', 3, {at: 10, style: 'on', gap: 4});
wordReveal(S, 's04-l2', 2, {at: 20, style: 'on', gap: 4});
drift(S, '#s04-plate', {from: 0, to: 96, amount: 0.06});

// A strip of other frames wipes across, into the paper world.
S.tw('#s04-strip', {x: [2100, -1500]}, 78, 96, ease.inHard);
S.done(96);
