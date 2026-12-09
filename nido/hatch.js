
const NIDO_DURATION = 9;
const clamp = value => Math.min(1, Math.max(0, value));
const mix = (start, end, part) => start + (end - start) * part;
const ease = part => {
  const x = clamp(part);
  return x * x * (3 - 2 * x);
};
const easeOut = part => 1 - (1 - clamp(part)) ** 3;
const rise = (t, start, seconds) => easeOut((t - start) / seconds);
const smooth = (t, start, seconds) => ease((t - start) / seconds);
const number = value => value.toFixed(3);
const transform = (x, y, ratio = 1, rotation = 0, dx = 0, dy = 0) =>
  `translate(${number(x + dx)} ${number(y + dy)}) rotate(${number(rotation)}) scale(${number(ratio)}) translate(${-x} ${-y})`;
const group = (children, opacity, motion = '') =>
  `<g opacity="${number(clamp(opacity))}" transform="${motion || 'translate(0 0)'}">${children}</g>`;

const nestBack = `<path d="M 118 285 C 118 232, 382 232, 382 285 C 382 335, 118 335, 118 285 Z" fill="#1A2634" />
        <path d="M 134 285 C 134 246, 366 246, 366 285" fill="none" stroke="#EAB338" stroke-width="7" stroke-linecap="round" />
        <path d="M 148 295 C 148 264, 352 264, 352 295" fill="none" stroke="#536271" stroke-width="9" stroke-linecap="round" />`;
const goldEggLeft = `<g transform="rotate(-14 185 275)">
          <ellipse cx="185" cy="275" rx="34" ry="46" fill="url(#goldEggGrad)" stroke="#1A2634" stroke-width="6" />
          
          <path d="M 168 255 C 166 242, 174 236, 180 238" fill="none" stroke="#FEF9C3" stroke-width="4" stroke-linecap="round" />
          
          <text x="185" y="286" text-anchor="middle" fill="#1A2634" font-size="28" font-weight="800" opacity="0.75">$</text>
        </g>
        
        <path opacity=".85" d="M 148 228 L 151 236 L 159 239 L 151 242 L 148 250 L 145 242 L 137 239 L 145 236 Z" fill="#EAB338" />
      `;
const goldEggRight = `<g transform="rotate(14 315 275)">
          <ellipse cx="315" cy="275" rx="34" ry="46" fill="url(#goldEggGrad)" stroke="#1A2634" stroke-width="6" />
          
          <path d="M 302 252 C 302 240, 310 235, 317 237" fill="none" stroke="#FEF9C3" stroke-width="4" stroke-linecap="round" />
          
          <path d="M 315 262 L 325 267 L 325 278 C 325 286, 315 292, 315 292 C 315 292, 305 286, 305 278 L 305 267 Z" fill="none" stroke="#1A2634" stroke-width="3.5" opacity="0.75" />
        </g>
        
        <path opacity=".85" d="M 352 225 L 354 231 L 360 233 L 354 235 L 352 241 L 350 235 L 344 233 L 350 231 Z" fill="#EAB338" />
      `;
const falconChest = `<path d="M209 198 Q203 168 244 166 Q285 162 294 199 L295 242 Q257 268 210 243 Z"
      fill="#fffaf0" stroke="#1A2634" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M212 185 Q194 203 207 232 Q222 240 232 220 L228 192 Z"
        fill="#64748b" stroke="#1A2634" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M289 184 Q308 204 291 233 Q278 239 271 222 L276 190 Z"
        fill="#64748b" stroke="#1A2634" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M239 212l5 5 5-5m7 4 5 5 5-5m-21 11 5 4 5-4"
        fill="none" stroke="#93a5aa" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
const falconHead = `<path d="M207 155 Q204 133 222 126 L216 112 Q230 112 235 122 Q256 115 280 124
        Q302 134 299 159 Q295 188 265 193 Q232 196 216 174 Q210 166 207 155Z"
        fill="#475569" stroke="#1A2634" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M217 155 Q227 143 244 156 Q255 166 266 153 Q284 145 293 157
        Q287 184 265 190 Q235 193 220 171 L227 167 Z"
        fill="#fffaf0"/>
      <path d="M224 153 Q232 147 236 153 L241 170 L232 175 L229 162 Z
        M277 152 Q283 147 289 154 L286 166 L279 173 L275 166 Z"
        fill="#475569"/>
      <path d="M245 163 Q254 156 264 162 Q271 168 261 176 L255 181 L250 174 Q243 171 245 163Z"
        fill="#f6c248" stroke="#1A2634" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M253 168 Q258 170 261 166" fill="none" stroke="#955610" stroke-width="1.5" stroke-linecap="round"/>`;
const falconEye = `<g transform="translate(0 -4)">
      <ellipse cx="234" cy="149" rx="8.4" ry="9.2" fill="#f2bd42" stroke="#1A2634" stroke-width="2"/>
      <ellipse cx="276" cy="149" rx="8.4" ry="9.2" fill="#f2bd42" stroke="#1A2634" stroke-width="2"/>
      <ellipse cx="235" cy="149" rx="4.6" ry="5.8" fill="#1A2634"/>
      <ellipse cx="275" cy="149" rx="4.6" ry="5.8" fill="#1A2634"/>
      <circle cx="236.7" cy="146.5" r="1.8" fill="#fffdf3"/>
      <circle cx="276.7" cy="146.5" r="1.8" fill="#fffdf3"/>
    </g>`;

const colors = {
  navy: '#1A2634', aqua: '#cce7d9', teal: '#285c58'
};

function lettering(words, y, size, weight, fill, tracking = 0) {
  return `<text x="270" y="${y}" fill="${fill}" text-anchor="middle" font-size="${size}" font-weight="${weight}" letter-spacing="${tracking}">${words}</text>`;
}

const wholeEgg = `<path d="M188 228 C185 177 211 126 250 126 C289 126 315 177 312 228 C312 286 288 316 250 316 C212 316 188 286 188 228 Z" fill="#fff9e7" stroke="#1A2634" stroke-width="6"/>
  <path d="M212 191 C214 173 225 158 235 155" fill="none" stroke="#f3d685" stroke-width="5" stroke-linecap="round"/>
  <path d="M207 205 L207 207" fill="none" stroke="#f3d685" stroke-width="5" stroke-linecap="round"/>`;
const shellTop = `<path d="M188 228 C185 177 211 126 250 126 C289 126 315 177 312 228 L290 208 L270 234 L250 208 L230 234 L210 208 Z" fill="#fff9e7" stroke="#1A2634" stroke-width="6" stroke-linejoin="round"/>
  <path d="M212 191 C214 173 225 158 235 155" fill="none" stroke="#f3d685" stroke-width="5" stroke-linecap="round"/>`;
const shellBottom = `<path d="M188 228 C188 286 212 316 250 316 C288 316 312 286 312 228 L290 208 L270 234 L250 208 L230 234 L210 208 Z" fill="#fff9e7" stroke="#1A2634" stroke-width="6" stroke-linejoin="round"/>`;
const nestFront = `<path d="M118 281 Q250 327 382 281 Q369 314 342 330 Q250 367 158 330 Q131 314 118 281 Z" fill="#6a4334" stroke="#1A2634" stroke-width="6" stroke-linejoin="round"/>
  <path d="M119 282 Q251 325 381 282 M128 298 Q260 350 373 299 M145 318 Q250 351 357 314 M172 330 Q239 350 320 329" fill="none" stroke="#eeb367" stroke-width="5.4" stroke-linecap="round"/>
  <path d="M143 299 Q189 319 221 314 M279 331 Q313 332 338 318 M167 323 Q215 337 252 332 M278 311 Q325 305 357 300" fill="none" stroke="#b77549" stroke-width="4.4" stroke-linecap="round"/>
  <path d="M123 293 L104 287 M369 303 L392 291 M166 330 L149 336" fill="none" stroke="#1A2634" stroke-width="5" stroke-linecap="round"/>`;

const background = `<defs>
    <radialGradient id="paper" cx="50%" cy="45%" r="68%"><stop stop-color="#fffbef"/><stop offset="1" stop-color="#fff0c9"/></radialGradient>
    <linearGradient id="goldEggGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FDE047"/><stop offset="45%" stop-color="#EAB338"/><stop offset="100%" stop-color="#B45309"/>
    </linearGradient>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.35" fill="#40877b" opacity=".17"/>
    </pattern>
    <clipPath id="badge"><circle cx="270" cy="419" r="163"/></clipPath>
    <clipPath id="shellClip">
      <path d="M 160 50 L 340 50 L 340 245 L 308 228 L 280 254 L 250 228 L 220 254 L 192 228 L 160 245 Z" />
    </clipPath>
  </defs>
  <rect width="540" height="960" fill="url(#paper)"/>`;

function star(size, color) {
  return `<path d="M0,-${size} Q${size * .16},-${size * .16} ${size},0 Q${size * .16},${size * .16} 0,${size} Q-${size * .16},${size * .16} -${size},0 Q-${size * .16},-${size * .16} 0,-${size}Z" fill="${color}"/>`;
}

function confetti(t) {
  const flecks = [
    [-105, -105, 13, '#f6bf37', -12], [-145, -61, 7, '#3f8d7b', 25],
    [92, -100, 12, '#ef9858', 12], [149, -54, 8, '#f5bd35', -24],
    [5, -145, 7, '#3f8d7b', 15], [127, 11, 9, '#f6bf37', 35],
    [-131, 18, 9, '#ef9858', -38]
  ];
  return flecks.map(([x, y, size, color, turn], i) => {
    const age = (t - 2.10 - i * 0.025);
    const travel = easeOut(age / 0.8);
    const fade = smooth(t, 2.10 + i * .025, .20) * (1 - smooth(t, 2.75, 1.10));
    return group(star(size, color), fade,
      transform(270, 390, mix(.35, 1.15, travel), turn * travel,
        x * travel, y * travel + (age > 0 ? Math.min(age * age * 12, 22) : 0))
        + ' translate(270 390)');
  }).join('');
}

function sideEgg(t, start, origin, content) {
  const age = t - start;
  const settle = easeOut(age / .56);
  const bounce = age > 0 && age < .67 ? 11 * Math.sin(Math.PI * smooth(t, start + .31, .36)) : 0;
  return group(content, rise(t, start, .25),
    transform(origin, 280, mix(.75, 1, settle), 0, 0, mix(-44, 0, settle) + bounce));
}

function centerEgg(t) {
  const drop = rise(t, .60, .41);
  const wobbleTime = Math.max(0, t - 1.03);
  const wobble = 11 * Math.sin(wobbleTime * Math.PI * 7.5) * Math.max(0, 1 - wobbleTime / 1.00);
  const placement = transform(250, 284, mix(.81, 1, drop), wobble, 0, mix(-51, 0, drop));
  if (t < 2.13) {
    const crack = `<path d="M188 228 L210 208 L230 234 L250 208 L270 234 L290 208 L312 228"
      fill="none" stroke="#1A2634" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"
      stroke-dasharray="180" stroke-dashoffset="${number(180 * (1 - smooth(t, 1.69, .42)))}"/>`;
    return group(wholeEgg + group(crack, rise(t, 1.69, .10)), rise(t, .60, .25), placement);
  }
  const pop = rise(t, 2.13, .67);
  const up = rise(t, 2.15, .78);
  const overshoot = Math.sin(Math.PI * smooth(t, 2.44, .54)) * -9;
  let headTilt = 0;
  if (t >= 2.85) {
    headTilt = Math.sin((t - 2.85) * 2.71) * 4.5;
  }
  const blink = Math.max(
    Math.max(0, 1 - Math.abs(t - 4.50) / .11),
    Math.max(0, 1 - Math.abs(t - 7.05) / .12));
  const eye = `<g transform="translate(0 143) scale(1 ${number(1 - .9 * blink)}) translate(0 -143)">${falconEye}</g>`;
  const head = group(falconHead + eye, 1, transform(262, 175, 1, headTilt));
  const falcon = group(falconChest + head, rise(t, 2.14, .28),
    transform(250, 240, mix(.89, 1, up), 0, 0, mix(73, 0, up) + overshoot));
  const hatch = `<g clip-path="url(#shellClip)">${falcon}</g>`;
  return hatch + shellBottom + group(shellTop, 1 - smooth(t, 2.30, .45),
    transform(250, 215, 1, -28 * pop, -17 * pop, -94 * pop));
}

function drawNido(t) {
  const opening = rise(t, .02, .65);
  const arrival = transform(250, 350, mix(.88, 1, opening), 0, 0, mix(35, 0, opening));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 430" aria-hidden="true">
    ${background.slice(0,background.indexOf('</defs>')+7)}
    <circle cx="250" cy="220" r="158" fill="#F4E9BE"/>
    <circle cx="250" cy="220" r="178" fill="none" stroke="#D6C795" stroke-width="1" stroke-dasharray="2 7"/>
    ${group(nestBack, opening, arrival)}${sideEgg(t,.37,185,goldEggLeft)}${sideEgg(t,.47,315,goldEggRight)}${centerEgg(t)}${group(nestFront,opening,arrival)}
  </svg>`;
}
