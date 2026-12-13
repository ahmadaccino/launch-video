import path from 'node:path';
import {buildFilm, defineFilm} from '@launch/kit/build';
import {s01Claim} from './scenes/s01-claim';
import {s02Worlds} from './scenes/s02-worlds';
import {s03Sheet} from './scenes/s03-sheet';
import {s04Kit} from './scenes/s04-kit';
import {s05File} from './scenes/s05-file';
import {s06End} from './scenes/s06-end';
import {FPS, HEIGHT, WIDTH, fonts, worlds} from './world';

/**
 * The launch film for launch-video (1920 x 1080, 30 fps, silent).
 *
 * A launch film is decided before it is rendered. On a photographer's light table: the claim,
 * three worlds of real frames, one chosen, the contact sheet, the chinagraph ring, and the
 * number of frames the film is. The join is the ring: a print opens until it is the next frame.
 */
export const film = defineFilm({
  id: 'launch-video-film',
  title: 'launch-video',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  background: worlds.a.ground,
  sharedCss: fonts,
  scenes: [s01Claim, s02Worlds, s03Sheet, s04Kit, s05File, s06End],
});

await buildFilm(film, path.resolve(import.meta.dir, '..'));
