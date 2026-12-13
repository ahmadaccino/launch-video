import {camera, createScene, drawOn, ease, wordReveal} from '@launch/kit';

const S = createScene('s03-sheet', 30);

// Arrive already among the frames, then pull back until the sheet is the picture.
const cam = camera(S, S.$('#s03-table'), {frame: [1920, 1080], x: 520, y: 260, zoom: 1.55});
cam.to(0, 58, {x: 1125, y: 645, zoom: 0.8}, ease.inOut);
cam.creep(58, 130, 0.018);

// The line is written on the sheet's margin.
wordReveal(S, 's03-line', 5, {at: 52, style: 'ink', gap: 3.5});

// The editor's ring, then the print it rings becomes the frame.
drawOn(S, S.$('#s03-ring path'), {at: 80, dur: 22, easing: ease.inOut});
S.tw('#s03-p5', {scale: [1, 3.4]}, 120, 138, ease.travel);
S.done(138);
