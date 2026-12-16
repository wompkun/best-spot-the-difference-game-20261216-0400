// game.js — pure rules for Kebun Raya Pagi: no DOM, so Node tests can
// exercise scoring, penalties, hints and scene flow exactly as played.

import { SCENES, TOTAL_DIFFS } from "./scenes.js";

export const HINTS_PER_SCENE = 3;
export const WRONG_CLICK_PENALTY_SECONDS = 5;
export const BASE_POINTS = 100;
export const STREAK_STEP_POINTS = 25;
export const HINT_COST_POINTS = 40;

export function createGame() {
  return {
    sceneIndex: 0,
    found: new Set(),
    foundLog: [],
    score: 0,
    streak: 0,
    bestStreak: 0,
    hintsLeft: HINTS_PER_SCENE,
    secondsLeft: SCENES[0].seconds,
    paused: false,
    finished: false,
    timedOut: false,
    wrongClicks: 0,
    totalFound: 0,
  };
}

export function currentScene(game) {
  return SCENES[game.sceneIndex];
}

export function remaining(game) {
  return currentScene(game).diffs.length - game.found.size;
}

export function overallProgress(game) {
  return { found: game.totalFound, total: TOTAL_DIFFS };
}

// A guess in panel coordinates (640x480). Returns what happened so the UI
// can celebrate, shake, or advance without re-deriving the rules.
export function guessAt(game, x, y) {
  if (game.paused || game.finished) return { type: "ignored" };
  const scene = currentScene(game);
  let nearest = null;
  let nearestDistance = Infinity;
  for (const diff of scene.diffs) {
    if (game.found.has(diff.id)) continue;
    const distance = Math.hypot(diff.x - x, diff.y - y);
    if (distance < nearestDistance) {
      nearest = diff;
      nearestDistance = distance;
    }
  }
  if (nearest && nearestDistance <= scene.radius) {
    game.found.add(nearest.id);
    game.totalFound += 1;
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    const points = BASE_POINTS + (game.streak - 1) * STREAK_STEP_POINTS;
    game.score += points;
    game.foundLog.push(nearest.label);
    return {
      type: "found",
      diff: nearest,
      points,
      sceneComplete: remaining(game) === 0,
      gameComplete: remaining(game) === 0 && game.sceneIndex === SCENES.length - 1,
    };
  }
  game.streak = 0;
  game.wrongClicks += 1;
  game.secondsLeft = Math.max(0, game.secondsLeft - WRONG_CLICK_PENALTY_SECONDS);
  return { type: "wrong", penalty: WRONG_CLICK_PENALTY_SECONDS };
}

// Spend a hint: reveal the first still-hidden difference (scene order is
// shuffled by design, so hints do not simply walk left to right).
export function useHint(game) {
  if (game.paused || game.finished || game.hintsLeft <= 0) return null;
  const diff = currentScene(game).diffs.find((d) => !game.found.has(d.id));
  if (!diff) return null;
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - HINT_COST_POINTS);
  game.streak = 0;
  return diff;
}

export function tick(game, seconds = 1) {
  if (game.paused || game.finished) return game.secondsLeft;
  game.secondsLeft = Math.max(0, game.secondsLeft - seconds);
  if (game.secondsLeft === 0) {
    game.finished = true;
    game.timedOut = true;
  }
  return game.secondsLeft;
}

export function nextScene(game) {
  if (game.sceneIndex >= SCENES.length - 1) {
    game.finished = true;
    return false;
  }
  game.sceneIndex += 1;
  game.found = new Set();
  game.foundLog = [];
  game.hintsLeft = HINTS_PER_SCENE;
  game.secondsLeft = currentScene(game).seconds;
  game.streak = 0;
  game.paused = false;
  return true;
}

export function restartScene(game) {
  game.totalFound -= game.found.size;
  game.found = new Set();
  game.foundLog = [];
  game.hintsLeft = HINTS_PER_SCENE;
  game.secondsLeft = currentScene(game).seconds;
  game.streak = 0;
  game.paused = false;
  game.finished = false;
  game.timedOut = false;
}

export function jumpToScene(game, index) {
  if (index < 0 || index >= SCENES.length) return false;
  game.sceneIndex = index;
  game.found = new Set();
  game.foundLog = [];
  game.hintsLeft = HINTS_PER_SCENE;
  game.secondsLeft = currentScene(game).seconds;
  game.streak = 0;
  game.paused = false;
  game.finished = false;
  game.timedOut = false;
  game.totalFound = SCENES.slice(0, index).reduce((sum, s) => sum + s.diffs.length, 0);
  return true;
}

export function formatClock(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}
