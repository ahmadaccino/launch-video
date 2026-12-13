import {createScene, ease, wordReveal, whipOut} from '@launch/kit';

const S = createScene('s02-worlds', 30);

wordReveal(S, 's02-line', 5, {at: 8, style: 'on', gap: 5});

// Three strips of real frames arrive from the right, one after another.
// They are already on the table at the cut; each settles into place, one after another.
const settle = (sel: string, at: number, from: number) => {
  S.init(sel, {x: from});
  S.tw(sel, {x: [from, 0]}, at, at + 16, ease.sharp);
};
settle('#s02-dark', 0, 120);
settle('#s02-paper', 6, 180);
settle('#s02-green', 12, 240);

// Two are pushed away; the paper world is left.
whipOut(S, '#s02-dark', {at: 72, dur: 12, y: -780, fade: true});
whipOut(S, '#s02-green', {at: 76, dur: 12, x: -1500, fade: true});

// It moves to the centre and grows; the film goes into it.
S.tw('#s02-paper', {x: [0, -60], y: [0, -52], scale: [1, 1.18]}, 84, 104, ease.inOut);
S.tw('#s02-paper', {scale: [1.18, 1.7], rotate: [1.4, 0]}, 104, 144, ease.soft);
S.done(144);
