// Parody campaign art: the poster (joke page), a wide banner (home page) and the share card (site/og.mjs). Original art, no likeness of Chieng or Stewart. The disclaimer is part of the image on purpose: keep it.
const N = '#14274e', R = '#c9240f', G = '#ffc81f', C = '#fff6dc', K = '#17181c';
const f = n => +n.toFixed(1), range = n => Array.from({ length: n }, (_, i) => i);
const star = (x, y, r, fill = C, extra = '') => `<path d="M${range(10).map(i => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .42 : r; return `${f(x + q * Math.cos(a))} ${f(y + q * Math.sin(a))}`; }).join('L')}z" fill="${fill}" ${extra}/>`;
const rays = range(18).map(i => { const p = k => { const a = (i * 2 + k) * Math.PI / 18; return `${f(600 + 1100 * Math.cos(a))} ${f(250 + 1100 * Math.sin(a))}`; }; return `<path d="M600 250L${p(0)}L${p(1)}z" fill="${R}"/>`; }).join('');
const burst = (x, y, r, c) => `<g stroke="${c}" stroke-width="7" stroke-linecap="round">${range(12).map(i => { const a = i * Math.PI / 6, q = i % 2 ? r * .75 : r; return `<path d="M${f(x + r * .3 * Math.cos(a))} ${f(y + r * .3 * Math.sin(a))}L${f(x + q * Math.cos(a))} ${f(y + q * Math.sin(a))}"/>`; }).join('')}</g>`;
// One wing, drawn to the right of the body: striped flight feathers under a starred blue shoulder.
const wing = `${range(10).map(i => { const l = 440 - i * 27; return `<path transform="translate(50 -20) rotate(${-34 + i * 10})" d="M0-24H${l - 40}Q${l} -20 ${l} 4Q${l - 20} 24 ${l - 50} 24H0z" fill="${i % 2 ? C : R}"/>`; }).join('')}
<path d="M20-70Q120-150 236-150Q262-60 196 26Q130 96 40 110z" fill="${N}"/>${[[90, -70], [150, -104], [206, -112], [120, -14], [180, -48], [90, 46], [150, 24]].map(([x, y]) => star(x, y, 17, C, 'stroke="none"')).join('')}`;
const jet = `<path d="M-400-9H-60V-3H-400z" fill="${R}"/><path d="M-400-3H-60V3H-400z" fill="#fff"/><path d="M-400 3H-60V9H-400z" fill="${N}"/><path d="M70 0L20-10L-14-46H-30L-18-10H-46L-62-26H-72L-64 0L-72 26H-62L-46 10H-18L-30 46H-14L20 10z" fill="${K}" stroke="${C}" stroke-width="4"/>`;
const eagle = `<g stroke="${K}" stroke-width="6" stroke-linejoin="round"><g>${wing}</g><g transform="scale(-1 1)">${wing}</g>
<path d="M-84-60Q-104 90 0 190Q104 90 84-60z" fill="#5a3418"/>
<path d="M-62-10Q0-34 62-10Q74 90 0 150Q-74 90-62-10z" fill="${C}"/><path d="M-40 44V108L-20 132V44zM0 44V150L20 132V44zM40 44V108L62 66V44z" fill="${R}" stroke="none"/><path d="M-62-10Q0-34 62-10L64 44H-64z" fill="${N}"/>${[-36, 0, 36].map(x => star(x, 14, 14, C, 'stroke="none"')).join('')}
<path d="M-92-44Q-86-196 0-200Q86-196 92-44L62-62L46-28L22-54L0-20L-22-54L-46-28L-62-62z" fill="#fff"/>
<path d="M-26-112Q0-130 26-112Q30-66 0-34Q-30-66-26-112z" fill="${G}"/><path d="M-22-88Q0-78 22-88" fill="none"/>
<path d="M-84-146H84L76-112Q52-88 22-112L10-128H-10L-22-112Q-52-88-76-112z" fill="${K}"/><path d="M-62-136L-46-112M48-136L64-112" stroke="#fff" fill="none"/>
<g transform="translate(-170 122) rotate(-10)"><rect x="-92" y="-14" width="184" height="42" rx="21" fill="#e0a04a"/><rect x="-108" y="-28" width="216" height="34" rx="17" fill="#a8371c"/><path d="M-90-12q15-18 30 0t30 0t30 0t30 0t30 0t30 0" fill="none" stroke="${G}" stroke-width="8"/></g>
<g transform="translate(190 118) rotate(8)"><path d="M-92-38H92V38H-92z" fill="${C}"/><path d="M-104-46h20v92h-20zM84-46h20v92H84z" fill="${G}"/><text x="5" y="8" text-anchor="middle" font-size="26" fill="${K}" stroke="none">We the People</text><path d="M-40 24H68" stroke-width="4"/></g>
<path d="M-50 112L-104 116M-48 130L-104 136M50 104L108 100M48 122L108 120" stroke="${G}" stroke-width="16" stroke-linecap="round"/></g>`;
const board = `<g transform="rotate(-2)"><path d="M-330-50H330V62H-330z" fill="${C}" stroke="${K}" stroke-width="6"/><text y="36" text-anchor="middle" font-size="104" textLength="560" lengthAdjust="spacingAndGlyphs" fill="${N}">JON STEWART</text><path d="M-306 16L-120-6L70 14L306-10" fill="none" stroke="${R}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const sign = `<path d="M0 470L70 440V690L0 720L30 595zM1200 470L1130 440V690L1200 720L1170 595z" fill="#8f1608"/>
<path d="M40 446Q600 400 1160 446V676Q600 630 40 676z" fill="${N}" stroke="${G}" stroke-width="10"/>
<text x="600" y="616" text-anchor="middle" font-size="214" textLength="1020" lengthAdjust="spacingAndGlyphs" fill="#fff" stroke="${R}" stroke-width="16" paint-order="stroke" stroke-linejoin="round">RONNY CHIENG</text>
<path d="M250 648H950L916 706L950 764H250L284 706z" fill="${G}" stroke="${K}" stroke-width="6"/><text x="600" y="744" text-anchor="middle" font-size="112" fill="${R}">FOR PRES!</text>${[330, 870].map(x => star(x, 706, 34, N)).join('')}`;
const not = 'PARODY: Ronny Chieng and Jon Stewart are not candidates and did not agree to this.';
export default `<svg class="ronny" viewBox="0 0 1200 1130" role="img" aria-label="Parody poster. A bald eagle in sunglasses with stars-and-stripes wings holds a hot dog and the Constitution above a sign reading Jon Stewart, crossed out, and the words: Ronny Chieng for Pres! Jon won’t. So Ronny has to. Not running. Not eligible. Not asked. Disclaimer: Parody. Ronny Chieng and Jon Stewart are not candidates and did not agree to this.">
<path d="M0 0h1200v1130H0z" fill="${C}"/>${rays}<circle cx="600" cy="250" r="200" fill="${G}" stroke="${C}" stroke-width="12"/>
${burst(110, 440, 74, G)}${burst(1090, 440, 74, G)}${burst(330, 58, 44, N)}${burst(870, 58, 44, N)}
<g transform="translate(150 70) rotate(-12)">${jet}</g><g transform="translate(1050 70) scale(-1 1) rotate(-12)">${jet}</g>
<g transform="translate(600 250)">${eagle}</g>
<g transform="translate(600 472)">${board}</g>
<g transform="translate(0 100)">${sign}
${[90, 180, 1020, 1110].map(x => star(x, 728, 32, G, `stroke="${K}" stroke-width="5"`)).join('')}</g>
<path d="M0 880h1200v250H0z" fill="${K}"/><g text-anchor="middle"><text x="600" y="956" font-size="80" fill="${G}">JON WON’T. SO RONNY HAS TO.</text>
<text x="600" y="1010" font-size="42" fill="${G}">NOT RUNNING. NOT ELIGIBLE. NOT ASKED.</text>
<text x="600" y="1062" font-size="42" fill="#fff">PARODY: Ronny Chieng and Jon Stewart are not</text><text x="600" y="1106" font-size="42" fill="#fff">candidates and did not agree to this.</text></g></svg>`;

export const banner = `<svg viewBox="0 0 1200 300" role="img" aria-label="Ronny Chieng for Pres, because Jon won’t. Parody: Ronny Chieng and Jon Stewart are not candidates and did not agree to this. Read the joke.">
<path d="M0 0h1200v300H0z" fill="${C}"/><g transform="translate(-400 -130)">${rays}</g><circle cx="200" cy="120" r="104" fill="${G}" stroke="${C}" stroke-width="6"/>
<g transform="translate(200 122) scale(.52)">${eagle}</g>
<g transform="translate(600 36) scale(.5)">${board}</g>${[820, 890, 960, 1030, 1100].map(x => star(x, 34, 24, G, `stroke="${K}" stroke-width="4"`)).join('')}
<path d="M420 66H1184V192H420z" fill="${N}" stroke="${G}" stroke-width="7"/><text x="802" y="176" text-anchor="middle" font-size="132" textLength="710" lengthAdjust="spacingAndGlyphs" fill="#fff" stroke="${R}" stroke-width="10" paint-order="stroke" stroke-linejoin="round">RONNY CHIENG</text>
<path d="M470 186H1134L1114 215L1134 244H470L490 215z" fill="${G}" stroke="${K}" stroke-width="4"/><text x="802" y="233" text-anchor="middle" font-size="50" fill="${R}">FOR PRES! BECAUSE JON WON’T.</text>
<path d="M0 250h1200v50H0z" fill="${K}"/><text x="600" y="289" text-anchor="middle" font-size="38" fill="#fff">${not}</text></svg>`;

export const card = `<svg viewBox="0 0 1200 630">
<path d="M0 0h1200v630H0z" fill="${C}"/><g transform="translate(0 -80)">${rays}</g><circle cx="600" cy="165" r="136" fill="${G}" stroke="${C}" stroke-width="8"/>
${burst(90, 230, 70, G)}${burst(1110, 230, 70, G)}<g transform="translate(130 70) rotate(-12)">${jet}</g><g transform="translate(1070 70) scale(-1 1) rotate(-12)">${jet}</g>
<g transform="translate(600 150) scale(.66)">${eagle}</g><g transform="translate(600 287) scale(.6)">${board}</g>
<g transform="translate(168 56) scale(.72 .64)">${sign}</g>${[60, 130, 1070, 1140].map(x => star(x, 480, 30, G, `stroke="${K}" stroke-width="5"`)).join('')}
<path d="M0 553h1200v77H0z" fill="${K}"/><text x="600" y="604" text-anchor="middle" font-size="37" fill="#fff">${not}</text></svg>`;
