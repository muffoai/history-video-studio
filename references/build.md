# Gate 5 · Building the film

Start from `templates/player.html`. Keep the engine blocks exactly as they are. Edit only the palette, `<body>` settings, `<svg id="cast">` and the shots.

## `<body>` settings

| Attribute | Values | Default |
|---|---|---|
| `data-format` | `vertical` (1080×1920) · `wide` (1920×1080) | vertical |
| `data-look-fps` | `12` hand-drawn feel · `0` smooth | 12 |
| `data-cap-words` | max words per caption chunk | 3 vertical, 7 wide |
| `data-boil` | `1` wobbling ink lines · `0` off | 1 |
| `data-mood` | sound bed: `dark` · `epic` · `calm` · `none` | dark |
| `data-voice-lang` | language for "Play with voice": `en-US`, `en-GB`, `hi-IN`, `ur-PK`… | en-US |
| `data-voice-rate` | browser voice speed | 1 |

Set every shot's `viewBox` to match the format: `0 0 1080 1920` or `0 0 1920 1080`.

## A shot

```html
<section class="shot" data-dur="3.4" data-cam="push" data-focus="50% 40%"
         data-cap="He is thirteen.|His father is dead." data-sfx="drum wind@1.2" data-trans="cut">
  <svg viewBox="0 0 1080 1920">
    <use href="#set-steppe" width="1080" height="1920"/>
    <use href="#temujin-front" x="340" y="700" width="400" height="800" data-in="rise" data-loop="breathe"/>
    <use href="#temujin-eyes"  x="340" y="700" width="400" height="800" data-loop="blink"/>
  </svg>
</section>
```

| Shot attribute | Meaning |
|---|---|
| `data-dur` | seconds (required) |
| `data-cam` | `hold` (slow drift) · `push` · `pull` · `crash` · `pan-left` · `pan-right` · `tilt-up` · `tilt-down` · `shake` · `dutch` |
| `data-cam-amt` | camera strength, 1 = normal, 0.5 = subtle, 2 = strong |
| `data-focus` | where push/pull aim, as `x% y%` |
| `data-cap` | caption text; `|` forces a break between caption chunks |
| `data-say` | narration for browser voice if it differs from the caption (e.g. caption "1206", say "twelve oh six") |
| `data-sfx` | space-separated sounds, each optionally `@seconds` into the shot: `drum`, `boom`, `bell`, `sword`, `wind`, `fire`, `crowd`, `horse`, `horn`, `tick`, `thud`, `pop`, `whoosh` |
| `data-cut-sound` | `off` to silence the automatic soft hit on this cut |
| `data-trans` | how this shot comes in: `cut` · `fade` · `flash` · `paper` · `black` · `iris` |
| `data-boil` | `0` to switch line boil off for this shot (use on text-heavy shots) |

## Element animation (on any SVG element, `<g>` or `<use>`)

| Attribute | Values |
|---|---|
| `data-in` | `fade` · `rise` · `drop` · `pop` · `grow` (use `data-origin="50% 100%"`) · `slide-left` · `slide-right` · `wipe` · `wipe-up` · `draw` (strokes draw on; best for routes, outlines, signatures) · `type` (text types on) · `count` (number counts from `data-from` to `data-to`) |
| `data-at` / `data-len` | start time in the shot and duration of the entrance (default 0 / 0.5; draw 1.2) |
| `data-out` | `fade` · `sink` · `shrink` · `fly-left` · `fly-right` · `wipe` · `draw` (needs `data-out-at`, optional `data-out-len`) |
| `data-loop` | idle motion, can combine: `bob` · `float` · `sway` · `wave` · `breathe` · `pulse` · `blink` · `talk` · `walk` · `gallop` · `flicker` · `shake` · `spin` · `drift` |
| `data-amp` / `data-speed` | loop strength and speed (1 = normal) |
| `data-move` | `dx,dy[,scale[,rotateDeg]]` travel across the shot, e.g. `-600,0` (rides left), `0,0,1.3` (grows) |
| `data-move-at` / `data-move-len` | when the move starts and how long it takes (default: whole shot) |
| `data-origin` | transform origin, e.g. `50% 100%` (feet), `0% 50%` (shoulder for an arm) |

Elements that already carry a `transform="…"` attribute are wrapped automatically, so you can position with `transform` and still animate.

## Quality bar

- Every shot has at least: one background layer, one subject, one moving thing, one idle loop.
- Draw characters at full size in their symbol (about 400×800 units for a standing figure) and scale with `width/height` in `<use>`.
- Keep captions clear of faces: in vertical, put faces in the top 65% of the frame; in wide, keep faces above the bottom 25%.
- Don't fill the frame edge to edge with detail: leave one calm area for the eye.
- A chapter title card: paper background, big serif or Impact title, a small ornament that `draw`s, `data-trans="iris"`, `data-sfx="horn"` or `"bell"`, `data-boil="0"`.
- End the last shot of the film on a still image that works as a thumbnail; the engine holds the final frame.
- `push`, `pan` and `tilt` crop up to 6% off the edges: keep labels, map titles and compasses at least 8% inside the frame, or use `data-cam-amt=".5"` on text-heavy shots (maps, diagrams).
- On quote cards and full-screen text, leave `data-cap` out so the caption doesn't repeat the card (the narration can still read it).
- Draw backgrounds with solid colours: a semi-transparent mountain in front of a sun shows the sun through it.
- Map city labels: offset them so neighbouring cities (Bukhara/Samarkand) don't collide; check every map at its last frame.
- Long documentaries in Claude Code: write the script as data (one entry per shot with a recipe name and params) and a small generator that turns recipes into shots. It keeps 150–250 shots consistent and lets you fix one recipe instead of 40 shots. Review a contact sheet (one frame per shot) before rendering.

## Documentary files

Name them `00-cold-open.html`, `01-<chapter>.html`, … Copy the same `<svg id="cast">` block into each. Each file plays on its own; render them in order and join them (below). Keep each file under ~40 shots.

## Showing it in a chat (claude.ai)

Publish the film as one HTML artifact. Tell the user: press **Play** (or **Play with voice** for a browser-voice preview), start their screen recorder before the 3-2-1 countdown ends, and stop it on the final frame. Shots can be inspected with the scrubber (it shows "shot N/M"), so feedback can be "fix shot 12".

## Rendering to MP4 (Claude Code / any shell)

```bash
cd tools && npm i            # once: installs puppeteer-core (uses the installed Chrome/Edge)
node render.mjs ../film/01-rise.html ../out/01-rise.mp4 --fps 24
node render.mjs film.html film.mp4 --vo voice.mp3            # mix a voiceover
node render.mjs film.html film.mp4 --vo voice.mp3 --music bed.mp3
node render.mjs film.html test.mp4 --from 0 --to 10           # quick 10 s test
```

The renderer seeks the film frame by frame (`?render=1`, `window.studio.seek(t)`), so the output is exact and repeatable; with `data-look-fps="12"` it renders 12 unique frames a second and outputs 24 fps. It renders the same code-made sound bed offline and loudness-normalises to −14 LUFS.

Join chapters:

```bash
printf "file '%s'\n" out/*.mp4 > list.txt
ffmpeg -f concat -safe 0 -i list.txt -c copy documentary.mp4
```

### Narration that matches the picture (shell workflow)

1. Generate or record the voiceover **per shot line** (or per chapter with word timestamps).
2. Measure each clip's length (`ffprobe`), set each shot's `data-dur` = clip length + 0.15–0.35 s of breath.
3. Join the clips with matching silences into `voice.mp3` and render with `--vo voice.mp3`.

`window.studio.shotList()` returns every shot's start, duration and caption for checking sync.
