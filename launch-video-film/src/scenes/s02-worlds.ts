import {css, defineScene, grainCss, html} from '@launch/kit/build';
import {shots, sheetCss, strip} from '../lib/sheet';
import {fonts, paperCss, world} from '../world';

/**
 * Three worlds, laid out, then two pushed away.
 *
 *   96-124   the line lands word by word
 *   108-138  three strips arrive, one after another, from the right
 *   168-186  the dark strip and the green strip are pushed off the table
 *   186-216  the paper strip is moved to the centre and grows
 *   216-240  it fills the lower half; cut to the sheet
 */
export const s02Worlds = defineScene({
  id: 's02-worlds',
  from: 96,
  frames: 144,
  runtime: 'src/scenes/s02-worlds.runtime.ts',
  css: css`
    ${fonts}
    ${paperCss}
    ${sheetCss}
    #s02-grain { background-image: ${grainCss()}; }
    #s02-line { position: absolute; left: 96px; top: 76px; color: ${world.ink}; font-family: ${world.display}; font-weight: 500; font-size: 124px; line-height: 1; letter-spacing: -0.05em; white-space: nowrap; }
    #s02-line .word { display: inline-block; }
    #s02-a { position: absolute; }
    #s02-vignette { position: absolute; inset: 0; background: radial-gradient(120% 90% at 50% 40%, rgba(0, 0, 0, 0) 58%, rgba(60, 40, 20, 0.14) 100%); }
  `,
  html: html`
    <div class="paper"></div>
    <div id="s02-line">${['One', 'world,', 'chosen', 'from', 'three.'].map((w, i) => `<span class="word" id="s02-line-${i}">${w}</span>`).join(' ')}</div>
    ${strip('s02-dark', [shots.doomGame, shots.doomCorridor, shots.doomPlate], {x: -80, y: 236, w: 480, rotate: -5.2})}
    ${strip('s02-paper', [shots.galleryLarge, shots.galleryCards, shots.galleryGradient], {x: 250, y: 402, w: 480, rotate: 1.4})}
    ${strip('s02-green', [shots.grokPhone, shots.grokCall, shots.grokMark], {x: 30, y: 586, w: 480, rotate: -2.6})}
    <div id="s02-vignette"></div>
    <div class="grain" id="s02-grain"></div>
  `,
});
