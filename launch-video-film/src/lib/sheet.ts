import {css, html, style} from '@launch/kit/build';
import {world} from '../world';

/** A still of a real render, with the frame it was taken from. Shot in the repository's own films. */
export type Shot = {readonly src: string; readonly label: string};

export const shots = {
  doomGame: {src: 'assets/stills/doom-game.jpg', label: 'doom 0360'},
  doomCorridor: {src: 'assets/stills/doom-corridor.jpg', label: 'doom 0540'},
  doomPlate: {src: 'assets/stills/doom-plate.jpg', label: 'doom 0720'},
  doomGlow: {src: 'assets/stills/doom-glow.jpg', label: 'doom 0090'},
  galleryLarge: {src: 'assets/stills/gallery-large.jpg', label: 'gallery 0450'},
  galleryCards: {src: 'assets/stills/gallery-cards.jpg', label: 'gallery 0540'},
  galleryGradient: {src: 'assets/stills/gallery-gradient.jpg', label: 'gallery 0630'},
  grokPhone: {src: 'assets/stills/grok-phone.jpg', label: 'grok 0100'},
  grokCall: {src: 'assets/stills/grok-call.jpg', label: 'grok 0300'},
  grokMark: {src: 'assets/stills/grok-mark.jpg', label: 'grok 0500'},
} as const;

/** A photographic print: white border, a shadow, the frame number written under it. */
export const print = (id: string, shot: Shot, o: {x: number; y: number; w: number; rotate?: number; number?: boolean}) =>
  html`<div id="${id}" class="print" style="${style({left: o.x, top: o.y, width: o.w, rotate: `${o.rotate ?? 0}deg`})}">
    <img src="${shot.src}" alt="" data-layout-ignore />
    ${o.number === false ? '' : `<div class="no" data-layout-ignore>${shot.label}</div>`}
  </div>`;

/** A strip of three frames: film base, perforations, the frames themselves. */
export const strip = (id: string, list: readonly Shot[], o: {x: number; y: number; w: number; rotate?: number}) => {
  const frames = list
    .map(
      (shot, i) =>
        `<div class="fr" style="width:${o.w}px"><img src="${shot.src}" alt="" data-layout-ignore /><span class="fr-no" data-layout-ignore>${shot.label.split(' ')[1]}</span></div>`,
    )
    .join('');
  return html`<div id="${id}" class="strip" style="${style({left: o.x, top: o.y, rotate: `${o.rotate ?? 0}deg`})}">
    <div class="holes"></div>
    <div class="frames" style="${style({width: o.w * 3 + 28})}">${frames}</div>
    <div class="holes"></div>
  </div>`;
};

export const sheetCss = css`
  .print {
    position: absolute;
    background: #fffdf8;
    padding: 11px 11px 9px;
    box-shadow: 0 22px 44px rgba(64, 42, 20, 0.2), 0 2px 5px rgba(64, 42, 20, 0.14);
  }
  .print img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
  }
  .print .no {
    font: 400 20px/1.2 ${world.mono};
    opacity: 0.82;
    letter-spacing: 0.02em;
    color: ${world.muted};
    padding-top: 7px;
  }
  .print.ringed .no {
    color: ${world.accent};
  }
  .strip {
    position: absolute;
    background: #15110d;
    padding: 12px 18px;
    box-shadow: 0 26px 50px rgba(52, 34, 16, 0.26), 0 3px 6px rgba(52, 34, 16, 0.18);
  }
  .strip .holes {
    height: 14px;
    background: repeating-linear-gradient(90deg, ${world.ground} 0 13px, transparent 13px 33px);
  }
  .strip .frames {
    display: flex;
    gap: 14px;
    padding: 10px 0;
  }
  .strip .fr {
    position: relative;
  }
  .strip .fr img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
  }
  .strip .fr-no {
    position: absolute;
    right: 4px;
    bottom: 3px;
    font: 400 13px/1 ${world.mono};
    color: #fffdf8;
    background: rgba(12, 9, 6, 0.72);
    padding: 2px 4px;
  }
`;
