import {createScene, ease, whipOut} from '@launch/kit';

const S = createScene('s01-claim', 30);

// The claim: its first row is the opening frame; the second slides to a stop under it.
// The first row is on screen from frame 0: it is the thumbnail.
// Both rows are on screen from frame 0: it is the thumbnail.
S.at(0, '#s01-l2', {opacity: 1});

// The strip of real frames comes in from the right and lies across the table.
S.init('#s01-strip', {x: 1500, opacity: 0});
S.at(24, '#s01-strip', {opacity: 1});
S.tw('#s01-strip', {x: [1500, 0]}, 24, 44, ease.sharp);
S.tw('#s01-strip', {rotate: [-9, -3.4]}, 24, 44, ease.sharp);

// The line leaves; the strip is left on the paper.
whipOut(S, '#s01-l1', {at: 66, dur: 10, y: -560, fade: true});
whipOut(S, '#s01-l2', {at: 68, dur: 10, y: -560, fade: true});
S.tw('#s01-strip', {y: [0, -18]}, 66, 96, ease.soft);
S.done(96);
