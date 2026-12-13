import {css, defineScene, grainCss, html} from '@launch/kit/build';
import {shots, sheetCss, strip} from '../lib/sheet';
import {fonts, world} from '../world';

/**
 * Inside the chosen frame: the kit's own output, at the size of the frame.
 *
 *   378-394  the print is the frame; the line arrives over it
 *   420-456  read it; the print creeps
 *   456-474  a strip of other frames wipes across, into the paper
 */
export const s04Kit = defineScene({
  id: 's04-kit',
  from: 378,
  frames: 96,
  runtime: 'src/scenes/s04-kit.runtime.ts',
  css: css`
    ${fonts}
    ${sheetCss}
    #s04-grain { background-image: ${grainCss()}; }
    #s04-plate { position: absolute; inset: -30px; overflow: hidden; }
    #s04-plate img { display: block; width: 100%; height: 100%; object-fit: cover; }
    .s04-line { position: absolute; left: 100px; color: #f2ecdd; font-family: ${world.display}; font-weight: 500; font-size: 150px; line-height: 0.98; letter-spacing: -0.05em; white-space: nowrap; }
    .s04-line .word { display: inline-block; }
    #s04-strip { position: absolute; }
  `,
  html: html`
    <div id="s04-plate"><img src="${shots.doomCorridor.src}" alt="" /></div>
    <div id="s04-row1" class="s04-line" style="top: 96px">${['Every', 'move', 'measured,'].map((w, i) => `<span class="word" id="s04-l1-${i}">${w}</span>`).join(' ')}</div>
    <div id="s04-row2" class="s04-line" style="top: 258px">${['then', 'written.'].map((w, i) => `<span class="word" id="s04-l2-${i}">${w}</span>`).join(' ')}</div>
    ${strip('s04-strip', [shots.doomPlate, shots.grokMark, shots.galleryGradient], {x: 0, y: 596, w: 470, rotate: -7})}
    <div class="grain" id="s04-grain"></div>
  `,
});
