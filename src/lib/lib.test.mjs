// npm test (Node runs the .ts files directly, so there is no test dependency)
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fromShape, segment, toLab } from './segment.ts';
import { COLS, ROWS, newGame, step } from './snake.ts';

test('segment returns exactly the shape under the point', () => {
  const size = 60;
  const inSquare = (x, y) => x >= 10 && x < 30 && y >= 15 && y < 35;
  const rgba = new Uint8ClampedArray(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    rgba.set(inSquare(i % size, Math.floor(i / size)) ? [220, 30, 30, 255] : [40, 90, 160, 255], i * 4);
  }

  const mask = segment(toLab(rgba, size, size), 12, 17);
  mask.levels.forEach((level, i) => {
    assert.equal(level <= mask.threshold, inSquare(i % size, Math.floor(i / size)), `pixel ${i}`);
  });
  assert.equal(mask.area, 400 / 3600);
  assert.equal(mask.stability, 1);
});

test('a known shape is kept exactly, and reached from the point outward', () => {
  const shape = Uint8Array.from([0, 1, 1, 1, 0, 1, 1, 0, 0, 0]);
  const mask = fromShape(shape, 5, 1, 0);
  mask.levels.forEach((level, i) => assert.equal(level <= mask.threshold, shape[i] === 1, `pixel ${i}`));
  assert.equal(mask.levels[1], 0);
  assert.ok(mask.levels[2] < mask.levels[3]);
  assert.equal(mask.area, 0.5);
});

test('segment survives a prompt on every corner', () => {
  const image = toLab(new Uint8ClampedArray(20 * 10 * 4), 20, 10);
  for (const [x, y] of [[0, 0], [19, 0], [0, 9], [19, 9]]) {
    assert.ok(Number.isFinite(segment(image, x, y).stability));
  }
});

test('the snake never hits itself and always fills the board', () => {
  const cells = COLS * ROWS;
  for (let trial = 0; trial < 50; trial++) {
    const game = newGame();
    let moves = 0;
    while (game.food >= 0) {
      const head = game.snake[0];
      step(game);
      const dx = Math.abs((game.snake[0] % COLS) - (head % COLS));
      const dy = Math.abs(Math.floor(game.snake[0] / COLS) - Math.floor(head / COLS));
      assert.equal(dx + dy, 1, 'moves one cell at a time');
      assert.equal(new Set(game.snake).size, game.snake.length, 'no self-collision');
      assert.ok(++moves < cells * cells, 'finishes');
    }
    assert.equal(game.snake.length, cells);
  }
});
