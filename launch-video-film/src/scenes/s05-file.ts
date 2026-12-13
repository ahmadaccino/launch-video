import {css, defineScene, grainCss, html} from '@launch/kit/build';
import {fonts, paperCss, world} from '../world';

/**
 * The proof: the film is a counted number of frames, each one a file.
 *
 *   474-504  the number counts up to the film's real length
 *   480-500  the line lands word by word
 *   510-520  the accent rule is drawn under it
 *   504-546  hold
 */
export const s05File = defineScene({
  id: 's05-file',
  from: 474,
  frames: 72,
  runtime: 'src/scenes/s05-file.runtime.ts',
  css: css`
    ${fonts}
    ${paperCss}
    #s05-grain { background-image: ${grainCss()}; }
    #s05-line { position: absolute; left: 100px; top: 120px; color: ${world.ink}; font-family: ${world.display}; font-weight: 500; font-size: 118px; line-height: 1; letter-spacing: -0.05em; white-space: nowrap; }
    #s05-line .word { display: inline-block; }
    #s05-count { position: absolute; left: 88px; top: 300px; color: ${world.ink}; font-family: ${world.mono}; font-weight: 500; font-size: 372px; line-height: 1; letter-spacing: -0.06em; font-variant-numeric: tabular-nums; }
    #s05-rule { position: absolute; left: 100px; top: 736px; width: 980px; height: 10px; }
    #s05-meta { position: absolute; left: 104px; top: 782px; color: ${world.muted}; font: 400 29px/1.55 ${world.mono}; letter-spacing: 0.06em; }
    #s05-vignette { position: absolute; inset: 0; background: radial-gradient(120% 90% at 50% 40%, rgba(0, 0, 0, 0) 58%, rgba(60, 40, 20, 0.14) 100%); }
  `,
  html: html`
    <div class="paper"></div>
    <div id="s05-line">${['Every', 'frame', 'is', 'a', 'file.'].map((w, i) => `<span class="word" id="s05-line-${i}">${w}</span>`).join(' ')}</div>
    <div id="s05-count">0000</div>
    <svg id="s05-rule" viewBox="0 0 980 10" fill="none" aria-hidden="true"><path pathLength="1" d="M 2 5 C 240 2, 520 8, 978 4" stroke="${world.accent}" stroke-width="6" stroke-linecap="butt" stroke-dasharray="1" stroke-dashoffset="1" /></svg>
    <div id="s05-meta">636 frames · 21.2 s · 30 fps · silent</div>
    <div id="s05-vignette"></div>
    <div class="grain" id="s05-grain"></div>
  `,
});
