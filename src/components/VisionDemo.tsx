import { useCallback, useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n';
import { segment, toLab, type LabImage, type Mask } from '../lib/segment';

const SIZE = 320; // the photo is square, and segmented at this resolution
const FLOOD_MS = 700;
const FIRST_PROMPT = { x: 187, y: 120 }; // the bottle on the billboard
const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-8, 0],
  ArrowRight: [8, 0],
  ArrowUp: [0, -8],
  ArrowDown: [0, 8],
};

function readPixels(img: HTMLImageElement) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIZE;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, SIZE, SIZE);
  return toLab(ctx.getImageData(0, 0, SIZE, SIZE).data, SIZE, SIZE);
}

/** Magenta fill, cyan outline, everything else dimmed. */
function paint(canvas: HTMLCanvasElement, { levels }: Mask, threshold: number) {
  const ctx = canvas.getContext('2d')!;
  const overlay = ctx.createImageData(SIZE, SIZE);
  const inside = (x: number, y: number) =>
    x < 0 || y < 0 || x >= SIZE || y >= SIZE || levels[y * SIZE + x] <= threshold;

  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const outline =
        inside(x, y) &&
        !(inside(x - 1, y) && inside(x + 1, y) && inside(x, y - 1) && inside(x, y + 1));
      const colour = outline
        ? [0, 229, 255, 255]
        : inside(x, y)
          ? [255, 46, 151, 95]
          : [5, 3, 16, 120];
      overlay.data.set(colour, (y * SIZE + x) * 4);
    }
  }
  ctx.putImageData(overlay, 0, 0);
}

interface Result {
  x: number;
  y: number;
  ms: number;
  area: number;
  stability: number;
}

const VisionDemo = () => {
  const { t } = useLang();
  const figureRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pixels = useRef<LabImage | null>(null);
  const flood = useRef(0); // animation frame id, 0 when idle
  const [result, setResult] = useState<Result | null>(null);

  const prompt = useCallback((x: number, y: number, animate: boolean) => {
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!img?.naturalWidth || !canvas) return;
    pixels.current ??= readPixels(img);

    const start = performance.now();
    const mask = segment(pixels.current, x, y);
    setResult({ x, y, ms: performance.now() - start, area: mask.area, stability: mask.stability });

    cancelAnimationFrame(flood.current);
    flood.current = 0;
    if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      paint(canvas, mask, mask.threshold);
      return;
    }

    // Not a transition: this raises the threshold, replaying the actual flood.
    const began = performance.now();
    const frame = (now: number) => {
      const progress = Math.min(1, Math.max(0, now - began) / FLOOD_MS);
      paint(canvas, mask, Math.round(mask.threshold * progress));
      flood.current = progress < 1 ? requestAnimationFrame(frame) : 0;
    };
    flood.current = requestAnimationFrame(frame);
  }, []);

  // Show one result unprompted, the first time the photo is properly in view.
  useEffect(() => {
    const figure = figureRef.current;
    const img = imgRef.current;
    if (!figure || !img) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        img
          .decode()
          .then(() => {
            if (!pixels.current) prompt(FIRST_PROMPT.x, FIRST_PROMPT.y, true);
          })
          .catch(() => {
            /* photo failed to load: the alt text is all there is to show */
          });
      },
      { threshold: 0.5 }
    );
    observer.observe(figure);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(flood.current);
    };
  }, [prompt]);

  const promptAt = (e: React.MouseEvent<HTMLElement>, animate: boolean) => {
    const box = e.currentTarget.getBoundingClientRect();
    const toPixel = (v: number) => Math.min(SIZE - 1, Math.max(0, Math.floor(v * SIZE)));
    prompt(
      toPixel((e.clientX - box.left) / box.width),
      toPixel((e.clientY - box.top) / box.height),
      animate
    );
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const move = ARROWS[e.key];
    if (!move) return;
    e.preventDefault();
    const { x, y } = result ?? FIRST_PROMPT;
    const clamp = (v: number) => Math.min(SIZE - 1, Math.max(0, v));
    prompt(clamp(x + move[0]), clamp(y + move[1]), false);
  };

  return (
    <figure ref={figureRef} className="panel bracket relative">
      <div className="panel-bar">
        <span role="status" className="normal-case tracking-normal text-neon-cyan">
          {result &&
            (result.area < 0.0005
              ? t.ai.demo.none
              : `${t.ai.demo.mask} ${(result.area * 100).toFixed(1)}%, ${t.ai.demo.stability} ${result.stability.toFixed(2)}`)}
        </span>
        <span className="normal-case tracking-normal">{result?.ms.toFixed(0) ?? 0} ms</span>
      </div>

      <div
        role="application"
        tabIndex={0}
        aria-label={t.ai.demo.aria}
        onClick={(e) => promptAt(e, true)}
        onPointerMove={(e) => {
          // Touch prompts on tap only, so scrolling past does not set it off.
          if (e.pointerType === 'mouse' && flood.current === 0) promptAt(e, false);
        }}
        onKeyDown={onKeyDown}
        className="relative aspect-square cursor-crosshair select-none overflow-hidden"
      >
        <img
          ref={imgRef}
          src="/scene.jpg"
          alt={t.ai.demo.alt}
          width={960}
          height={960}
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover"
        />
        <canvas
          ref={canvasRef}
          width={SIZE}
          height={SIZE}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        />
        {result && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-void-950 bg-white"
            style={{
              left: `${((result.x + 0.5) / SIZE) * 100}%`,
              top: `${((result.y + 0.5) / SIZE) * 100}%`,
            }}
          />
        )}
      </div>

      <figcaption className="space-y-2 border-t border-white/10 px-5 py-4 text-sm leading-relaxed">
        <p className="font-semibold text-haze-100">{t.ai.demo.hint}</p>
        <p className="text-haze-300">{t.ai.demo.note}</p>
      </figcaption>
    </figure>
  );
};

export default VisionDemo;
