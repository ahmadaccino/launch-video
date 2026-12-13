import {css} from '@launch/kit/build';

export type World = {
  /** What fills the frame behind everything. */
  readonly ground: string;
  readonly ink: string;
  readonly muted: string;
  /** One accent, and SPEC.md says what it may touch. */
  readonly accent: string;
  readonly display: string;
  readonly mono: string;
};

export const WIDTH = 1920;
export const HEIGHT = 1080;
export const FPS = 30;

/** A: the contact sheet on a light table. The film's world once the storyline is picked. */
const sheet: World = {
  ground: '#efe9dc',
  ink: '#16130f',
  muted: '#5f564b',
  accent: '#d93b23',
  display: '"Inter", system-ui, sans-serif',
  mono: '"JetBrains Mono", monospace',
};

/** B: the projection booth. Black, a beam, light type. */
const booth: World = {
  ground: '#050506',
  ink: '#f6f1e4',
  muted: '#8f887b',
  accent: '#f2c14e',
  display: '"Inter", system-ui, sans-serif',
  mono: '"JetBrains Mono", monospace',
};

/** C: the render queue. Phosphor on near-black, mono everywhere. */
const queue: World = {
  ground: '#07100c',
  ink: '#8dffb8',
  muted: '#3d7a58',
  accent: '#c6ff4a',
  display: '"JetBrains Mono", monospace',
  mono: '"JetBrains Mono", monospace',
};

export const worlds: Record<'a' | 'b' | 'c', World> = {a: sheet, b: booth, c: queue};

/** The picked world. */
export const world = sheet;

export const fonts = css`
  @font-face {
    font-family: "Inter";
    src: url("assets/fonts/inter-text-var.woff2") format("woff2");
    font-weight: 100 900;
    font-style: normal;
    font-display: block;
  }
  @font-face {
    font-family: "JetBrains Mono";
    src: url("assets/fonts/jetbrains-mono-var.woff2") format("woff2");
    font-weight: 100 800;
    font-style: normal;
    font-display: block;
  }
`;

/** The paper, its light and its grain: one material, used by every scene in the picked world. */
export const paperCss = css`
  .paper {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(1150px 820px at 16% 6%, #fbf6ea 0%, rgba(251, 246, 234, 0) 62%),
      radial-gradient(900px 700px at 92% 104%, #e3d8c6 0%, rgba(227, 216, 198, 0) 58%),
      #efe9dc;
  }
  .grain {
    position: absolute;
    inset: 0;
    mix-blend-mode: multiply;
    opacity: 0.16;
    pointer-events: none;
  }
`;

export const display = (size: number, weight = 500) =>
  `font-family:${world.display};font-weight:${weight};font-size:${size}px;line-height:0.98;letter-spacing:-0.045em;`;
