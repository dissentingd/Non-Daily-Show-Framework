// Builds dist/ from the Markdown in this repo. The Markdown is the only copy of the text.
import { readFileSync as read, writeFileSync, mkdirSync, rmSync, cpSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, posix } from 'node:path';
import { Marked } from 'marked';
import capitol from './capitol.mjs';
import ronny, { banner } from './ronny.mjs';

const SITE = 'https://americathefix.com', REPO = 'https://github.com/dissentingd/Non-Daily-Show-Framework';
const NAME = 'America (The Fix)', SUB = 'A Citizen’s Guide to Democracy In Action';
const md = f => read(f, 'utf8').replace(/\r\n/g, '\n');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = s => s.toLowerCase().replace(/<[^>]+>|[*`]/g, '').replace(/&#39;|&quot;/g, '').replace(/[^\w\- ]/g, '').trim().replace(/ /g, '-');

const route = {
  'README.md': '/about/', 'THE-FIX.md': '/the-fix/', 'YA-GOT-US.md': '/ya-got-us/', 'CONTRIBUTING.md': '/contributing/', 'LICENSE': `${REPO}/blob/main/LICENSE`,
  'framework/00-overview.md': '/overview/', 'framework/01-amendments.md': '/amendments/', 'framework/02-companion-laws.md': '/laws/',
  'framework/03-convention.md': '/convention/', 'framework/04-objections.md': '/objections/',
  'framework/05-article-the-last.md': '/article-the-last/', 'sources/SOURCES.md': '/sources/',
};
const src = md('framework/01-amendments.md');
const ams = src.split(/\n## (?=Amendment \d)/).slice(1).map(t => {
  const [, n, title] = t.match(/^Amendment (\d): (.+)/);
  const body = t.slice(t.indexOf('\n')).replace(/\n---\s*$/, '');
  const [, meta] = body.match(/^\s*\*(.+?)\*\n/);
  return { n: +n, title, meta, anchor: slug(`Amendment ${n}: ${title}`), url: `/amendments/${n}-${slug(title)}/`, body: body.replace(/^\s*\*.+?\*\n/, '') };
});
if (ams.length !== 8) throw new Error(`Expected 8 amendments, found ${ams.length}`);

const render = (text, file) => {
  const m = new Marked({ gfm: true });
  m.use({ renderer: {
    heading({ tokens, depth }) { const h = this.parser.parseInline(tokens); return `<h${depth} id="${slug(h)}">${h}</h${depth}>\n`; },
    link({ href, tokens }) {
      const t = this.parser.parseInline(tokens);
      if (!/^https?:/.test(href)) {
        const [p, a] = href.split('#');
        const target = p ? posix.normalize(posix.join(posix.dirname(file), p)) : file;
        const am = target === 'framework/01-amendments.md' && ams.find(x => x.anchor === a);
        if (!route[target]) throw new Error(`No page for ${href} in ${file}`);
        href = am ? am.url : p || a === undefined ? route[target] + (a ? `#${a}` : '') : `#${a}`;
      }
      return `<a${/^\[.+\]$/.test(t) ? ' class="cite"' : ''} href="${esc(href)}">${t}</a>`;
    },
  } });
  return m.parse(text).replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, '</table></div>');
};

const pages = [];
const nav = [['/the-fix/', '<span class="wide">The&nbsp;</span>Fix', 'The Fix'], ['/amendments/', 'Amend<span class="wide">ments</span>', 'Amendments'], ['/laws/', 'Laws'], ['/convention/', 'Convention'], ['/article-the-last/', 'Joke'], ['/ya-got-us/', 'Ya got us']];
const page = (url, title, desc, body, og = 'default') => {
  const full = url === '/' ? `${NAME}: ${SUB}` : `${title} | ${NAME}`;
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(full)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE}${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="${NAME}"><meta property="og:title" content="${esc(url === '/' ? full : title)}">
<meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${url}"><meta property="og:image" content="${SITE}/og/${og}.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/style.css"></head><body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="in"><a class="name" href="/">${NAME}</a><nav aria-label="Main">${nav.map(([h, t, label]) => `<a href="${h}"${label ? ` aria-label="${label}"` : ''}${url.startsWith(h) ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav></div></header>
<main id="main">${body}</main>
<footer class="band"><div class="in"><div class="links">${[['/overview/', 'Overview'], ['/objections/', 'Objections'], ['/about/', 'About and disclaimers'], ['/ya-got-us/', 'Ya got us'], ['/sources/', 'Sources'], ['/contributing/', 'Contribute'], [REPO, 'GitHub']].map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</div>
<p>Also known as the Non-Daily-Show Framework. This is a working draft and a parody with one joke article. It is not a campaign, and Ronny Chieng and Jon Stewart are not candidates and have not agreed to any of this. Not affiliated with or endorsed by <i>The Daily Show</i>, <i>America (The Book)</i>, any network, or any person or organization named here. Not legal advice.</p>
<p>No cookies, no ads, no donations. We count visits with <a href="https://www.cloudflare.com/web-analytics/">Cloudflare Web Analytics</a>, which doesn’t use cookies. Text is <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p></div></footer>
<script src="/share.js" type="module"></script></body></html>`;
  const out = `dist${url}${url.endsWith('/') ? 'index.html' : ''}`;
  mkdirSync(dirname(out), { recursive: true }); writeFileSync(out, html);
  if (!url.includes('404')) pages.push(url);
};
const share = '<button class="btn page" data-share hidden>Share this page</button>';

rmSync('dist', { recursive: true, force: true });
cpSync('site/static', 'dist', { recursive: true });
mkdirSync('dist/fonts', { recursive: true });
for (const [f, w] of [['barlow', 400], ['barlow', 600], ['barlow-condensed', 700]])
  copyFileSync(`node_modules/@fontsource/${f}/files/${f}-latin-${w}-normal.woff2`, `dist/fonts/${f}-${w}.woff2`);

const blurbs = [
  'Let Congress and the states set real limits on campaign money.',
  'Bind presidents, lawmakers and justices to conflict-of-interest rules.',
  'No pardons for yourself, your family or your accomplices.',
  'Protect the referees from political firing. Give Congress a veto over rules.',
  'No more politicians choosing their voters.',
  'An 18-year limit for Congress and the Supreme Court.',
  'Popular bills get a floor vote. Shutdowns end.',
  'Citizens chosen by lottery write proposals Congress must vote on.',
];
const list = `<ol class="parts">${ams.map((a, i) => `<li><a href="${a.url}"><span class="n">${a.n}</span><span><b>${esc(a.title)}</b>${blurbs[i]}</span></a></li>`).join('')}</ol>`;

page('/', NAME, 'Eight draft constitutional amendments to fix American self-government, the ordinary laws to go with them, and one joke.', `
<a class="strip" href="/article-the-last/">${banner}</a>
<section class="band sign hero"><div class="in"><div><h1>America<br>(The Fix)</h1><p class="sub">${SUB}</p>
<p>The government works fine for the people who can afford the service plan. Here are eight parts to replace, with instructions.</p>
<p class="note">A serious reform framework, plus one joke (the red button). Working draft: no expert has reviewed or endorsed it yet.</p>
<a class="btn" href="/the-fix/">What we’re doing</a><a class="btn alt" href="/amendments/">See the eight amendments</a><br><a class="btn pres" href="/article-the-last/">★ Ronny Chieng for Pres ★</a></div>${capitol(ams.map(a => a.url))}</div></section>
<section class="band"><div class="in"><h2 style-none>Eight parts to replace</h2>${list}</div></section>
<section class="band joke"><div class="in"><h2>Jon won’t run. So Ronny has to.</h2>
<p>This is the joke. It’s the only one. People keep asking Jon Stewart to run for president, and Stewart keeps not doing it. Next in line: Ronny Chieng, who isn’t running either and hasn’t agreed to anything. Chieng also can’t be president, because the Constitution requires a “natural born Citizen”. So our silliest idea is the one that most clearly needs an amendment.</p>
<a class="btn" href="/article-the-last/">Read Article the Last</a></div></section>
<section class="band"><div class="in two"><div><h2>Most of it doesn’t need an amendment</h2><p>Congress could end secret election money, ban stock trading and close the revolving door next session. We list 29 laws it could pass without touching the Constitution.</p><p><a href="/laws/">See the companion laws</a></p></div>
<div><h2>A convention has real risks</h2><p>The states can propose amendments without Congress, but it has never been done. We explain what could go wrong and which rules to set first.</p><p><a href="/convention/">How a convention would work</a></p></div>
<div><h2>Tell us why we’re wrong</h2><p>Every amendment comes with the best case against it. If you have a better one, we want it, especially if you’re a lawyer, a former regulator or annoyed.</p><p><a href="/contributing/">Send an objection</a></p></div>
<div><h2>Yes, this is a media stunt</h2><p>We hope comedy shows make fun of it so that people read it. We’re saying so up front, because a project about transparency shouldn’t have a secret plan.</p><p><a href="/the-fix/">Read the whole plan</a></p></div></div></section>`.replace(' style-none', ''));

page('/amendments/', 'The eight amendments', 'Eight draft constitutional amendments, each with its text, the reasons for it and the best case against it.',
  `<div class="band"><div class="in"><h1>The eight amendments</h1><p>Each would go to the states separately, so nobody has to accept the whole set. This is draft text for argument, not finished legal language. Numbers in the text are opening positions unless a source is given.</p>${list}</div></div>`);
ams.forEach((a, i) => {
  const p = ams[i - 1], n = ams[i + 1], [goal, ...rest] = a.meta.split('. ');
  page(a.url, `Amendment ${a.n}: ${a.title}`, blurbs[i], `<div class="band sign"><div class="doc"><h1>Amendment ${a.n}: ${esc(a.title)}</h1><p class="sub">${blurbs[i]}</p><span class="tag">${goal}</span> <span class="tag">${rest.join('. ').replace(/\.$/, '')}</span></div></div>
<article class="band"><div class="doc"><h2>Draft text</h2>${render(a.body, 'framework/01-amendments.md')}${share}
<p><a href="/overview/#how-contested-is-each-idea">What the labels mean</a></p>
<nav class="pn" aria-label="Amendments">${p ? `<a href="${p.url}">← ${p.n}. ${esc(p.title)}</a>` : '<span></span>'}${n ? `<a href="${n.url}">${n.n}. ${esc(n.title)} →</a>` : '<a href="/article-the-last/">Article the Last (the joke) →</a>'}</nav></div></article>`, `amendment-${a.n}`);
});

const doc = (file, desc, text = md(file), og) => {
  const title = text.match(/^# (.+)/m)[1];
  page(route[file], title, desc, `${og === 'joke' ? `<div class="poster">${ronny}</div>` : ''}<article class="band"><div class="doc${og === 'joke' ? ' parody' : ''}">${render(text, file)}${share}</div></article>`, og);
};
doc('THE-FIX.md', 'We wrote a serious plan to repair American government and put a comedian on top so people would look. Here is the whole plan.');
doc('framework/00-overview.md', 'The whole argument in a few minutes: what is broken, what we would change, and how contested each idea is.');
doc('framework/02-companion-laws.md', '29 laws Congress could pass without touching the Constitution.');
doc('framework/03-convention.md', 'How an Article V convention works, what could go wrong, and ten safeguards.');
doc('framework/04-objections.md', 'The strongest objections to this framework, and what we left out.');
doc('framework/05-article-the-last.md', 'Parody. The only joke in the framework: Ronny Chieng for President. Not a real candidacy.', undefined, 'joke');
doc('YA-GOT-US.md', 'You looked behind the joke and found a constitutional reform framework. Sorry about the homework.');
doc('CONTRIBUTING.md', 'The most useful thing you can do is prove part of this wrong.');
doc('sources/SOURCES.md', 'Every source we used, and how closely we have read it so far.');
const readme = md('README.md'), from = readme.indexOf('## The plan, stated openly');
if (from < 0) throw new Error('README is missing "The plan, stated openly"');
doc('README.md', 'What this project is and is not: disclaimers, affiliations and license.', '# About this project\n\n' + readme.slice(from));
page('/404.html', 'Page not found', 'This page does not exist.', '<div class="band sign"><div class="doc"><h1>This page has been filibustered</h1><p>It may exist, but we can’t bring it to the floor. <a href="/">Go back to the start</a>, or see <a href="/amendments/7-a-right-to-a-vote/">Amendment 7</a>.</p></div></div>');

writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(u => `<url><loc>${SITE}${u}</loc></url>`).join('')}</urlset>`);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);

// Every internal link, anchor and image must resolve, or the deploy fails.
const at = u => `dist${u.endsWith('/') ? u + 'index.html' : u}`;
let bad = 0;
for (const u of [...pages, '/404.html']) {
  const h = read(at(u), 'utf8');
  for (const [, link] of h.matchAll(/(?:href|src|content)="((?:https:\/\/americathefix\.com)?[/#][^"]*)"/g)) {
    const [p, a] = link.replace(SITE, '').split('#'), f = at(p || u);
    if (!existsSync(f) || (a && !read(f, 'utf8').includes(`id="${a}"`))) { console.error(`Broken link on ${u}: ${link}`); bad++; }
  }
}
if (bad) process.exit(1);
console.log(`Built ${pages.length} pages`);
