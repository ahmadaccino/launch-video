import {count, createScene, drawOn, ease, wordReveal} from '@launch/kit';

const S = createScene('s05-file', 30);

count(S, S.$('#s05-count'), {at: 2, dur: 30, from: 0, to: 636, format: (n) => String(Math.round(n)).padStart(4, '0')});
wordReveal(S, 's05-line', 5, {at: 6, style: 'on', gap: 4});
drawOn(S, S.$('#s05-rule path'), {at: 38, dur: 12, easing: ease.inOut});
S.done(72);
