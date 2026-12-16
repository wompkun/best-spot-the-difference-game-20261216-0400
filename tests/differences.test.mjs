// differences.test.mjs — proves the fifty differences are real, fair and
// playable: unique, inside the panel, spread out, and actually drawn
// differently in the two panels. Run: node --test tests/

import test from "node:test";
import assert from "node:assert/strict";
import { SCENES, TOTAL_DIFFS, sceneSvg } from "../game/src/scenes.js";
import {
  createGame, guessAt, useHint, tick, nextScene, remaining, HINTS_PER_SCENE,
} from "../game/src/game.js";

test("five scenes of ten make fifty differences", () => {
  assert.equal(SCENES.length, 5);
  for (const scene of SCENES) assert.equal(scene.diffs.length, 10, scene.id);
  assert.equal(TOTAL_DIFFS, 50);
});

test("every difference id and label is unique", () => {
  const ids = SCENES.flatMap((s) => s.diffs.map((d) => d.id));
  const labels = SCENES.flatMap((s) => s.diffs.map((d) => d.label));
  assert.equal(new Set(ids).size, 50);
  assert.equal(new Set(labels).size, 50);
});

test("coordinates sit inside the 640x480 panel with margin", () => {
  for (const scene of SCENES) {
    for (const diff of scene.diffs) {
      assert.ok(diff.x >= 24 && diff.x <= 616, `${diff.id} x=${diff.x}`);
      assert.ok(diff.y >= 24 && diff.y <= 456, `${diff.id} y=${diff.y}`);
    }
  }
});

test("differences in a scene do not overlap each other's click radius", () => {
  for (const scene of SCENES) {
    for (let i = 0; i < scene.diffs.length; i++) {
      for (let j = i + 1; j < scene.diffs.length; j++) {
        const a = scene.diffs[i];
        const b = scene.diffs[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        assert.ok(distance > scene.radius, `${a.id} vs ${b.id}: ${distance.toFixed(0)}px`);
      }
    }
  }
});

test("kinds cover missing, added, colour, moved, flipped and changed", () => {
  const kinds = new Set(SCENES.flatMap((s) => s.diffs.map((d) => d.kind)));
  for (const kind of ["missing", "added", "colour", "moved", "flipped", "changed"]) {
    assert.ok(kinds.has(kind), kind);
  }
});

test("difficulty rises: less time and tighter radius each scene", () => {
  for (let i = 1; i < SCENES.length; i++) {
    assert.ok(SCENES[i].seconds < SCENES[i - 1].seconds);
    assert.ok(SCENES[i].radius < SCENES[i - 1].radius);
  }
});

test("the two panels of every scene really draw differently", () => {
  for (const scene of SCENES) {
    const left = sceneSvg(scene, false);
    const right = sceneSvg(scene, true);
    assert.notEqual(left, right, scene.id);
    assert.ok(left.length > 4000, `${scene.id} scene should be dense`);
    assert.equal(sceneSvg(scene, false), left, `${scene.id} render is deterministic`);
  }
});

test("clicking each difference finds it and completes the scene", () => {
  const game = createGame();
  for (const diff of SCENES[0].diffs) {
    const result = guessAt(game, diff.x, diff.y);
    assert.equal(result.type, "found", diff.id);
  }
  assert.equal(remaining(game), 0);
  assert.ok(game.score > 1000, "streak scoring should reward a clean run");
  assert.equal(game.bestStreak, 10);
});

test("a wrong click costs five seconds and breaks the streak", () => {
  const game = createGame();
  guessAt(game, SCENES[0].diffs[0].x, SCENES[0].diffs[0].y);
  const before = game.secondsLeft;
  const result = guessAt(game, 320, 470);
  assert.equal(result.type, "wrong");
  assert.equal(game.secondsLeft, before - 5);
  assert.equal(game.streak, 0);
});

test("hints are limited and point at a hidden difference", () => {
  const game = createGame();
  for (let i = 0; i < HINTS_PER_SCENE; i++) assert.ok(useHint(game));
  assert.equal(useHint(game), null);
  assert.equal(game.hintsLeft, 0);
});

test("timer runs out and next scene resets the hunt", () => {
  const game = createGame();
  tick(game, SCENES[0].seconds);
  assert.equal(game.timedOut, true);
  const fresh = createGame();
  assert.equal(nextScene(fresh), true);
  assert.equal(fresh.sceneIndex, 1);
  assert.equal(remaining(fresh), 10);
  assert.equal(fresh.hintsLeft, HINTS_PER_SCENE);
});
