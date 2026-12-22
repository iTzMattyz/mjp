import { ArrowUpRight, Github, Play } from 'lucide-react';
import SectionHeading from './SectionHeading';
import SnakeDemo from './SnakeDemo';
import { revealDelay } from '../hooks/useScrollReveal';
import { useLang } from '../i18n';

interface Cabinet {
  key: 'boat' | 'snake' | 'piazza' | 'hex' | 'gitwhy';
  repo: string;
  /** Deployed build. Cards without one fall back to the repo: there is
      nothing hosted to link. */
  live?: string;
  lang: string;
  stack: string;
  /** Full-width picture of the real thing. */
  Banner: () => JSX.Element;
  featured?: boolean;
}

const BoatBanner = () => (
  <img
    src="/boat.jpg"
    alt=""
    width={1240}
    height={450}
    loading="lazy"
    className="h-full w-full object-cover object-[35%_30%]"
  />
);

const PiazzaBanner = () => (
  <img src="/piazza.jpg" alt="" width={800} height={472} loading="lazy" className="h-full w-full object-cover" />
);

const HexBanner = () => (
  <img src="/hex-settlers.jpg" alt="" width={800} height={472} loading="lazy" className="h-full w-full object-cover" />
);

/** The example from the git-why README, shortened to fit. */
const GitWhyBanner = () => (
  <pre
    className="h-full overflow-hidden bg-black/40 p-5 font-mono text-[0.68rem] leading-[1.75] text-haze-300"
    aria-hidden="true"
  >
    <span className="text-haze-100">$ git why src/auth.py:3</span>
    {'\n  if token.exp <= now:\n\n'}
    {'BORN       2023-04-11\n           fix: session leak\n'}
    <span className="text-neon-magenta">{'! DELETED  2024-01-09\n'}</span>
    {'           simplify auth\n'}
    <span className="text-neon-phosphor">{'! RESTORE  2024-01-12\n'}</span>
    {'           Revert simplify auth'}
  </pre>
);

const CABINETS: Cabinet[] = [
  {
    key: 'boat',
    repo: 'interactive-portfolio',
    live: 'https://interactive-portfolio-self-eight.vercel.app/',
    lang: 'JavaScript',
    stack: 'Three.js · Vite · WebGL',
    Banner: BoatBanner,
    featured: true,
  },
  {
    key: 'snake',
    repo: 'AISnakeGame',
    live: 'https://ai-snake-game-ivory.vercel.app/',
    lang: 'JavaScript',
    stack: 'Canvas · Autopilot',
    Banner: SnakeDemo,
  },
  {
    key: 'piazza',
    repo: 'piazza',
    live: 'https://piazza-vrk5.onrender.com/',
    lang: 'TypeScript',
    stack: 'Three.js · WebSocket',
    Banner: PiazzaBanner,
  },
  {
    key: 'hex',
    repo: 'hex-settlers',
    live: 'https://hex-settlers-xdca.onrender.com/',
    lang: 'TypeScript',
    stack: 'React Three Fiber · Socket.IO',
    Banner: HexBanner,
  },
  { key: 'gitwhy', repo: 'git-why', lang: 'Rust', stack: 'tree-sitter · CLI', Banner: GitWhyBanner },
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
          {CABINETS.map(({ key, repo, live, lang, stack, Banner, featured }, index) => {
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

                <div className="h-56 border-b border-white/10">
                  <Banner />
                </div>

                <div className="relative flex flex-1 flex-col p-6">
                  <div className="flex flex-1 flex-col">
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
