# History Video Studio · by [mufo.ai](https://mufo.ai)

**One Claude skill that turns any history topic into a finished faceless animated video.**
Researched script → original characters → storyboard → animated film → publishing pack.
60-second Reels/Shorts or 8–20 minute YouTube documentaries. No camera, no voice actor, no animator.

Every frame is drawn by Claude in SVG code, so every film has its own original cast and look.

---

## Three ways to use it

### 1. Paste (any Claude plan, 30 seconds)
1. Open [`PASTE-THIS-PROMPT.md`](PASTE-THIS-PROMPT.md), copy everything.
2. Paste it into a new chat at [claude.ai](https://claude.ai) and send.
3. Answer the 4 questions. Approve each step: script → design sheet → storyboard → film.
4. Press **Play** on the finished film and screen-record it (see the note at the bottom).

### 2. Install as a Claude Skill (claude.ai, Pro/Max/Team)
1. Download `history-video-studio.zip` from [Releases](../../releases) (or zip the folder yourself: `SKILL.md`, `references/`, `templates/`).
2. claude.ai → **Settings → Capabilities → Skills → Upload skill** → choose the zip.
3. In any chat: *"Make me a 60-second history video about the fall of Constantinople."*

### 3. Claude Code (renders a real MP4 with sound)
```bash
git clone https://github.com/muffoai/history-video-studio ~/.claude/skills/history-video-studio
cd ~/.claude/skills/history-video-studio/tools && npm i
```
Then ask Claude Code for a history video. It writes the films to disk and renders them with:
```bash
node tools/render.mjs film.html film.mp4 --fps 24 [--vo voice.mp3] [--music bed.mp3]
```
Needs Node 18+, ffmpeg and Chrome or Edge installed.

---

## What's inside

```
SKILL.md                 the skill: 5 gates, ground rules, checklists
references/brief.md      the 4 questions + how to pitch angles
references/script.md     research rules, short + documentary story shapes, writing rules
references/look.md       design sheet, 5 house styles, SVG drawing rules
references/storyboard.md pacing tables, shot list format, shot rules
references/build.md      engine reference, rendering to MP4, voice sync
references/publish.md    titles, description + chapters, thumbnail, series thinking
templates/player.html    the animation engine (camera moves, captions, code-made sound, render hooks)
tools/render.mjs         frame-exact HTML → MP4 renderer (puppeteer-core + ffmpeg)
PASTE-THIS-PROMPT.md     everything above in one message, for pasting into any chat
```

## The engine in one look

```html
<section class="shot" data-dur="3" data-cam="push" data-cap="It is the year 1206" data-sfx="drum">
  <svg viewBox="0 0 1080 1920">
    <use href="#steppe"/>
    <use href="#temujin" x="340" y="700" width="400" height="800" data-in="rise" data-loop="breathe"/>
  </svg>
</section>
```

Camera moves, entrances, idle motion, hand-drawn line boil, paper grain, timed captions, Web Audio sound effects and a drone bed — all from `data-*` attributes. `?render=1` + `window.studio.seek(t)` make every frame exactly repeatable for MP4 rendering.

---

**Important note (please read).** Claude writes the script, designs every character and builds the full animation, but a normal Claude chat cannot export an MP4 file or record a human-sounding voice by itself. To finish a video you will also need: (1) a screen recorder to capture the animation (OBS Studio, Windows Game Bar `Win+Alt+R`, macOS `Cmd+Shift+5`, or your phone's screen recorder in full-screen), (2) a text-to-speech or voice tool for the narration (ElevenLabs, CapCut text-to-speech, Murf, or your own recorded voice), and (3) a simple editor to put voice, music and captions together (CapCut, InShot, DaVinci Resolve). If you use Claude Code, the included `tools/render.mjs` renders a real MP4 with sound directly. Always double-check historical facts before you publish.

---

Made by **[mufo.ai](https://mufo.ai)** · MIT License
