# launch-video-film

The launch film for `launch-video` itself: 21.2 s, silent, 1920 x 1080 at 30 fps, built from
`src/` on `@launch/kit`.

It is a film about how these films get made. On a photographer's light table: the claim, three
worlds of real frames, one chosen, a contact sheet larger than the frame, a chinagraph ring round
one print, and the number of frames the film is. Every picture in it is a still of a render from
this repository (`doom-on-vercel`, `grokbot-video-2`, `packages/gallery`); the frame numbers on
the prints are the frames those stills were taken from.

```bash
bun run dev        # build, then the HyperFrames preview
bun run check      # the gate
bun run render     # out/launch-video.mp4
```

`STORYLINES.md` holds the three worlds and the pick; `SPEC.md` the picked film as numbers.
`ANNOUNCEMENT.md` is the launch post draft (not posted).
