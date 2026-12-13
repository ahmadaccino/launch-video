import {css, defineScene, grainCss, html} from '@launch/kit/build';
import {shots, sheetCss, strip} from '../lib/sheet';
import {fonts, paperCss, world} from '../world';

/**
 * The claim, on the light table.
 *
 *   0-30    "This film is" is there from the first frame; "source code." slides to a stop under it
 *   30-66   read it; the strip of frames comes in from the right and lies across the table
 *   66-84   the line is thrown off upward
 *   84-96   the strip is left alone on the paper
 */
export const s01Claim = defineScene({
  id: 's01-claim',
  from: 0,
  frames: 96,
  runtime: 'src/scenes/s01-claim.runtime.ts',
  css: css`
    ${fonts}
    ${paperCss}
    ${sheetCss}
    #s01-grain { background-image: ${grainCss()}; }
    .s01-line { position: absolute; left: 100px; color: ${world.ink}; font-family: ${world.display}; font-weight: 500; font-size: 206px; line-height: 0.96; letter-spacing: -0.05em; white-space: nowrap; }
    .s01-line .word { display: inline-block; }
    #s01-l1 { top: 214px; }
    #s01-l2 { top: 442px; }
    #s01-strip { position: absolute; left: 40px; top: 700px; }
    #s01-vignette { position: absolute; inset: 0; background: radial-gradient(120% 90% at 50% 40%, rgba(0, 0, 0, 0) 58%, rgba(60, 40, 20, 0.14) 100%); }
  `,
  html: html`
    <div class="paper"></div>
    <div id="s01-l1" class="s01-line">${['This', 'film', 'is'].map((w, i) => `<span class="word" id="s01-l1-${i}">${w}</span>`).join(' ')}</div>
    <div id="s01-l2" class="s01-line">${['source', 'code.'].map((w, i) => `<span class="word" id="s01-l2-${i}">${w}</span>`).join(' ')}</div>
    ${strip('s01-strip', [shots.doomGame, shots.galleryCards, shots.grokCall], {x: 0, y: 0, w: 520, rotate: -3.4})}
    <div id="s01-vignette"></div>
    <div class="grain" id="s01-grain"></div>
  `,
});
