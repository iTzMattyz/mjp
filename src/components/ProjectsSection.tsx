import { ArrowUpRight, Github, Play } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { revealDelay } from '../hooks/useScrollReveal';
import { useLang } from '../i18n';

/* ── Cabinet glyphs ────────────────────────────────────────────────────────
   One drawing per repo, each showing what the project actually does. Six
   generic lucide icons would have been faster and would have looked like
   every other portfolio; these are the point of the section.               */

const glyphProps = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

/** A boat crossing the sea toward an island — the portfolio you sail. */
const GlyphBoat = (props: { className?: string }) => (
  <svg {...glyphProps} {...props}>
    <path d="M24 6 v18" />
    <path d="M24 8 l10 6 l-10 5 Z" fill="currentColor" fillOpacity="0.18" />
    <path d="M14 24 h20 l-4 8 h-12 Z" fill="currentColor" fillOpacity="0.14" />
    <path d="M4 36 q5 -3 9 0 t9 0 t9 0 t9 0" opacity="0.7" />
    <path d="M4 42 q5 -3 9 0 t9 0 t9 0 t9 0" opacity="0.35" />
    <path d="M36 20 l4 -6 l4 6 Z" opacity="0.5" />
  </svg>
);

/** Grad-CAM activation grid, hot in the middle. */
const GlyphXai = (props: { className?: string }) => (
  <svg {...glyphProps} {...props}>
    <rect x="6.5" y="6.5" width="35" height="35" opacity="0.5" />
    {[0.12, 0.28, 0.12, 0.3, 0.85, 0.45, 0.16, 0.5, 0.2].map((o, i) => (
      <rect
        key={i}
        x={9 + (i % 3) * 11}
        y={9 + Math.floor(i / 3) * 11}
        width="9"
        height="9"
        fill="currentColor"
        fillOpacity={o}
        stroke="none"
      />
    ))}
    <path d="M24 2 v4 M24 42 v4 M2 24 h4 M42 24 h4" opacity="0.6" />
  </svg>
);

/** Two lobby bubbles sharing a mood waveform. */
const GlyphFeelings = (props: { className?: string }) => (
  <svg {...glyphProps} {...props}>
    <path d="M6 9 h24 v16 h-14 l-6 6 v-6 h-4 Z" />
    <path d="M18 21 h24 v16 h-4 v6 l-6 -6 h-14 Z" fill="currentColor" fillOpacity="0.14" />
    <path d="M22 29 l3 -4 l3 8 l3 -6 l3 2 h4" />
  </svg>
);

/** Snake on its grid, one apple ahead of the head. */
const GlyphSnake = (props: { className?: string }) => (
  <svg {...glyphProps} {...props}>
    <rect x="4.5" y="4.5" width="39" height="39" opacity="0.4" />
    <path d="M12 34 v-10 h10 v-8 h10" strokeWidth="4" opacity="0.35" />
    <path d="M12 34 v-10 h10 v-8 h10" strokeWidth="1.5" />
    <rect x="30" y="13" width="6" height="6" fill="currentColor" stroke="none" />
    <circle cx="36" cy="30" r="3" fill="currentColor" fillOpacity="0.5" />
    <path d="M36 27 v-2" opacity="0.6" />
  </svg>
);

/** Escape-room door with the offset layers the name refers to. */
const GlyphParallax = (props: { className?: string }) => (
  <svg {...glyphProps} {...props}>
    <path d="M14 8 h20 v36 h-20 Z" opacity="0.3" />
    <path d="M10 6 h20 v38 h-20 Z" fill="currentColor" fillOpacity="0.12" />
    <circle cx="25" cy="26" r="2" />
    <path d="M25 28 v4" />
    <path d="M38 14 v24" opacity="0.35" />
    <path d="M43 18 v16" opacity="0.2" />
  </svg>
);

interface Cabinet {
  key: 'boat' | 'snake' | 'xai' | 'feelings' | 'parallax';
  repo: string;
  /** Deployed build. Cards without one fall back to the repo — the remaining
      three need a Python backend or a native runtime, so there is nothing to link. */
  live?: string;
  lang: string;
  stack: string;
  Glyph: (props: { className?: string }) => JSX.Element;
  featured?: boolean;
}

const CABINETS: Cabinet[] = [
  {
    key: 'boat',
    repo: 'interactive-portfolio',
    live: 'https://interactive-portfolio-self-eight.vercel.app/',
    lang: 'JavaScript',
    stack: 'Three.js · Vite · WebGL',
    Glyph: GlyphBoat,
    featured: true,
  },
  {
    key: 'snake',
    repo: 'AISnakeGame',
    live: 'https://ai-snake-game-ivory.vercel.app/',
    lang: 'JavaScript',
    stack: 'Canvas · Autopilot',
    Glyph: GlyphSnake,
  },
  { key: 'xai', repo: 'ExplainMyModel', lang: 'JavaScript', stack: 'Grad-CAM · CNN', Glyph: GlyphXai },
  {
    key: 'feelings',
    repo: 'FeelingsApp',
    lang: 'JavaScript',
    stack: 'React · Firebase',
    Glyph: GlyphFeelings,
  },
  { key: 'parallax', repo: 'Paralllax', lang: 'GDScript', stack: 'Godot Engine', Glyph: GlyphParallax },
];

const SpecRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex gap-3 border-b border-white/[0.07] py-1.5 last:border-b-0">
    <dt className="w-14 shrink-0 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-haze-400">
      {label}
    </dt>
    <dd className="min-w-0 truncate font-mono text-[0.68rem] tracking-[0.04em] text-haze-200">
      {value}
    </dd>
  </div>
);

const ProjectsSection = () => {
  const { t } = useLang();

  return (
    <section id="projects" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          description={t.projects.description}
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CABINETS.map(({ key, repo, live, lang, stack, Glyph, featured }, index) => {
            const project = t.projects.items[key];

            return (
              <a
                key={key}
                href={live ?? `https://github.com/iTzMattyz/${repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`panel panel-hover bracket sweep-host group relative flex flex-col overflow-hidden ${
                  featured ? 'sm:col-span-2' : ''
                }`}
                data-reveal
                style={revealDelay(index)}
              >
                {/* Scanline that runs down the cabinet while it is hovered. */}
                <span
                  className="sweep-line pointer-events-none absolute inset-x-0 top-0 h-20
                             bg-gradient-to-b from-transparent via-neon-cyan/10 to-transparent"
                  aria-hidden="true"
                />

                <div className="panel-bar">
                  <span className="text-neon-magenta">
                    {String(index + 1).padStart(2, '0')} / {String(CABINETS.length).padStart(2, '0')}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="led" aria-hidden="true" />
                    <span className="text-neon-phosphor">PUBLIC</span>
                  </span>
                </div>

                <div
                  className={`relative flex flex-1 flex-col p-6 ${
                    featured ? 'sm:flex-row sm:items-start sm:gap-8 sm:p-8' : ''
                  }`}
                >
                  <Glyph
                    className={`shrink-0 text-neon-cyan transition-colors duration-300 group-hover:text-neon-magenta ${
                      featured ? 'h-20 w-20' : 'h-14 w-14'
                    }`}
                  />

                  <div className="mt-5 flex flex-1 flex-col sm:mt-0">
                    <h3
                      className={`font-display font-semibold uppercase leading-tight tracking-wide text-haze-100
                                  transition-colors duration-300 group-hover:text-neon-cyan ${
                                    featured ? 'text-2xl' : 'text-lg'
                                  }`}
                    >
                      {project.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-haze-300">
                      {project.description}
                    </p>

                    <dl className="mt-5 border-t border-white/10 pt-3">
                      <SpecRow label="LANG" value={lang} />
                      <SpecRow label="STACK" value={stack} />
                      <SpecRow label="TYPE" value={project.type} />
                      <SpecRow label="SRC" value={repo} />
                    </dl>

                    <span
                      className="mt-5 inline-flex items-center gap-2 font-mono text-[0.7rem] font-bold
                                 uppercase tracking-[0.2em] text-haze-400 transition-colors duration-300
                                 group-hover:text-neon-magenta"
                    >
                      <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                      {t.projects.run}
                      <ArrowUpRight
                        size={14}
                        aria-hidden="true"
                        className="transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        <div className="mt-12 text-center" data-reveal>
          <a
            href="https://github.com/iTzMattyz"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <Github size={16} aria-hidden="true" />
            {t.projects.allRepos}
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
