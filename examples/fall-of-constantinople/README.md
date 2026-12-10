# Example: The Fall of Constantinople (15-min documentary)

A full long-form film made with this skill, written as data + recipes (the "long documentaries" tip in `references/build.md`).

- `script.mjs` — 10 chapters, 165 shots. Each shot is `[recipe, params, narration]`.
- `art.mjs` — palette, cast (Mehmed II, Constantine XI, Orban, Giustiniani, Janissaries…) and props, all SVG code.
- `scenes.mjs` — sets (walls, city skyline, camp, interiors) and stylised maps with year pills and name badges.
- `recipes.mjs` — 35 shot recipes (portrait, map, stat, dots, timeline, cannon, ships, overland, battle…).
- `gen.mjs` — builds `film/NN-*.html` (one per chapter) from the script, timed to the narration clips.
- `lines.json` + `tts.py` — narration lines and an edge-tts script that makes one clip per line + `durations.json`.

```bash
python tts.py --voice en-US-AndrewNeural      # or any TTS; keep the file names
node gen.mjs vo/durations.json                 # -> film/*.html + timing.json
node ../../tools/render.mjs film/00-cold-open.html out/00-cold-open.mp4 --vo vo-00.wav
```
