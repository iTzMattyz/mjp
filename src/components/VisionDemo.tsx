import { useCallback, useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n';
import {
  MAX_THRESHOLD,
  MIN_THRESHOLD,
  fromShape,
  segment,
  stabilityAt,
  toLab,
  type LabImage,
  type Mask,
} from '../lib/segment';

const SIZE = 320; // the photo is square, and segmented at this resolution
const FLOOD_MS = 700;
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
  return ctx.getImageData(0, 0, SIZE, SIZE).data;
}

/** Magenta fill (none over a person), cyan outline, everything else dimmed. */
function paint(canvas: HTMLCanvasElement, { levels }: Mask, threshold: number, fill = 95) {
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
          ? [255, 46, 151, fill]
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
  threshold: number;
  /** The point is on the shape prepared in advance, not on a computed mask. */
  known: boolean;
}

interface VisionDemoProps {
  src: string;
  size: number;
  alt: string;
  hint: string;
  /** Where the demo points by itself, before anyone touches it. */
  first: { x: number; y: number };
  /** Black and white picture of one shape to use as is: colour alone cannot
      find a whole person. */
  shape?: string;
  /** Adds the slider that loosens or tightens the mask. */
  adjustable?: boolean;
  /** Above the fold: load the photo at once. */
  eager?: boolean;
}

const VisionDemo = ({ src, size, alt, hint, first, shape, adjustable, eager }: VisionDemoProps) => {
  const { t } = useLang();
  const figureRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pixels = useRef<LabImage | null>(null);
  const known = useRef<Uint8Array | null>(null);
  const current = useRef<Mask | null>(null);
  const flood = useRef(0); // animation frame id, 0 when idle
  const [result, setResult] = useState<Result | null>(null);

  const prompt = useCallback((x: number, y: number, animate: boolean) => {
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!img?.naturalWidth || !canvas) return;
    pixels.current ??= toLab(readPixels(img), SIZE, SIZE);

    const start = performance.now();
    const onShape = known.current?.[y * SIZE + x] === 1;
    const mask = onShape ? fromShape(known.current!, SIZE, x, y) : segment(pixels.current, x, y);
    const { area, stability, threshold } = mask;
    current.current = mask;
    setResult({ x, y, ms: performance.now() - start, area, stability, threshold, known: onShape });
    const fill = onShape ? 0 : undefined;

    cancelAnimationFrame(flood.current);
    flood.current = 0;
    if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      paint(canvas, mask, threshold, fill);
      return;
    }

    // Not a transition: this raises the threshold, replaying the actual flood.
    const began = performance.now();
    const frame = (now: number) => {
      const progress = Math.min(1, Math.max(0, now - began) / FLOOD_MS);
      paint(canvas, mask, Math.round(threshold * progress), fill);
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
        const outline = new Image();
        const loadShape = async () => {
          if (!shape) return;
          outline.src = shape;
          await outline.decode();
          const rgba = readPixels(outline);
          known.current = Uint8Array.from({ length: SIZE * SIZE }, (_, i) => (rgba[i * 4] > 127 ? 1 : 0));
        };
        Promise.all([img.decode(), loadShape()])
          .then(() => {
            if (!pixels.current) prompt(first.x, first.y, true);
          })
          .catch(() => {
            /* a picture failed to load: pointing still works on whatever is there */
          });
      },
      { threshold: 0.5 }
    );
    observer.observe(figure);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(flood.current);
    };
  }, [prompt, shape, first]);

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
    const { x, y } = result ?? first;
    const clamp = (v: number) => Math.min(SIZE - 1, Math.max(0, v));
    prompt(clamp(x + move[0]), clamp(y + move[1]), false);
  };

  const setThreshold = (threshold: number) => {
    const mask = current.current;
    if (!mask || !result) return;
    cancelAnimationFrame(flood.current);
    flood.current = 0;
    paint(canvasRef.current!, mask, threshold);
    setResult({
      ...result,
      threshold,
      area: mask.areas[threshold] / mask.levels.length,
      stability: stabilityAt(mask.areas, threshold),
    });
  };

  return (
    <figure ref={figureRef} className="panel bracket relative">
      <div className="panel-bar">
        <span role="status" className="normal-case tracking-normal text-neon-cyan">
          {result &&
            (result.known
              ? t.ai.demo.me
              : result.area < 0.0005
                ? t.ai.demo.none
                : `${t.ai.demo.mask} ${(result.area * 100).toFixed(1)}%, ${t.ai.demo.stability} ${result.stability.toFixed(2)}`)}
        </span>
        {!result?.known && (
          <span className="shrink-0 normal-case tracking-normal">{result?.ms.toFixed(0) ?? 0} ms</span>
        )}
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
        onPointerLeave={(e) => {
          // The portrait goes back to the person; the other photo keeps its mask.
          if (shape && e.pointerType === 'mouse') prompt(first.x, first.y, false);
        }}
        onKeyDown={onKeyDown}
        className="relative aspect-square cursor-crosshair select-none overflow-hidden"
      >
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={size}
          height={size}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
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
        {result && !result.known && (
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
        <p className="text-haze-100">{hint}</p>
        {adjustable && (
          <label className="flex items-center gap-4 text-haze-200">
            {t.ai.demo.tolerance}
            <input
              type="range"
              min={MIN_THRESHOLD}
              max={MAX_THRESHOLD}
              value={result?.threshold ?? MIN_THRESHOLD}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="h-8 min-w-0 flex-1 accent-neon-cyan"
            />
          </label>
        )}
      </figcaption>
    </figure>
  );
};

export default VisionDemo;
