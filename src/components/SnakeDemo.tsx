import { useEffect, useRef } from 'react';
import { COLS, ROWS, newGame, step, type SnakeGame } from '../lib/snake';

const CELL = 20;
const MOVE_MS = 80;
const FULL_BOARD_PAUSE = 40; // moves to hold a finished board before restarting

function draw(ctx: CanvasRenderingContext2D, { snake, food }: SnakeGame) {
  const square = (cell: number, inset: number) =>
    ctx.fillRect(
      (cell % COLS) * CELL + inset,
      Math.floor(cell / COLS) * CELL + inset,
      CELL - inset * 2,
      CELL - inset * 2
    );

  ctx.clearRect(0, 0, COLS * CELL, ROWS * CELL);

  ctx.fillStyle = 'rgba(153, 144, 190, 0.22)';
  for (let cell = 0; cell < COLS * ROWS; cell++) square(cell, 9);

  // Cyan head to magenta tail.
  snake.forEach((cell, i) => {
    ctx.fillStyle = `hsl(${187 + (i / snake.length) * 143} 100% ${i === 0 ? 75 : 55}%)`;
    square(cell, i === 0 ? 1 : 2);
  });

  if (food >= 0) {
    ctx.fillStyle = '#FFA92E';
    square(food, 5);
  }
}

/** The AISnakeGame autopilot, actually playing. Runs only while on screen. */
const SnakeDemo = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let game = newGame();
    // Join mid-game: a three-cell snake is not much to look at.
    for (let i = 0; i < 400; i++) step(game);
    draw(ctx, game);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let timer = 0;
    let held = 0;
    const tick = () => {
      if (game.food >= 0) step(game);
      else if (++held > FULL_BOARD_PAUSE) {
        held = 0;
        game = newGame();
      }
      draw(ctx, game);
    };

    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry.isIntersecting) timer = window.setInterval(tick, MOVE_MS);
    });
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={COLS * CELL}
      height={ROWS * CELL}
      className="h-full w-full object-contain p-3"
      aria-hidden="true"
    />
  );
};

export default SnakeDemo;
