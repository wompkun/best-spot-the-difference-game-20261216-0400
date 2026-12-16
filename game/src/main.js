// main.js — DOM wiring for Kebun Raya Pagi: renders the twin SVG panels,
// markers on both pictures, hover magnifier, keyboard lens, HUD and timer.

import { SCENES, sceneSvg } from "./scenes.js";
import {
  createGame, currentScene, remaining, overallProgress, guessAt, useHint,
  tick, nextScene, restartScene, jumpToScene, formatClock,
} from "./game.js";

const $ = (id) => document.getElementById(id);
const panels = [$("panel-left"), $("panel-right")];
const game = createGame();
let lensSide = 0;
let lensPos = { x: 320, y: 240 };
let lensVisible = false;
let timerId = null;

function buildChips() {
  const nav = $("level-chips");
  nav.innerHTML = "";
  SCENES.forEach((scene, index) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip" + (index === game.sceneIndex ? " active" : "");
    chip.textContent = scene.title;
    chip.addEventListener("click", () => {
      jumpToScene(game, index);
      renderScene();
    });
    nav.appendChild(chip);
  });
}

function markerAt(panel, diff) {
  const marker = document.createElement("div");
  marker.className = "marker";
  marker.style.left = `${(diff.x / 640) * 100}%`;
  marker.style.top = `${(diff.y / 480) * 100}%`;
  panel.appendChild(marker);
}

function renderScene() {
  const scene = currentScene(game);
  panels[0].innerHTML = sceneSvg(scene, false);
  panels[1].innerHTML = sceneSvg(scene, true);
  for (const diff of scene.diffs) {
    if (game.found.has(diff.id)) panels.forEach((panel) => markerAt(panel, diff));
  }
  $("scene-title-left").textContent = `${scene.title} — ${scene.subtitle}`;
  $("scene-title-right").textContent = `${scene.title} — ${scene.subtitle}`;
  $("banner").hidden = true;
  buildChips();
  renderHud();
  drawCrosshair();
}

function renderHud() {
  const scene = currentScene(game);
  $("remaining").textContent = String(remaining(game));
  $("found-count").textContent = `${game.found.size} of ${scene.diffs.length} found`;
  $("clock").textContent = formatClock(game.secondsLeft);
  const bar = $("timer-bar");
  bar.style.width = `${(game.secondsLeft / scene.seconds) * 100}%`;
  bar.classList.toggle("low", game.secondsLeft <= 30);
  $("score").textContent = String(game.score);
  $("streak").textContent = game.streak >= 2 ? `streak ×${game.streak} combo!` : `streak ×${game.streak}`;
  $("hints").textContent = String(game.hintsLeft);
  $("btn-hint").disabled = game.hintsLeft <= 0 || game.finished;
  $("btn-pause").textContent = game.paused ? "Resume" : "Pause";
  const progress = overallProgress(game);
  $("progress-label").textContent = `Garden progress ${progress.found} / ${progress.total}`;
  $("progress-bar").style.width = `${(progress.found / progress.total) * 100}%`;
  $("found-log").innerHTML = game.foundLog.length
    ? `<b>Found so far:</b> ${game.foundLog.join(" · ")}`
    : "Found so far: nothing yet — compare the two pictures and click what changed.";
}

function announce(text) {
  $("status").textContent = text;
}

function showBanner(title, text, buttonText, action) {
  $("banner-title").textContent = title;
  $("banner-text").textContent = text;
  const button = $("banner-button");
  button.textContent = buttonText;
  button.onclick = action;
  $("banner").hidden = false;
}

function handleGuess(side, x, y) {
  const result = guessAt(game, x, y);
  if (result.type === "found") {
    panels.forEach((panel) => markerAt(panel, result.diff));
    announce(`Found: ${result.diff.label}. ${remaining(game)} left.`);
    if (result.gameComplete) {
      game.finished = true;
      showBanner("Garden complete!",
        `All 50 differences found. Final score ${game.score}, best streak ×${game.bestStreak}.`,
        "Play again", () => { jumpToScene(game, 0); game.score = 0; game.totalFound = 0; renderScene(); });
    } else if (result.sceneComplete) {
      showBanner("Scene complete!",
        `${currentScene(game).title} cleared with ${formatClock(game.secondsLeft)} to spare. Score ${game.score}.`,
        "Next scene", () => { nextScene(game); renderScene(); });
    }
  } else if (result.type === "wrong") {
    const panel = panels[side];
    panel.classList.remove("shake");
    void panel.offsetWidth;
    panel.classList.add("shake");
    const cross = document.createElement("div");
    cross.className = "wrong-x";
    cross.textContent = "✕";
    cross.style.left = `${(x / 640) * 100}%`;
    cross.style.top = `${(y / 480) * 100}%`;
    panel.appendChild(cross);
    setTimeout(() => cross.remove(), 700);
    announce(`Not a difference. Minus ${result.penalty} seconds.`);
    if (game.secondsLeft <= 0) onTimeout();
  }
  renderHud();
}

function onTimeout() {
  game.finished = true;
  game.timedOut = true;
  showBanner("Time up!",
    `${remaining(game)} differences stayed hidden in ${currentScene(game).title}. Score ${game.score}.`,
    "Try this scene again", () => { restartScene(game); renderScene(); });
  renderHud();
}

function panelPoint(panel, event) {
  const rect = panel.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 640,
    y: ((event.clientY - rect.top) / rect.height) * 480,
    px: event.clientX - rect.left,
    py: event.clientY - rect.top,
    width: rect.width,
    height: rect.height,
  };
}

// Hover magnifier: a circular lens holding a 2.2x clone of that panel.
function showMagnifier(side, point) {
  hideMagnifier();
  const panel = panels[side];
  const zoom = 2.2;
  const lens = document.createElement("div");
  lens.className = "lens";
  lens.id = "magnifier";
  lens.style.left = `${point.px}px`;
  lens.style.top = `${point.py}px`;
  const inner = document.createElement("div");
  inner.className = "lens-inner";
  inner.innerHTML = sceneSvg(currentScene(game), side === 1);
  const svg = inner.querySelector("svg");
  svg.setAttribute("width", String(point.width * zoom));
  svg.setAttribute("height", String(point.height * zoom));
  inner.style.left = `${75 - point.px * zoom}px`;
  inner.style.top = `${75 - point.py * zoom}px`;
  lens.appendChild(inner);
  panel.appendChild(lens);
}

function hideMagnifier() {
  document.getElementById("magnifier")?.remove();
}

function drawCrosshair() {
  document.querySelectorAll(".crosshair").forEach((el) => el.remove());
  if (!lensVisible) return;
  const ring = document.createElement("div");
  ring.className = "crosshair";
  ring.style.left = `${(lensPos.x / 640) * 100}%`;
  ring.style.top = `${(lensPos.y / 480) * 100}%`;
  panels[lensSide].appendChild(ring);
}

function doHint() {
  const diff = useHint(game);
  if (!diff) return;
  panels.forEach((panel) => {
    const ring = document.createElement("div");
    ring.className = "hint-ring";
    ring.style.left = `${(diff.x / 640) * 100}%`;
    ring.style.top = `${(diff.y / 480) * 100}%`;
    panel.appendChild(ring);
    setTimeout(() => ring.remove(), 2200);
  });
  announce(`Hint: look near ${diff.label}.`);
  renderHud();
}

panels.forEach((panel, side) => {
  panel.addEventListener("click", (event) => {
    const point = panelPoint(panel, event);
    lensSide = side;
    lensPos = { x: point.x, y: point.y };
    handleGuess(side, point.x, point.y);
  });
  panel.addEventListener("mousemove", (event) => {
    if (!game.paused && !game.finished) showMagnifier(side, panelPoint(panel, event));
  });
  panel.addEventListener("mouseleave", hideMagnifier);
  panel.addEventListener("focus", () => { lensSide = side; });
});

$("btn-hint").addEventListener("click", doHint);
$("btn-pause").addEventListener("click", () => {
  game.paused = !game.paused;
  hideMagnifier();
  renderHud();
});
$("btn-restart").addEventListener("click", () => {
  restartScene(game);
  renderScene();
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 8 : 24;
  if (key === "h") return doHint();
  if (key === "p") { game.paused = !game.paused; return renderHud(); }
  if (key === "r") { restartScene(game); return renderScene(); }
  if (key === "tab") {
    lensVisible = true;
    lensSide = lensSide === 0 ? 1 : 0;
    drawCrosshair();
    return;
  }
  const moves = {
    arrowleft: [-step, 0], a: [-step, 0],
    arrowright: [step, 0], d: [step, 0],
    arrowup: [0, -step], w: [0, -step],
    arrowdown: [0, step], s: [0, step],
  };
  if (moves[key]) {
    event.preventDefault();
    lensVisible = true;
    lensPos.x = Math.min(632, Math.max(8, lensPos.x + moves[key][0]));
    lensPos.y = Math.min(472, Math.max(8, lensPos.y + moves[key][1]));
    drawCrosshair();
  } else if (key === "enter" || key === " ") {
    if (lensVisible) {
      event.preventDefault();
      handleGuess(lensSide, lensPos.x, lensPos.y);
    }
  }
});

// Screenshot presets (?shot=cover|orchid|pond|kite): real gameplay states
// with some differences found and several still hiding, clock frozen.
function applyShot(name) {
  const presets = {
    cover: { scene: 0, foundIdx: [0, 3, 4, 5], score: 550, streak: 4, clock: 132, hints: 3 },
    orchid: { scene: 1, foundIdx: [0, 3, 6], score: 925, streak: 3, clock: 118, hints: 2 },
    pond: { scene: 2, foundIdx: [0, 2, 4, 6, 8], score: 1600, streak: 5, clock: 96, hints: 1, hintIdx: 3 },
    kite: { scene: 4, foundIdx: [0, 1, 2, 5, 6, 8], score: 2900, streak: 6, clock: 74, hints: 2 },
  };
  const preset = presets[name];
  if (!preset) return false;
  jumpToScene(game, preset.scene);
  const scene = currentScene(game);
  for (const i of preset.foundIdx) {
    game.found.add(scene.diffs[i].id);
    game.foundLog.push(scene.diffs[i].label);
  }
  game.totalFound += preset.foundIdx.length;
  game.score = preset.score;
  game.streak = preset.streak;
  game.bestStreak = preset.streak;
  game.secondsLeft = preset.clock;
  game.hintsLeft = preset.hints;
  renderScene();
  if (preset.hintIdx !== undefined) {
    const diff = scene.diffs[preset.hintIdx];
    panels.forEach((panel) => {
      const ring = document.createElement("div");
      ring.className = "hint-ring";
      ring.style.left = `${(diff.x / 640) * 100}%`;
      ring.style.top = `${(diff.y / 480) * 100}%`;
      panel.appendChild(ring);
    });
  }
  return true;
}

const shot = new URLSearchParams(location.search).get("shot");
if (!applyShot(shot)) {
  renderScene();
  timerId = setInterval(() => {
    const before = game.secondsLeft;
    tick(game, 1);
    if (game.secondsLeft !== before) renderHud();
    if (game.timedOut) {
      clearInterval(timerId);
      onTimeout();
    }
  }, 1000);
}
