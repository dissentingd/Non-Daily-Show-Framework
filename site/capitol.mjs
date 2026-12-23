// Exploded service-manual drawing of the Capitol: one part per amendment.
const I = '#17181c', W = '#fff', S = '#dcd6c4', R = '#c9240f';
const cols = (x0, n, step, y, w, h) => Array.from({ length: n }, (_, i) => {
  const x = x0 + i * step;
  return `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${W}"/><path d="M${x + w * .6} ${y}h${w * .4}v${h}h${-w * .4}z" fill="${S}" stroke="none"/><path d="M${x} ${y}h${w}v${h}h${-w}z" fill="none"/>`;
}).join('');
// (x,y) number badge, (tx,ty) part it points to; beside: label next to the badge instead of under it.
const call = (n, label, href, x, y, tx, ty, right, beside) => {
  const lx = beside ? (right ? x - 34 : x + 34) : right ? x + 24 : x - 24, sx = beside && !right ? x + 46 + label.length * 12.5 : x;
  return `<a href="${href}" aria-label="Amendment ${n}: ${label}">
<path d="M${sx} ${y}L${tx} ${ty}" stroke="${R}" stroke-width="3" fill="none"/><circle cx="${tx}" cy="${ty}" r="5" fill="${R}"/>
<circle cx="${x}" cy="${y}" r="24" fill="${R}"/><text x="${x}" y="${y + 10}" text-anchor="middle" font-size="30" fill="#fff">${n}</text>
<text x="${lx}" y="${y + (beside ? 10 : 56)}" text-anchor="${right ? 'end' : 'start'}" font-size="29" fill="${I}">${label}</text></a>`;
};
export default (urls) => `<svg viewBox="0 0 680 800" role="group" aria-label="Exploded diagram of the U.S. Capitol. Each of eight numbered parts links to an amendment.">
<g stroke="${I}" stroke-width="4" stroke-linejoin="round">
<path d="M340 20V770" stroke-width="2.5" stroke-dasharray="12 9" fill="none"/>
<path d="M334 28h12v26h-12z" fill="${I}"/><path d="M314 104V74q26-34 52 0v30z" fill="${W}"/><path d="M346 104V57q12 4 20 17v30z" fill="${S}" stroke="none"/><path d="M314 104V74q26-34 52 0v30z" fill="none"/><path d="M304 104h72v14h-72z" fill="${W}"/>
<path d="M226 270C226 190 282 150 340 150S454 190 454 270z" fill="${W}"/><path d="M372 155C424 168 454 206 454 270H396C398 220 390 180 372 155z" fill="${S}" stroke="none"/><path d="M226 270C226 190 282 150 340 150S454 190 454 270zM283 270C284 215 304 172 340 150C376 172 396 215 397 270" fill="none"/>
<path d="M212 304h256v16H212z" fill="${W}"/>${cols(224, 9, 27, 320, 16, 66)}<path d="M206 386h268v18H206z" fill="${W}"/>
<path d="M340 436L470 494H210z" fill="${W}"/><path d="M340 453L426 486H340z" fill="${S}" stroke="none"/><path d="M340 436L470 494H210z" fill="none"/>
<path d="M210 524h260v16H210z" fill="${W}"/>${cols(222, 6, 43, 540, 22, 84)}
<path d="M34 548h146v76H34z" fill="${W}"/><path d="M500 548h146v76H500z" fill="${S}"/><path d="M52 566h20v40H52zM97 566h20v40H97zM142 566h20v40h-20zM518 566h20v40h-20zM563 566h20v40h-20zM608 566h20v40h-20z" fill="${I}" stroke="none"/><path d="M26 536h162v12H26zM492 536h162v12H492z" fill="${W}"/>
<path d="M150 648h380v18H150z" fill="${W}"/><path d="M150 666h380v16H150z" fill="${S}"/>
<path d="M240 712h200v16H240zM222 728h236v16H222zM204 744h272v16H204zM186 760h308v16H186z" fill="${W}"/>
</g>
${call(2, 'Ethics', urls[1], 560, 56, 362, 88, true)}
${call(6, '18 years', urls[5], 96, 176, 262, 214)}
${call(4, 'Watchdogs', urls[3], 600, 316, 462, 352, true)}
${call(3, 'Pardons', urls[2], 60, 420, 268, 480, false, true)}
${call(5, 'Fair maps', urls[4], 612, 470, 590, 540, true, true)}
${call(7, 'Votes', urls[6], 60, 486, 232, 580, false, true)}
${call(1, 'Money', urls[0], 60, 680, 164, 666)}
${call(8, 'Assembly', urls[7], 612, 696, 470, 750, true)}
</svg>`;
