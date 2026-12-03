// Builds PASTE-THIS-PROMPT.md = paste/prompt-head.md + templates/player.html in a code block.
// usage: node tools/build-paste.mjs   (run from the skill root)
import fs from 'node:fs';
const head = fs.readFileSync('paste/prompt-head.md', 'utf8');
const engine = fs.readFileSync('templates/player.html', 'utf8');
fs.writeFileSync('PASTE-THIS-PROMPT.md', head + '```html\n' + engine.trimEnd() + '\n```\n');
console.log('PASTE-THIS-PROMPT.md', fs.statSync('PASTE-THIS-PROMPT.md').size, 'bytes');
