# Gate 3 · The look

Build one **design sheet** as an HTML artifact (or file) before any animation. It shows:

1. **Style sentence** — one line the whole film obeys, e.g. *"Woodblock-print ink, warm paper, flat colour, long evening shadows."*
2. **Palette** — exactly 8 hex colours with names: ink, paper, 4 base colours, 2 accents. Accents are rare: blood, gold, fire, a royal colour. Write them as the CSS variables the engine uses (`--ink --paper --c1..--c4 --accent1 --accent2`).
3. **Cast** — every character in a front pose and a side or ¾ pose, plus any action pose the story needs (riding, pointing, kneeling, crowned). Label each with name, age, one personality word.
4. **Sets** — at least 3 backgrounds (wide establishing, interior, map or battlefield).
5. **Props & symbols** — crown, scroll, seal, weapon, map pieces that repeat.

Stop and wait for approval. If they ask for changes, update only the sheet.

## House styles (offer the one that fits; or invent one)

| Style | Feels like | Line | Fill | Best for |
|---|---|---|---|---|
| **Ink & Paper** | old hand-inked cartoon | thick, uneven black outline (8–14 px at 1080 wide) | flat, 2 tones per shape | wars, rulers, dramatic stories |
| **Woodblock** | Asian or Islamic print | bold outline + inner cut lines | flat + pattern fills | Mongols, Japan, Mughals, Ottomans |
| **Parchment Map** | an animated atlas | thin brown ink | watercolour washes (low-opacity layers) | campaigns, trade routes, empires |
| **Shadow Theatre** | silhouettes on lit screen | none | pure black shapes on a warm gradient | myths, sensitive topics, night scenes |
| **Museum Diorama** | paper cut-outs on layers | none or thin | flat with soft drop shadows | ancient civilisations, daily life |

## Drawing in SVG (rules that keep it looking hand-made)

- Build big, simple shapes first. A character is: head shape, hair/helmet shape, torso trapezoid, 2 arms, 2 legs, 1–3 costume details. Skip fingers unless a hand is the subject of the shot.
- Faces: angular jaw, two dot-or-slit eyes, one line brow (sets the mood), short nose line, mouth only when speaking or reacting. Keep eyes as their own `<g>` so they can blink (`data-loop="blink"`).
- Outlines with `stroke="var(--ink)" stroke-linejoin="round" stroke-linecap="round"`; vary width by giving bigger shapes thicker strokes.
- Wobble the lines: draw with curves (`Q`, `C`) and slightly uneven points, never perfect rectangles for organic things. The engine's line boil adds the rest.
- Long cast shadows: a darker, skewed copy of the silhouette (`transform="skewX(-35) scale(1,.35)"`, opacity .25) behind the feet.
- Light: one direction for the whole film. Shade with a darker polygon on the far side of each shape.
- Sky and depth: 3 layers (far = pale, low contrast; mid; near = darkest and biggest). Haze between them with a low-opacity paper-colour rect.
- Crowds and armies: draw one soldier symbol, place 20–200 `<use>` copies with small offsets in scale and y. Animate the group, not every soldier.
- Fire, smoke, water: stacked wavy paths with `data-loop="flicker"` or `"sway"`.
- Maps: hand-drawn coastlines (do not try to be GIS-accurate; label "stylised map"), territories as fills that `grow` or `wipe`, routes as dashed paths with `data-in="draw"`.
- Text in the picture (dates, names on maps, chapter titles): Impact/Georgia/serif stacks from the system, never web fonts.

## Reuse with symbols

Draw every character pose and set once:

```html
<symbol id="temujin-front" viewBox="0 0 400 800"> … </symbol>
<symbol id="temujin-side"  viewBox="0 0 400 800"> … </symbol>
<symbol id="set-steppe"    viewBox="0 0 1920 1080"> … </symbol>
```

and place them in shots with `<use href="#temujin-side" x="…" y="…" width="400" height="800"/>`. Keep parts you want to animate separately (an arm that waves, eyes that blink) as their own symbols, e.g. `temujin-arm`, `temujin-eyes`, placed on top of the body.
