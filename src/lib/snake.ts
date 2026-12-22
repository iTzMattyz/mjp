/**
 * The autopilot from the AISnakeGame repo, on a wider board. It follows a
 * Hamiltonian cycle (always safe) and takes shortcuts while there is slack.
 */

export const COLS = 20;
export const ROWS = 12; // must be even for the cycle to close
const CELLS = COLS * ROWS;

const order = new Int32Array(CELLS); // cell -> position in cycle
const cellOf = new Int32Array(CELLS); // position in cycle -> cell

let position = 0;
const push = (x: number, y: number) => {
  const cell = y * COLS + x;
  order[cell] = position;
  cellOf[position++] = cell;
};
for (let y = 0; y < ROWS; y++) {
  if (y % 2 === 0) for (let x = 1; x < COLS; x++) push(x, y);
  else for (let x = COLS - 1; x >= 1; x--) push(x, y);
}
for (let y = ROWS - 1; y >= 0; y--) push(0, y); // column 0 is the way back

export interface SnakeGame {
  /** Cell indexes, head first. */
  snake: number[];
  occupied: Uint8Array;
  /** -1 once the board is full. */
  food: number;
}

const ahead = (from: number, to: number) => (to - from + CELLS) % CELLS;

function placeFood(occupied: Uint8Array) {
  const free: number[] = [];
  occupied.forEach((taken, cell) => {
    if (!taken) free.push(cell);
  });
  return free.length > 0 ? free[Math.floor(Math.random() * free.length)] : -1;
}

export function newGame(): SnakeGame {
  const snake = [cellOf[2], cellOf[1], cellOf[0]];
  const occupied = new Uint8Array(CELLS);
  snake.forEach((cell) => (occupied[cell] = 1));
  return { snake, occupied, food: placeFood(occupied) };
}

function nextCell({ snake, occupied, food }: SnakeGame) {
  const head = snake[0];
  const at = order[head];
  const toFood = ahead(at, order[food]);
  const toTail = ahead(at, order[snake[snake.length - 1]]);
  // Shortcuts only while the board is under half full; then walk the full loop.
  const maxCut = snake.length > CELLS * 0.5 ? 0 : toTail - 3;

  const x = head % COLS;
  const neighbours: number[] = [];
  if (x > 0) neighbours.push(head - 1);
  if (x < COLS - 1) neighbours.push(head + 1);
  if (head >= COLS) neighbours.push(head - COLS);
  if (head < CELLS - COLS) neighbours.push(head + COLS);

  let best = cellOf[(at + 1) % CELLS];
  let bestCut = 1;
  for (const cell of neighbours) {
    const cut = ahead(at, order[cell]);
    if (cut > bestCut && cut <= maxCut && cut <= toFood && !occupied[cell]) {
      bestCut = cut;
      best = cell;
    }
  }
  return best;
}

/** Advances one move, in place. Does nothing once the board is full. */
export function step(game: SnakeGame) {
  if (game.food < 0) return;
  const next = nextCell(game);
  game.snake.unshift(next);

  if (next === game.food) {
    game.occupied[next] = 1;
    game.food = placeFood(game.occupied);
  } else {
    // Free the tail first: on a nearly full board the head moves into it.
    game.occupied[game.snake.pop()!] = 0;
    game.occupied[next] = 1;
  }
}
