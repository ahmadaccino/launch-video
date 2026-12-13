import {css, defineScene, grainCss, html} from '@launch/kit/build';
import {print, shots, sheetCss} from '../lib/sheet';
import {fonts, paperCss, world} from '../world';

/**
 * The end card: the table, the mark, the one ring.
 *
 *   546-570  the line rises
 *   560-580  the address follows
 *   576-594  the chinagraph ring closes round the name
 *   594-636  hold (the end card is on screen for two seconds after it lands)
 */
export const s06End = defineScene({
  id: 's06-end',
  from: 546,
  frames: 90,
  runtime: 'src/scenes/s06-end.runtime.ts',
  css: css`
    ${fonts}
    ${paperCss}
    ${sheetCss}
    #s06-grain { background-image: ${grainCss()}; }
    #s06-sheet { position: absolute; left: -40px; top: -420px; width: 2188px; height: 1120px; rotate: -1.6deg; scale: 0.7; transform-origin: 0 0; filter: blur(3px); opacity: 0.55; }
    #s06-mark { position: absolute; left: 100px; top: 486px; color: ${world.ink}; font-family: ${world.display}; font-weight: 500; font-size: 148px; line-height: 0.98; letter-spacing: -0.055em; white-space: nowrap; }
    #s06-mark .word { display: inline-block; }
    #s06-url { position: absolute; left: 106px; top: 716px; color: ${world.muted}; font: 400 34px/1 ${world.mono}; letter-spacing: 0.02em; }
    #s06-ring { position: absolute; left: 30px; top: 418px; width: 1880px; height: 300px; overflow: visible; }
    #s06-vignette { position: absolute; inset: 0; background: radial-gradient(120% 90% at 50% 40%, rgba(0, 0, 0, 0) 55%, rgba(60, 40, 20, 0.16) 100%); }
  `,
  html: html`
    <div class="paper"></div>
    <div id="s06-sheet">
      ${print('s06-p1', shots.doomGame, {x: 70, y: 70, w: 636})}
      ${print('s06-p2', shots.galleryCards, {x: 776, y: 70, w: 636})}
      ${print('s06-p3', shots.grokMark, {x: 1482, y: 70, w: 636})}
      ${print('s06-p4', shots.doomPlate, {x: 70, y: 522, w: 636})}
      ${print('s06-p5', shots.galleryGradient, {x: 776, y: 522, w: 636})}
      ${print('s06-p6', shots.grokCall, {x: 1482, y: 522, w: 636})}
    </div>
    <div id="s06-mark">Made with launch-video.</div>
    <div id="s06-url">github.com/ahmadaccino/launch-video</div>
    <svg id="s06-ring" viewBox="0 0 1000 250" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <path pathLength="1" d="M 110 26 C 380 12, 660 10, 912 24 C 972 44, 988 84, 982 142 C 976 194, 950 218, 902 224 C 660 240, 360 244, 96 230 C 40 210, 20 172, 26 116 C 30 70, 58 40, 90 28 C 97 26, 104 26, 110 26" stroke="${world.accent}" stroke-width="8" stroke-linecap="butt" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-0.8 500 130)" />
    </svg>
    <div id="s06-vignette"></div>
    <div class="grain" id="s06-grain"></div>
  `,
});
