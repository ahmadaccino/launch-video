import {createScene, drawOn, drift, ease, rise} from '@launch/kit';

const S = createScene('s06-end', 30);

rise(S, '#s06-mark', {at: 4, dur: 20, y: 34, scale: 0.98});
rise(S, '#s06-url', {at: 16, dur: 16, y: 16, blur: 8});
drawOn(S, S.$('#s06-ring path'), {at: 30, dur: 18, easing: ease.inOut});
drift(S, '#s06-mark', {from: 34, to: 90, amount: 0.012});
S.done(90);
