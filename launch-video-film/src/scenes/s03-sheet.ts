import {css, defineScene, grainCss, html} from '@launch/kit/build';
import {print, shots, sheetCss} from '../lib/sheet';
import {fonts, paperCss, world} from '../world';

/**
 * The contact sheet, and the frame it is built towards.
 *
 *   240-296  the camera pulls back off the frames until the whole sheet is on the table
 *   292-310  the line is written on the sheet's margin, faint to full
 *   318-338  the chinagraph ring is drawn round one print
 *   360-378  that print grows until it is the next frame
 */
export const s03Sheet = defineScene({
  id: 's03-sheet',
  from: 240,
  frames: 138,
  runtime: 'src/scenes/s03-sheet.runtime.ts',
  css: css`
    ${fonts}
    ${paperCss}
    ${sheetCss}
    #s03-grain { background-image: ${grainCss()}; }
    #s03-table { position: absolute; left: 60px; top: 24px; width: 2188px; height: 1120px; rotate: -1.6deg; transform-origin: 0 0; }
    #s03-line { position: absolute; left: 70px; top: 1004px; color: ${world.ink}; font-family: ${world.display}; font-weight: 500; font-size: 118px; line-height: 1; letter-spacing: -0.045em; white-space: nowrap; }
    #s03-line .word { display: inline-block; }
    #s03-ring { position: absolute; left: 726px; top: 472px; width: 740px; height: 500px; overflow: visible; }
    #s03-p5 { transform-origin: 50% 50%; }
    #s03-vignette { position: absolute; inset: 0; background: radial-gradient(120% 90% at 50% 40%, rgba(0, 0, 0, 0) 58%, rgba(60, 40, 20, 0.14) 100%); }
  `,
  html: html`
    <div class="paper"></div>
    <div id="s03-table">
      ${print('s03-p1', shots.doomGame, {x: 70, y: 70, w: 636})}
      ${print('s03-p2', shots.galleryCards, {x: 776, y: 70, w: 636})}
      ${print('s03-p3', shots.doomPlate, {x: 1482, y: 70, w: 636})}
      ${print('s03-p4', shots.galleryLarge, {x: 70, y: 522, w: 636})}
      ${print('s03-p5', shots.doomCorridor, {x: 776, y: 522, w: 636})}
      ${print('s03-p6', shots.grokMark, {x: 1482, y: 522, w: 636})}
      <div id="s03-line">${['One', 'frame', 'to', 'build', 'towards.'].map((w, i) => `<span class="word" id="s03-line-${i}">${w}</span>`).join(' ')}</div>
      <svg id="s03-ring" viewBox="0 0 740 500" fill="none" aria-hidden="true">
        <path pathLength="1" d="M 376 18 C 532 14 706 88 710 238 C 714 388 548 470 360 472 C 172 474 18 388 16 242 C 14 98 180 24 338 18 C 354 17 366 17 376 18" stroke="${world.accent}" stroke-width="9" stroke-linecap="butt" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-1.4 370 250)" />
      </svg>
    </div>
    <div id="s03-vignette"></div>
    <div class="grain" id="s03-grain"></div>
  `,
});
