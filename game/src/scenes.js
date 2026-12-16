// scenes.js — the five Kebun Raya Pagi (botanical garden at dawn) scenes.
// Each scene draws the same dense picture twice; the right-hand panel flips
// exactly ten named details. `diffs` records where each change lives so the
// game can mark finds, and the tests can prove all fifty are fair.

import {
  sky, sun, cloud, bird, tree, palm, bush, flower, flowerBed, grassTufts,
  lampPost, bench, butterfly, cat, kite, signBoard, pot, balloon, duck,
  fence, pathStones,
} from "./art.js";

// pick(alt, left, right): the left panel always shows `left`.
const pick = (alt, left, right) => (alt ? right : left);
const show = (alt, fragment) => (alt ? "" : fragment);
const onlyAlt = (alt, fragment) => (alt ? fragment : "");

function distantTrees(y, colour) {
  let out = "";
  for (const [x, s] of [[40, 0.8], [130, 1], [235, 0.75], [420, 0.85], [520, 1], [610, 0.8]]) {
    out += tree(x, y, s, colour, "#5d4037");
  }
  return out;
}

function ground(top, bottom) {
  return `<rect x="0" y="330" width="640" height="150" fill="${bottom}"/>
    <rect x="0" y="330" width="640" height="26" fill="${top}"/>`;
}

// ---------------------------------------------------------------- scene 1
function fountainGate(alt) {
  const water = pick(alt, "#29b6f6", "#ab47bc");
  return `
  ${sky("#8fd8f2", "#e8fbff", "gate")}
  ${sun(88, 72, 30)}
  ${cloud(240, 58, 0.9)}${show(alt, cloud(505, 62, 0.8))}
  ${bird(360, 92)}${show(alt, bird(408, 70, "#33526e", -1))}${bird(452, 104)}
  ${distantTrees(342, "#66bb8a")}
  ${ground("#7cc47f", "#4e9a51")}
  ${fence(300)}
  <g>
    <rect x="196" y="196" width="20" height="150" fill="#8d6e63"/>
    <rect x="424" y="196" width="20" height="150" fill="#8d6e63"/>
    <path d="M 186 206 Q 320 118 454 206 L 454 228 Q 320 146 186 228 Z" fill="#6d4c41"/>
    <rect x="238" y="150" width="164" height="40" rx="10" fill="${pick(alt, "#fff8e1", "#c8e6c9")}" stroke="#6d4c41" stroke-width="4"/>
    <text x="320" y="177" text-anchor="middle" font-size="23" font-weight="800" fill="#33691e" font-family="Verdana, sans-serif">${pick(alt, "KEBUN RAYA", "TAMAN KOTA")}</text>
    <path d="M 320 118 l ${pick(alt, 44, -44)} 13 l ${pick(alt, -44, 44)} 13 Z" fill="#ef476f"/>
    <rect x="317" y="104" width="6" height="52" fill="#5d4037"/>
  </g>
  <g>
    <ellipse cx="320" cy="402" rx="118" ry="34" fill="#b0bec5"/>
    <ellipse cx="320" cy="394" rx="104" ry="28" fill="${water}"/>
    <rect x="306" y="330" width="28" height="58" fill="#90a4ae"/>
    <ellipse cx="320" cy="330" rx="42" ry="13" fill="#b0bec5"/>
    <path d="M 320 268 q -52 26 -62 62 M 320 268 q 52 26 62 62 M 320 262 v 66"
      stroke="${water}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="320" cy="258" r="11" fill="${water}"/>
    <circle cx="252" cy="338" r="6" fill="${water}"/><circle cx="388" cy="338" r="6" fill="${water}"/>
  </g>
  ${tree(96, 352, 1.05, "#2e8b57")}${palm(560, 356, 0.95)}
  ${lampPost(160, 392)}${lampPost(482, 392)}
  ${bench(118, 428, pick(alt, "#a0522d", "#1565c0"))}
  ${bench(524, 428)}
  ${show(alt, cat(528, 396))}
  ${balloon(128, 252, pick(alt, "#ef476f", "#00b8a9"))}
  ${butterfly(pick(alt, 178, 220), pick(alt, 148, 122), "#ffb703")}
  ${onlyAlt(alt, pot(468, 414, "#ef476f", "#7e57c2", 0.95))}
  ${bush(52, 448, 0.9)}${bush(596, 450, 0.9, "#2f855a")}
  ${flowerBed(11, 428, 26, ["#ff5c8a", "#ffd94d", "#ffffff", "#b388ff"])}
  ${grassTufts(12, 436, 22)}
  ${pathStones(13, 452)}`;
}

// ---------------------------------------------------------------- scene 2
function orchidHouse(alt) {
  let panes = "";
  for (let i = 0; i < 7; i++) {
    panes += `<line x1="${70 + i * 84}" y1="96" x2="${70 + i * 84}" y2="352" stroke="#a7c4bc" stroke-width="5"/>`;
  }
  let shelfPots = "";
  const potColours = ["#c96f4a", "#7e57c2", "#26a69a", "#ef476f", "#ffa726", "#42a5f5"];
  for (let i = 0; i < 6; i++) {
    const x = 92 + i * 92;
    shelfPots += pot(x, 300, "#2e8b57", i === 3 ? pick(alt, "#ef476f", "#ffd94d") : i === 0 ? pick(alt, "#c96f4a", "#42a5f5") : potColours[i], 0.82);
    shelfPots += flower(x, 238, ["#ff5c8a", "#b388ff", "#ffffff"][i % 3], "#ffd94d", 1.15);
  }
  return `
  ${sky("#ffe9c9", "#fff7e6", "orchid")}
  ${sun(566, 66, 26, pick(alt, "#ffd94d", "#ff8fb3"))}
  <path d="M 40 356 L 40 170 Q 320 40 600 170 L 600 356 Z" fill="#dff3ec" opacity="0.75"/>
  <path d="M 40 356 L 40 170 Q 320 40 600 170 L 600 356" fill="none" stroke="#5f8d7d" stroke-width="9"/>
  ${panes}
  <path d="M 52 196 Q 320 84 588 196" fill="none" stroke="#a7c4bc" stroke-width="5"/>
  ${ground("#a8c686", "#7ba05b")}
  <rect x="56" y="322" width="528" height="14" rx="5" fill="#8d6e63"/>
  <rect x="70" y="336" width="12" height="52" fill="#6d4c41"/>
  <rect x="558" y="336" width="12" height="52" fill="#6d4c41"/>
  ${shelfPots}
  ${show(alt, `<line x1="168" y1="104" x2="168" y2="150" stroke="#6d4c41" stroke-width="3"/>${pot(168, 182, "#ff5c8a", "#8d6e63", 0.9)}`)}
  <line x1="320" y1="82" x2="320" y2="128" stroke="#6d4c41" stroke-width="3"/>
  ${pot(320, 160, "#b388ff", "#8d6e63", 0.95)}
  <line x1="472" y1="104" x2="472" y2="150" stroke="#6d4c41" stroke-width="3"/>
  ${pot(472, 182, "#ffffff", "#8d6e63", 0.9)}
  ${signBoard(320, 408, pick(alt, "ANGGREK", "MELATI"), "#fff8e1")}
  <g transform="translate(${pick(alt, 116, 158)} 418)">
    <path d="M -22 0 h 44 l -6 34 h -32 Z" fill="${pick(alt, "#26a69a", "#ef476f")}"/>
    <path d="M 20 6 l 30 -18 l 6 10 l -28 16 Z" fill="${pick(alt, "#26a69a", "#ef476f")}"/>
    <path d="M -22 8 q -20 4 -16 22" stroke="#37474f" stroke-width="6" fill="none"/>
  </g>
  ${onlyAlt(alt, butterfly(520, 226, "#42a5f5", -1))}
  ${butterfly(96, 196, "#ffb703")}
  ${cat(540, 436, "#90a4ae", pick(alt, 1, -1))}
  ${flowerBed(21, 430, 20, ["#ff5c8a", "#b388ff", "#ffffff"])}
  ${grassTufts(22, 440, 16)}
  ${bush(52, 452, 0.8)}${bush(596, 452, 0.8)}
  ${onlyAlt(alt, balloon(84, 96, "#7e57c2"))}
  ${show(alt, flower(452, 420, "#ef476f", "#ffffff", 1.5))}
  ${flower(196, 424, "#ffd94d", "#ef476f", 1.4)}`;
}

// ---------------------------------------------------------------- scene 3
function lotusPond(alt) {
  let pads = "";
  const padSpots = [[96, 392], [176, 424], [452, 420], [548, 388], [392, 448], [250, 448]];
  padSpots.forEach(([x, y], i) => {
    const moved = alt && i === 4;
    pads += `<path d="M ${moved ? x + 44 : x} ${y} m -30 0 a 30 13 0 1 0 60 0 a 30 13 0 1 0 -60 0 l 30 -4 Z" fill="#43a047"/>`;
  });
  return `
  ${sky("#a5ddf5", "#eafaf1", "pond")}
  ${sun(96, 68, 28)}${cloud(320, 56, 0.85)}${cloud(532, 84, 0.7)}
  ${bird(238, 96)}${bird(430, 66, "#33526e", -1)}
  ${distantTrees(330, "#5da271")}
  <rect x="0" y="318" width="640" height="162" fill="#7cc47f"/>
  <ellipse cx="320" cy="404" rx="292" ry="72" fill="#4fc3d9"/>
  <ellipse cx="320" cy="396" rx="262" ry="58" fill="#79d7ea"/>
  <g>
    <path d="M 148 348 Q 320 272 492 348 L 492 366 Q 320 296 148 366 Z" fill="#b5651d"/>
    <path d="M 148 348 Q 320 272 492 348" fill="none" stroke="#8d4e12" stroke-width="8"/>
    ${[190, 250, 320, 390, 450].map((x) => `<line x1="${x}" y1="${348 - Math.sin((x - 148) / 344 * Math.PI) * 42}" x2="${x}" y2="${366 - Math.sin((x - 148) / 344 * Math.PI) * 42}" stroke="#8d4e12" stroke-width="7"/>`).join("")}
    <rect x="312" y="262" width="6" height="46" fill="#5d4037"/>
    <path d="M 318 262 l ${pick(alt, 40, -40)} 11 l ${pick(alt, -40, 40)} 11 Z" fill="#00b8a9"/>
  </g>
  ${onlyAlt(alt, `<rect x="296" y="310" width="48" height="13" rx="4" fill="#ffd94d" stroke="#8d4e12" stroke-width="3"/>`)}
  ${pads}
  ${flower(120, 378, pick(alt, "#ff8fb3", "#ffffff"), "#ffd94d", 1.6)}
  ${flower(500, 402, "#ff8fb3", "#ffd94d", 1.5)}
  ${flower(292, 430, "#ffffff", "#ffd94d", 1.3)}
  ${show(alt, duck(212, 398))}
  ${duck(428, 382, "#ffe082", -1)}
  ${onlyAlt(alt, `<g><ellipse cx="330" cy="416" rx="24" ry="10" fill="#fb8c00"/>
    <path d="M 306 416 l -16 -10 v 20 Z" fill="#fb8c00"/><circle cx="344" cy="413" r="3" fill="#263238"/></g>`)}
  ${onlyAlt(alt, `<g><ellipse cx="560" cy="438" rx="18" ry="12" fill="#66bb6a"/>
    <circle cx="550" cy="428" r="6" fill="#66bb6a"/><circle cx="568" cy="428" r="6" fill="#66bb6a"/>
    <circle cx="550" cy="427" r="2.4" fill="#263238"/><circle cx="568" cy="427" r="2.4" fill="#263238"/></g>`)}
  ${palm(66, 344, 1)}${tree(584, 346, 0.95, "#2e8b57")}
  ${lampPost(128, 356)}${lampPost(516, 356, pick(alt, true, false))}
  ${bench(320, 344, "#8d6e63")}
  ${signBoard(106, 452, pick(alt, "TERATAI", "DANAU"))}
  ${butterfly(548, 196, "#ff8fb3")}
  ${show(alt, butterfly(150, 176, "#7e57c2"))}
  ${flowerBed(31, 446, 16, ["#ffffff", "#ff8fb3", "#ffd94d"])}
  ${grassTufts(32, 440, 18)}`;
}

// ---------------------------------------------------------------- scene 4
function butterflyGarden(alt) {
  let bigBlooms = "";
  const blooms = [[84, 330, "#ff5c8a"], [196, 356, "#ffb703"], [452, 352, "#b388ff"], [562, 326, "#ff8fb3"]];
  for (const [x, y, c] of blooms) bigBlooms += flower(x, y, c, "#fff3b0", 2.1);
  return `
  ${sky("#b8e6f5", "#fef9e7", "wings")}
  ${sun(552, 70, 29)}${cloud(150, 62, 0.9)}${cloud(372, 46, 0.7)}
  ${bird(268, 92)}
  ${distantTrees(338, "#6fbf73")}
  ${ground("#8fd07a", "#58a65c")}
  <g>
    <path d="M 226 356 L 226 196 Q 320 128 414 196 L 414 356" fill="none" stroke="#8d6e63" stroke-width="10"/>
    <path d="M 226 268 Q 320 214 414 268 M 226 322 Q 320 272 414 322" fill="none" stroke="#8d6e63" stroke-width="6"/>
    ${flower(238, 196, "#ff5c8a", "#ffffff", 1.2)}${flower(320, 152, "#ffd94d", "#ef476f", 1.2)}
    ${flower(402, 196, pick(alt, "#b388ff", "#ff5c8a"), "#ffffff", 1.2)}
    ${flower(262, 252, "#ffffff", "#ffd94d", 1.1)}${flower(378, 252, "#ff8fb3", "#ffffff", 1.1)}
  </g>
  ${bigBlooms}
  ${show(alt, flower(320, 392, "#ffd94d", "#8d4e12", 2.3))}
  ${butterfly(140, 170, pick(alt, "#42a5f5", "#ef476f"))}
  ${butterfly(500, 150, "#ffb703", -1)}
  ${show(alt, butterfly(320, 232, "#66bb6a"))}
  ${butterfly(96, 258, "#b388ff")}
  ${onlyAlt(alt, butterfly(548, 244, "#00b8a9", -1))}
  <g>
    <path d="M 96 120 q 34 -16 34 22 q 0 40 -34 40 q -34 0 -34 -40 q 0 -38 34 -22" fill="#ffb703"/>
    <path d="M 64 ${pick(alt, 142, 132)} h 64 M 68 ${pick(alt, 164, 176)} h 56" stroke="#8d4e12" stroke-width="7"/>
    <ellipse cx="96" cy="188" rx="12" ry="8" fill="#5d4037"/>
    <line x1="96" y1="104" x2="96" y2="76" stroke="#5d4037" stroke-width="5"/>
  </g>
  ${onlyAlt(alt, `<g><ellipse cx="470" cy="104" rx="15" ry="11" fill="#ffd94d"/>
    <path d="M 464 94 v 20 M 474 94 v 20" stroke="#263238" stroke-width="5"/>
    <ellipse cx="462" cy="88" rx="11" ry="6" fill="#ffffff" opacity="0.85"/></g>`)}
  ${bench(150, 438)}${bench(496, 438, "#6d4c41", pick(alt, 1, -1))}
  ${show(alt, cat(150, 404, "#5d4037"))}
  ${lampPost(52, 404)}${lampPost(592, 404)}
  ${signBoard(320, 452, pick(alt, "KUPU-KUPU", "LEBAH"))}
  ${flowerBed(41, 424, 30, ["#ff5c8a", "#ffd94d", "#b388ff", "#ffffff", "#ff8fb3"])}
  ${grassTufts(42, 436, 24)}
  ${bush(36, 452, 0.85)}${bush(608, 452, 0.85, "#2f855a")}`;
}

// ---------------------------------------------------------------- scene 5
function kiteField(alt) {
  return `
  ${sky("#ffd9a0", "#fff3d6", "kite")}
  ${sun(320, 84, 34, "#ffb703")}${cloud(120, 66, 0.85)}${cloud(520, 58, 0.9)}
  ${bird(196, 118)}${show(alt, bird(408, 52, "#33526e", -1))}
  ${distantTrees(344, "#7fb069")}
  ${ground("#95c46a", "#6aa84f")}
  <g>
    <path d="M 84 356 q 10 -92 -34 -142 M 96 356 q -4 -104 34 -150 M 90 356 v -128"
      stroke="#5d4037" stroke-width="17" fill="none" stroke-linecap="round"/>
    <circle cx="90" cy="168" r="72" fill="#2e7d46"/>
    <circle cx="26" cy="204" r="44" fill="#35965a"/><circle cx="156" cy="200" r="46" fill="#35965a"/>
    <circle cx="64" cy="138" r="12" fill="#ffffff" opacity="0.16"/>
    ${show(alt, `<circle cx="118" cy="186" r="9" fill="#ef476f"/><circle cx="52" cy="176" r="9" fill="#ef476f"/>`)}
  </g>
  ${kite(268, 150, pick(alt, "#ef476f", "#00b8a9"))}
  ${show(alt, kite(470, 118, "#7e57c2", "#ffb703"))}
  ${kite(560, 226, "#ffb703", "#ef476f")}
  <path d="M 268 196 Q 300 300 356 392 M 560 272 Q 520 340 470 398" stroke="#546e7a" stroke-width="2.2" fill="none"/>
  <g>
    <rect x="238" y="408" width="188" height="52" rx="8" fill="${pick(alt, "#ef476f", "#118ab2")}"/>
    <path d="M 238 434 h 188 M 285 408 v 52 M 332 408 v 52 M 379 408 v 52" stroke="#ffffff" stroke-width="6" opacity="0.75"/>
  </g>
  <g transform="translate(${pick(alt, 452, 496)} 420)">
    <path d="M -30 0 h 60 l -8 36 h -44 Z" fill="#c98a4b"/>
    <path d="M -30 0 q 30 -34 60 0" fill="none" stroke="#8d5a2b" stroke-width="7"/>
    <rect x="-32" y="-6" width="64" height="11" rx="5" fill="#a9713a"/>
  </g>
  ${cat(196, 436, "#f4a259", pick(alt, 1, -1))}
  ${onlyAlt(alt, balloon(150, 300, "#42a5f5"))}
  <g>
    <circle cx="368" cy="368" r="15" fill="#ffcf9f"/>
    <path d="M 368 383 v 34 M 368 394 l 30 -18 M 368 394 l -24 14 M 368 417 l -16 30 M 368 417 l 18 30"
      stroke="#1565c0" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M 352 360 a 16 16 0 0 1 32 0 Z" fill="${pick(alt, "#ffd94d", "#ef476f")}"/>
  </g>
  <g>
    <circle cx="150" cy="420" r="21" fill="none" stroke="#37474f" stroke-width="6"/>
    <circle cx="216" cy="420" r="21" fill="none" stroke="#37474f" stroke-width="6"/>
    <path d="M 150 420 L 182 384 L 216 420 L 176 420 L 196 384 M 182 384 h 26" stroke="${pick(alt, "#c62828", "#1565c0")}" stroke-width="6" fill="none"/>
  </g>
  ${lampPost(596, 398)}${bench(552, 446)}
  ${signBoard(92, 452, "LAYANGAN")}
  ${flowerBed(51, 440, 22, ["#ffffff", "#ffd94d", "#ff8fb3"])}
  ${grassTufts(52, 434, 26)}`;
}

const diff = (id, x, y, kind, label) => ({ id, x, y, kind, label });

export const SCENES = [
  {
    id: "gerbang-air-mancur",
    title: "1 · Fountain Gate",
    subtitle: "Gerbang & air mancur",
    seconds: 180,
    radius: 36,
    draw: fountainGate,
    diffs: [
      diff("gate-cloud", 505, 62, "missing", "a small cloud drifted away"),
      diff("gate-sign", 320, 168, "changed", "the gate sign now reads TAMAN KOTA"),
      diff("gate-flag", 320, 128, "flipped", "the gate flag flipped direction"),
      diff("gate-water", 320, 330, "colour", "the fountain water turned purple"),
      diff("gate-cat", 528, 396, "missing", "the cat left the right bench"),
      diff("gate-balloon", 128, 252, "colour", "the balloon turned teal"),
      diff("gate-butterfly", 199, 135, "moved", "the yellow butterfly moved up"),
      diff("gate-pot", 468, 398, "added", "a purple flower pot appeared"),
      diff("gate-bird", 408, 70, "missing", "one bird flew off"),
      diff("gate-bench", 118, 414, "colour", "the left bench turned blue"),
    ],
  },
  {
    id: "rumah-anggrek",
    title: "2 · Orchid House",
    subtitle: "Rumah anggrek",
    seconds: 170,
    radius: 34,
    draw: orchidHouse,
    diffs: [
      diff("orchid-hanging", 168, 166, "missing", "a hanging orchid vanished"),
      diff("orchid-pot", 368, 286, "colour", "the pink shelf pot turned yellow"),
      diff("orchid-sign", 320, 390, "changed", "the sign now reads MELATI"),
      diff("orchid-can", 137, 430, "moved", "the watering can slid right and turned pink"),
      diff("orchid-butterfly", 520, 226, "added", "a blue butterfly slipped inside"),
      diff("orchid-cat", 540, 436, "flipped", "the grey cat turned around"),
      diff("orchid-balloon", 84, 96, "added", "a purple balloon floated in"),
      diff("orchid-flower", 452, 420, "missing", "the big pink bloom is gone"),
      diff("orchid-sun", 566, 66, "colour", "the sun blushed pink"),
      diff("orchid-shelf", 92, 286, "colour", "the first shelf pot turned blue"),
    ],
  },
  {
    id: "kolam-teratai",
    title: "3 · Lotus Pond",
    subtitle: "Kolam teratai & jembatan",
    seconds: 160,
    radius: 32,
    draw: lotusPond,
    diffs: [
      diff("pond-duck", 212, 398, "missing", "the white duck swam away"),
      diff("pond-lotus", 120, 378, "colour", "the pink lotus turned white"),
      diff("pond-koi", 330, 416, "added", "an orange koi surfaced"),
      diff("pond-frog", 560, 434, "added", "a frog hopped onto the bank"),
      diff("pond-flag", 318, 272, "flipped", "the bridge flag flipped"),
      diff("pond-pad", 414, 448, "moved", "a lily pad drifted right"),
      diff("pond-lamp", 516, 292, "changed", "the right lamp went out"),
      diff("pond-butterfly", 150, 176, "missing", "the purple butterfly left"),
      diff("pond-sign", 106, 434, "changed", "the sign now reads DANAU"),
      diff("pond-bridge", 320, 322, "added", "the bridge gained a golden plank"),
    ],
  },
  {
    id: "taman-kupu",
    title: "4 · Butterfly Garden",
    subtitle: "Taman kupu-kupu",
    seconds: 150,
    radius: 30,
    draw: butterflyGarden,
    diffs: [
      diff("wings-blue", 140, 170, "colour", "the blue butterfly turned pink"),
      diff("wings-green", 320, 232, "missing", "the green butterfly vanished"),
      diff("wings-teal", 548, 244, "added", "a teal butterfly arrived"),
      diff("wings-sunflower", 320, 392, "missing", "the big sunflower is gone"),
      diff("wings-bee", 470, 104, "added", "a bee came to visit"),
      diff("wings-arch-flower", 402, 196, "colour", "the arch bloom turned pink"),
      diff("wings-bench", 496, 424, "flipped", "the right bench flipped"),
      diff("wings-sign", 320, 434, "changed", "the sign now reads LEBAH"),
      diff("wings-hive", 96, 150, "changed", "the beehive stripes shifted"),
      diff("wings-cat", 150, 404, "missing", "the dark cat slipped off the bench"),
    ],
  },
  {
    id: "lapangan-layangan",
    title: "5 · Kite Field",
    subtitle: "Lapangan layangan & beringin",
    seconds: 140,
    radius: 28,
    draw: kiteField,
    diffs: [
      diff("kite-red", 268, 150, "colour", "the red kite turned teal"),
      diff("kite-purple", 470, 118, "missing", "the purple kite flew away"),
      diff("kite-blanket", 332, 434, "colour", "the picnic blanket turned blue"),
      diff("kite-basket", 474, 430, "moved", "the picnic basket slid right"),
      diff("kite-cat", 196, 436, "flipped", "the orange cat turned around"),
      diff("kite-balloon", 150, 300, "added", "a blue balloon appeared"),
      diff("kite-hat", 368, 362, "colour", "the child's cap turned pink"),
      diff("kite-bird", 408, 52, "missing", "a bird left the sky"),
      diff("kite-fruit", 86, 182, "missing", "the red fruit fell from the banyan"),
      diff("kite-bike", 183, 408, "colour", "the bicycle turned blue"),
    ],
  },
];

export const TOTAL_DIFFS = SCENES.reduce((sum, scene) => sum + scene.diffs.length, 0);

export function sceneSvg(scene, alt) {
  return `<svg viewBox="0 0 640 480" role="img" aria-label="${scene.title} ${alt ? "right" : "left"} picture" preserveAspectRatio="xMidYMid meet">${scene.draw(alt)}</svg>`;
}
