// art.js — small SVG building blocks for the Kebun Raya Pagi scenes.
// Every helper returns an SVG fragment string positioned in a 640x480 panel.
// Scenes compose these named objects so each panel reads at a glance and
// every difference is a change to one recognisable thing.

export const PANEL_W = 640;
export const PANEL_H = 480;

// Deterministic pseudo-random generator: both panels must scatter their
// flowers and grass identically, so nothing here may use Math.random.
export function seeded(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function sky(top, bottom, id) {
  return `<defs><linearGradient id="sky-${id}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/>
    </linearGradient></defs>
    <rect x="0" y="0" width="640" height="480" fill="url(#sky-${id})"/>`;
}

export function sun(x, y, r = 30, colour = "#ffd94d") {
  let rays = "";
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    rays += `<line x1="${x + Math.cos(a) * (r + 6)}" y1="${y + Math.sin(a) * (r + 6)}"
      x2="${x + Math.cos(a) * (r + 16)}" y2="${y + Math.sin(a) * (r + 16)}"
      stroke="${colour}" stroke-width="5" stroke-linecap="round"/>`;
  }
  return `${rays}<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}" stroke="#f2a81d" stroke-width="3"/>`;
}

export function cloud(x, y, scale = 1, colour = "#ffffff") {
  return `<g fill="${colour}" opacity="0.95">
    <ellipse cx="${x}" cy="${y}" rx="${44 * scale}" ry="${18 * scale}"/>
    <ellipse cx="${x - 30 * scale}" cy="${y + 6 * scale}" rx="${30 * scale}" ry="${14 * scale}"/>
    <ellipse cx="${x + 32 * scale}" cy="${y + 6 * scale}" rx="${32 * scale}" ry="${15 * scale}"/>
    <ellipse cx="${x + 2 * scale}" cy="${y - 12 * scale}" rx="${28 * scale}" ry="${16 * scale}"/></g>`;
}

export function bird(x, y, colour = "#33526e", flip = 1) {
  return `<path d="M ${x - 14 * flip} ${y} Q ${x - 5 * flip} ${y - 10} ${x} ${y}
    Q ${x + 5 * flip} ${y - 10} ${x + 14 * flip} ${y}" fill="none"
    stroke="${colour}" stroke-width="3.5" stroke-linecap="round"/>`;
}

export function tree(x, y, scale = 1, leaf = "#2e8b57", trunk = "#7a4a21") {
  return `<g>
    <rect x="${x - 7 * scale}" y="${y - 62 * scale}" width="${14 * scale}" height="${62 * scale}" rx="5" fill="${trunk}"/>
    <circle cx="${x}" cy="${y - 96 * scale}" r="${44 * scale}" fill="${leaf}"/>
    <circle cx="${x - 36 * scale}" cy="${y - 70 * scale}" r="${30 * scale}" fill="${leaf}" opacity="0.88"/>
    <circle cx="${x + 36 * scale}" cy="${y - 70 * scale}" r="${30 * scale}" fill="${leaf}" opacity="0.88"/>
    <circle cx="${x - 14 * scale}" cy="${y - 108 * scale}" r="${9 * scale}" fill="#ffffff" opacity="0.18"/>
  </g>`;
}

export function palm(x, y, scale = 1, leaf = "#1f9d63") {
  let fronds = "";
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * (0.08 + i * 0.17);
    const tipX = x + Math.cos(a) * 74 * scale * (i < 3 ? -1 : 1) * (i % 3 === 2 ? 0.55 : 1);
    const tipY = y - 118 * scale - Math.sin(a) * 26 * scale;
    fronds += `<path d="M ${x} ${y - 112 * scale} Q ${(x + tipX) / 2} ${tipY - 22 * scale} ${tipX} ${tipY + 16 * scale}"
      fill="none" stroke="${leaf}" stroke-width="${7 * scale}" stroke-linecap="round"/>`;
  }
  return `<path d="M ${x} ${y} Q ${x + 10 * scale} ${y - 60 * scale} ${x} ${y - 112 * scale}"
    fill="none" stroke="#8a5a2b" stroke-width="${11 * scale}" stroke-linecap="round"/>${fronds}
    <circle cx="${x - 8 * scale}" cy="${y - 104 * scale}" r="${8 * scale}" fill="#6b4423"/>
    <circle cx="${x + 9 * scale}" cy="${y - 100 * scale}" r="${8 * scale}" fill="#6b4423"/>`;
}

export function bush(x, y, scale = 1, colour = "#3da35d") {
  return `<g fill="${colour}">
    <ellipse cx="${x}" cy="${y}" rx="${42 * scale}" ry="${24 * scale}"/>
    <ellipse cx="${x - 28 * scale}" cy="${y + 6 * scale}" rx="${28 * scale}" ry="${18 * scale}"/>
    <ellipse cx="${x + 28 * scale}" cy="${y + 6 * scale}" rx="${28 * scale}" ry="${18 * scale}"/></g>`;
}

export function flower(x, y, petal = "#ff5c8a", centre = "#ffd94d", scale = 1) {
  let petals = "";
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    petals += `<circle cx="${x + Math.cos(a) * 7 * scale}" cy="${y + Math.sin(a) * 7 * scale}" r="${6 * scale}" fill="${petal}"/>`;
  }
  return `<line x1="${x}" y1="${y + 4 * scale}" x2="${x}" y2="${y + 20 * scale}" stroke="#2e7d46" stroke-width="${3 * scale}"/>
    ${petals}<circle cx="${x}" cy="${y}" r="${4.5 * scale}" fill="${centre}"/>`;
}

export function flowerBed(seed, y, count, palette) {
  const rand = seeded(seed);
  let out = "";
  for (let i = 0; i < count; i++) {
    const x = 18 + rand() * 604;
    const yy = y + rand() * 34;
    out += flower(x, yy, palette[Math.floor(rand() * palette.length)], "#fff3b0", 0.8 + rand() * 0.5);
  }
  return out;
}

export function grassTufts(seed, y, count, colour = "#57a773") {
  const rand = seeded(seed);
  let out = "";
  for (let i = 0; i < count; i++) {
    const x = 10 + rand() * 620;
    const yy = y + rand() * 40;
    out += `<path d="M ${x} ${yy} l -5 -13 M ${x + 5} ${yy} l 0 -15 M ${x + 10} ${yy} l 5 -12"
      stroke="${colour}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  }
  return out;
}

export function lampPost(x, y, lit = true, colour = "#274156") {
  return `<g>
    <rect x="${x - 3}" y="${y - 96}" width="6" height="96" fill="${colour}"/>
    <rect x="${x - 12}" y="${y - 4}" width="24" height="7" rx="3" fill="${colour}"/>
    <circle cx="${x}" cy="${y - 106}" r="13" fill="${lit ? "#ffe9a3" : "#cfd8dc"}" stroke="${colour}" stroke-width="4"/>
    <path d="M ${x - 16} ${y - 114} L ${x} ${y - 130} L ${x + 16} ${y - 114} Z" fill="${colour}"/></g>`;
}

export function bench(x, y, colour = "#a0522d", flip = 1) {
  return `<g transform="translate(${x} ${y}) scale(${flip} 1)">
    <rect x="-46" y="-34" width="92" height="9" rx="4" fill="${colour}"/>
    <rect x="-46" y="-20" width="92" height="9" rx="4" fill="${colour}"/>
    <rect x="-50" y="-4" width="100" height="10" rx="4" fill="${colour}"/>
    <rect x="-42" y="6" width="8" height="22" fill="#4a3728"/>
    <rect x="34" y="6" width="8" height="22" fill="#4a3728"/></g>`;
}

export function butterfly(x, y, wing = "#b388ff", flip = 1) {
  return `<g transform="translate(${x} ${y}) scale(${flip} 1)">
    <ellipse cx="-11" cy="-7" rx="12" ry="8" fill="${wing}" transform="rotate(-28)"/>
    <ellipse cx="11" cy="-7" rx="12" ry="8" fill="${wing}" transform="rotate(28)"/>
    <ellipse cx="-9" cy="8" rx="9" ry="6" fill="${wing}" opacity="0.75"/>
    <ellipse cx="9" cy="8" rx="9" ry="6" fill="${wing}" opacity="0.75"/>
    <rect x="-2.5" y="-13" width="5" height="26" rx="2.5" fill="#333"/>
    <path d="M 0 -13 q -8 -9 -13 -10 M 0 -13 q 8 -9 13 -10" stroke="#333" fill="none" stroke-width="2"/></g>`;
}

export function cat(x, y, colour = "#f4a259", flip = 1) {
  return `<g transform="translate(${x} ${y}) scale(${flip} 1)">
    <ellipse cx="0" cy="0" rx="26" ry="15" fill="${colour}"/>
    <circle cx="24" cy="-12" r="13" fill="${colour}"/>
    <path d="M 15 -22 l 3 -11 l 8 8 Z M 28 -24 l 7 -9 l 4 11 Z" fill="${colour}"/>
    <path d="M -24 -4 q -22 -16 -12 -34" stroke="${colour}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="28" cy="-14" r="2.4" fill="#263238"/><circle cx="20" cy="-14" r="2.4" fill="#263238"/>
    <path d="M -14 12 v 10 M 14 12 v 10" stroke="${colour}" stroke-width="7" stroke-linecap="round"/></g>`;
}

export function kite(x, y, colour = "#ef476f", tail = "#118ab2") {
  return `<g>
    <path d="M ${x} ${y - 34} L ${x + 26} ${y} L ${x} ${y + 42} L ${x - 26} ${y} Z" fill="${colour}" stroke="#ffffff" stroke-width="3"/>
    <line x1="${x - 26}" y1="${y}" x2="${x + 26}" y2="${y}" stroke="#ffffff" stroke-width="2.5"/>
    <line x1="${x}" y1="${y - 34}" x2="${x}" y2="${y + 42}" stroke="#ffffff" stroke-width="2.5"/>
    <path d="M ${x} ${y + 42} q 14 22 -4 38 q -16 15 -6 34" fill="none" stroke="${tail}" stroke-width="3"/>
    <circle cx="${x + 6}" cy="${y + 62}" r="5" fill="${tail}"/>
    <circle cx="${x - 8}" cy="${y + 88}" r="5" fill="${colour}"/></g>`;
}

export function signBoard(x, y, text, board = "#fff8e1", post = "#7a4a21") {
  return `<g>
    <rect x="${x - 4}" y="${y}" width="8" height="46" fill="${post}"/>
    <rect x="${x - 62}" y="${y - 40}" width="124" height="42" rx="8" fill="${board}" stroke="${post}" stroke-width="3.5"/>
    <text x="${x}" y="${y - 13}" text-anchor="middle" font-size="17" font-weight="700" fill="#4a3728"
      font-family="Verdana, sans-serif">${text}</text></g>`;
}

export function pot(x, y, plant = "#2e8b57", potColour = "#c96f4a", scale = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M -20 0 h 40 l -6 34 h -28 Z" fill="${potColour}"/>
    <rect x="-23" y="-8" width="46" height="10" rx="3" fill="${potColour}"/>
    <path d="M 0 -8 q -20 -26 -30 -24 M 0 -8 q 0 -34 6 -40 M 0 -8 q 20 -26 30 -22"
      stroke="${plant}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="-30" cy="-32" r="8" fill="${plant}"/><circle cx="6" cy="-48" r="9" fill="${plant}"/>
    <circle cx="30" cy="-30" r="8" fill="${plant}"/></g>`;
}

export function balloon(x, y, colour = "#ef476f") {
  return `<g>
    <ellipse cx="${x}" cy="${y}" rx="20" ry="25" fill="${colour}"/>
    <path d="M ${x - 8} ${y - 14} a 12 16 0 0 1 8 -8" stroke="#ffffff" stroke-width="4" fill="none" opacity="0.7"/>
    <path d="M ${x} ${y + 25} l -5 8 h 10 Z" fill="${colour}"/>
    <path d="M ${x} ${y + 33} q 8 18 -2 34" stroke="#546e7a" fill="none" stroke-width="2.4"/></g>`;
}

export function duck(x, y, body = "#ffffff", flip = 1) {
  return `<g transform="translate(${x} ${y}) scale(${flip} 1)">
    <ellipse cx="0" cy="0" rx="27" ry="16" fill="${body}"/>
    <circle cx="22" cy="-14" r="11" fill="${body}"/>
    <path d="M 31 -15 l 15 4 l -15 6 Z" fill="#ffb703"/>
    <circle cx="25" cy="-17" r="2.4" fill="#263238"/>
    <path d="M -24 -6 q -14 -12 -6 -22 q 12 4 14 16 Z" fill="${body}"/>
    <ellipse cx="-4" cy="-2" rx="14" ry="8" fill="#00000018"/></g>`;
}

export function fence(y, colour = "#ffffff", gapAt = -1) {
  let out = `<rect x="0" y="${y + 14}" width="640" height="7" fill="${colour}"/>`;
  for (let x = 12; x < 640; x += 42) {
    if (Math.abs(x - gapAt) < 24) continue;
    out += `<path d="M ${x} ${y + 42} v -34 l 7 -9 l 7 9 v 34 Z" fill="${colour}"/>`;
  }
  return out;
}

export function pathStones(seed, y) {
  const rand = seeded(seed);
  let out = "";
  for (let i = 0; i < 9; i++) {
    out += `<ellipse cx="${60 + i * 66 + rand() * 18}" cy="${y + rand() * 16}" rx="26" ry="10" fill="#e8dcc3" stroke="#cbb98f" stroke-width="2"/>`;
  }
  return out;
}
