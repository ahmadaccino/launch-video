# launch-video

Launch films built in HyperFrames, the reference videos they were measured against, and the
tooling and agent skill for making the next one.

## Films

Every film is a HyperFrames project with the same scripts (`bun run dev`, `build`, `lint`,
`check`, `snapshot`, `render`, `diff`).

| Film | What it is | Render |
| --- | --- | --- |
| `doom-on-vercel/` | The launch film for Doom on Vercel: 25.7 s, silent, real gameplay and console output from one recorded session. Built on `@launch/kit`. | `out/doom-on-vercel.mp4` |
| `firecrawl-video/` | Firecrawl's Black Friday deal-search launch film, rebuilt against `ref/source.mp4` (19 s, 60 fps). | `out/firecrawl-launch.mp4` |
| `gemini-video/` | Google AI Studio's Gemini TTS launch film, rebuilt frame by frame against `ref/source.mp4` (92 s). | `out/gemini-video.mp4` |
| `grokbot-video-2/` | The Grok Bot and Allo launch video, rebuilt against `ref/reference.mp4` (20 s). | `out/grokbot-allo.mp4` |
| `launch-video-film/` | The launch film for this repository: 21.2 s, silent, real frames from the kit, the gallery and the other films. Built on `@launch/kit`. | `out/launch-video.mp4` |
| `synteq-video/` | The Synteq launch film, rebuilt frame-matched against `ref/film.mp4` (38.9 s, 60 fps). | `out/synteq.mp4` |
| `venmo-video/` | A Venmo film rebuilt against `ref/source.mp4` (10.7 s, 60 fps). | `out/venmo.mp4` |

## Everything else

| Path | What it is |
| --- | --- |
| `packages/kit/` | `@launch/kit`: eases, a frame-authored timeline, motion pieces, text blocks, surfaces (gradients, grain, light), the HyperFrames build, and the `lv` command every film's scripts call. |
| `packages/gallery/` | Every piece and block of the kit in one short scene each: its examples and its render test. |
| `refs/` | Five reference videos with metadata, cut lists, overview contact sheets and motion tracks. |
| `tools/` | Download a reference, read it as contact sheets, measure it to the pixel, track it, and compare a render against it. |
| `.agents/skills/launch-video/` | The skill: the standard, the film breakdowns (how each one moves), catalogues of text animation and of grounds, gradients and light, the art-direction decisions and the kit. Start there. |
| `.agents/skills/hyperframes*`, `media-use`, `reverse-any-video`, `style-sampling` | HyperFrames' own skills (`heygen-com/hyperframes`, pinned in `skills-lock.json`). |

## Setup

The repository is one Bun workspace: a single `bun.lock` and package store at the root, and
each film sees only its own dependencies.

```bash
brew install ffmpeg yt-dlp                     # and bun
pip install -r tools/requirements.txt          # opencv-python, numpy, pillow
bun install                                    # once, at the root
cd grokbot-video-2 && bun run dev              # the same scripts in every film
bun run --filter venmo-video render            # or run a film's script from the root
```

Reference frames are not committed. After cloning, rebuild the ones you need:

```bash
python3 tools/ref.py frames --ref grokbot
```

## A new film

Read `.agents/skills/launch-video/SKILL.md`. In short: write the pitch and check it, look at the
references as stills, write three worlds and build the hero frame of each as a still, pick one,
capture the real product, build scene by scene on the kit, and prove it in frames.

```bash
bun packages/kit/src/cli.ts new <name> && bun install     # a starter: three hero-frame stills
cd <name> && bun run dev
python3 tools/ref.py init <ref-name> <url>                 # add a reference to study
bun run render && ../tools/frames.sh <name>                # then tools/sheet.py out ... --project <name>
```

## Adding or refreshing a film

```bash
tools/import.sh ~/Documents/<film-folder>      # copy a film made elsewhere in, and add it to the workspace
bun install
```

It copies sources, assets, reference videos and finished renders, and leaves behind what is
rebuilt. Then give it the shared scripts and a `launch` block like the other films'. The films
imported so far have since been restructured here: re-importing one from its old folder would
overwrite that.

## Third-party material

`refs/` holds other companies' films, kept as studies, and the `*-video/` rebuilds are frame-matched
reproductions of them made to learn how they move. Their trademarks, footage and typefaces belong to
their owners. Read the licence before you reuse or republish any of it.
