// Regenerates the social preview images in site/static/og (run by hand: node site/og.mjs <path to Edge or Chrome> [one image id]).
import { execFile } from 'node:child_process'; import { promisify } from 'node:util';
import { mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
import capitol from './capitol.mjs'; import { card } from './ronny.mjs';
const run = promisify(execFile), exe = process.argv[2], tmp = resolve('dist/.og');
if (!exe) throw new Error('Pass the path to Edge or Chrome');
mkdirSync(tmp, { recursive: true }); mkdirSync('site/static/og', { recursive: true });
const font = (f) => pathToFileURL(resolve(`node_modules/@fontsource/${f}`)).href;
const titles = [...readFileSync('framework/01-amendments.md', 'utf8').matchAll(/^## Amendment (\d): (.+?)\r?$/gm)].map(m => [`amendment-${m[1]}`, `Amendment ${m[1]}`, m[2]]);
const all = [['default', 'America<br>(The Fix)', 'A Citizen’s Guide to Democracy In Action'], ...titles, ['joke', 'Article the Last', 'Parody: Ronny Chieng for President. Not a real candidacy.']].filter(([id]) => !process.argv[3] || id === process.argv[3]);
await Promise.all(all.map(async ([id, a, b]) => {
  const main = id === 'default';
  writeFileSync(`${tmp}/${id}.html`, id === 'joke' ? `<meta charset=utf-8><style>@font-face{font-family:C;src:url(${font('barlow-condensed')}/files/barlow-condensed-latin-700-normal.woff2)}body{margin:0}svg{display:block;width:1200px;height:630px;font-family:C;font-weight:700}</style>${card}` : `<meta charset=utf-8><style>@font-face{font-family:C;src:url(${font('barlow-condensed')}/files/barlow-condensed-latin-700-normal.woff2)}
body{margin:0;width:1200px;height:630px;overflow:hidden;background:#ffc81f;color:#17181c;font-family:C;position:relative}svg{position:absolute;right:30px;top:15px;height:600px;font-family:C}
div{position:absolute;left:60px;top:0;width:570px;height:630px;display:flex;flex-direction:column;justify-content:center;gap:22px}p{margin:0;line-height:1;text-wrap:balance}</style>
${capitol(Array(8).fill('#'))}<div><p style="font-size:${main ? 104 : 46}px">${a}</p><p style="font-size:${main ? 42 : 84}px">${b}</p>${main ? '' : '<p style="font-size:34px">America (The Fix)</p>'}</div>`);
  await run(exe, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--force-device-scale-factor=1', `--user-data-dir=${tmp}/p-${id}`, '--window-size=1200,630', `--screenshot=${resolve(`site/static/og/${id}.png`)}`, pathToFileURL(`${tmp}/${id}.html`).href], { timeout: 50000 });
}));
rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
console.log(`${all.length} images`);
