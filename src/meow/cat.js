// ឆ្មាកក្រិច, drawn as a die-cut sticker. The outlines are shared with the script that puts mud on them.
export const BODY = 'M206 330C168 372 140 432 131 500L112 516L129 524C127 548 128 566 134 582Q142 606 172 607H428Q458 606 466 582C472 566 473 548 471 524L488 516L469 500C460 432 432 372 394 330Z';
export const TAIL = 'M452 588C520 592 556 556 548 508L586 470Q596 456 582 446L566 436Q552 430 542 442L508 484Q500 494 503 508C508 536 492 546 456 540Z';
export const HEAD = 'M148 176C140 132 134 88 133 50Q134 36 147 43C178 62 208 88 232 113C246 106 262 102 277 100L262 70L291 91L300 54L315 91L342 72L329 101C344 103 358 107 370 113C382 100 396 88 410 78L420 98L434 60C444 53 452 47 459 43Q471 37 470 51C468 92 461 134 452 176C468 200 476 228 476 252L508 262L474 278L500 300L462 303C436 344 372 366 300 366C228 366 164 344 138 303L100 300L126 278L92 262L124 252C124 228 132 200 148 176Z';
export const SHAPES = [TAIL, BODY, HEAD];

const INK = '#111214';
const line = (d, w = 9, more = '') => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const fill = (d, c, w = 11) => `<path d="${d}" fill="${c}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/>`;
const FUR = '#fbfaf6', PATCH = '#2a2b2f', BLUE = '#a4dded';

const eye = (id, x, y, rx, ry) => `<g clip-path="url(#lid${id})"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${BLUE}" stroke="${INK}" stroke-width="9"/><g class="pupil" data-r="${id}"><ellipse cx="${x}" cy="${y + 2}" rx="${rx * 0.36}" ry="${ry * 0.7}" fill="${INK}"/><circle cx="${x - rx * 0.24}" cy="${y - ry * 0.3}" r="${rx * 0.2}" fill="#fff"/></g></g>`;

// `tail` and `whiskers` can be left out for small or cropped pictures; `edge` is the white cut around him
export const draw = ({ tail = true, whiskers = true, edge = 46 } = {}) => `
<defs>
  <pattern id="krama" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
    <rect width="24" height="24" fill="#f6e3da"/><path d="M0 0h12v24H0zM0 0h24v12H0z" fill="#c8202f" fill-opacity=".52"/><path d="M0 0h12v12H0z" fill="#a80f22"/>
  </pattern>
  <clipPath id="lid0"><path d="M160 198C212 192 246 200 292 234V300H160Z"/></clipPath><clipPath id="lid1"><path d="M312 240C358 212 392 210 440 224V300H312Z"/></clipPath>
  <clipPath id="in-head"><path d="${HEAD}"/></clipPath><clipPath id="in-body"><path d="${BODY}"/></clipPath><clipPath id="in-tail"><path d="${TAIL}"/></clipPath>
</defs>
<g fill="#fff" stroke="#fff" stroke-width="${edge}" stroke-linejoin="round">${SHAPES.filter((d) => tail || d !== TAIL).map((d) => `<path d="${d}"/>`).join('')}</g>
${tail ? `${fill(TAIL, FUR)}
<g clip-path="url(#in-tail)"><path d="M540 430L600 500L640 400Z" fill="${PATCH}"/></g>
${line(TAIL, 11)}` : ''}
${fill(BODY, FUR)}
<g clip-path="url(#in-body)"><path d="M470 400C400 420 392 500 430 540C450 560 480 540 490 520Z" fill="${PATCH}"/></g>
${line(BODY, 11)}
${line('M250 470C246 520 246 556 250 588M350 470C354 520 354 556 350 588')}
${line('M172 607C166 574 190 560 216 562C242 564 254 584 250 607M350 607C346 584 358 564 384 562C410 560 434 574 428 607', 10)}
${line('M197 606V590M222 606V590M378 606V590M403 606V590', 7)}
${line('M164 470L182 476M158 500L178 503', 8)}
<g class="head">
  ${fill(HEAD, FUR)}
  <g clip-path="url(#in-head)">
    <path d="M334 20C322 90 316 160 322 206C330 262 362 288 398 280C436 270 470 240 500 236V20Z" fill="${PATCH}"/>
    <path d="M155 70C172 84 192 104 204 124L163 158C158 130 156 100 155 70Z" fill="#f2a7ab"/><path d="M449 72C446 104 442 132 436 156L394 124C406 108 424 88 449 72Z" fill="#c97f86"/>
    <path d="M100 330C200 372 400 372 500 330V380H100Z" fill="#dfe3e6"/>
  </g>
  ${line(HEAD, 11)}
  ${line('M300 122V160M274 126L280 156M326 126L320 156', 10)}
  ${eye(0, 228, 226, 41, 39)}${eye(1, 374, 230, 38, 35)}
  ${line('M180 200C212 194 246 202 276 222', 12)}${line('M328 230C358 214 392 212 420 222', 12, 'style="stroke:#fbfaf6"')}
  <path d="M410 158L432 268M404 184L428 178M412 212L436 206M418 246L442 240" fill="none" stroke="#fbfaf6" stroke-width="6" stroke-linecap="round"/>
  <path d="M283 264Q300 256 317 264Q314 280 300 286Q286 280 283 264Z" fill="#e8838a" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
  ${line('M300 286V300C288 322 260 322 246 306M300 300C314 324 344 320 356 300')}
  <path d="M322 314L332 340L343 311Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  ${whiskers ? line('M196 282L78 264M194 298L72 306M200 314L96 344M404 282L520 258M406 298L470 302L524 288M400 314L506 346', 6) : ''}
  <g fill="${INK}"><circle cx="216" cy="288" r="4"/><circle cx="226" cy="302" r="4"/><circle cx="212" cy="306" r="4"/><circle cx="386" cy="294" r="4"/><circle cx="376" cy="306" r="4"/><circle cx="391" cy="310" r="4"/></g>
</g>
<g class="scarf" stroke="${INK}" stroke-width="10" stroke-linejoin="round">
  <path d="M214 396L176 484L196 482L204 492L216 482L228 490L252 408Z" fill="url(#krama)"/>
  <path d="M234 400L238 500L254 492L264 504L276 492L290 498L276 402Z" fill="url(#krama)"/>
  <path d="M172 344C220 386 380 386 428 344Q444 356 446 380C388 432 212 432 154 380Q156 356 172 344Z" fill="url(#krama)"/>
  <path d="M214 376Q242 362 268 380Q280 402 262 420Q236 432 212 414Q200 394 214 376Z" fill="url(#krama)"/>
</g>
`;

export const cat = draw();
