import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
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

/**
 * A still until the card is pointed at, then a few seconds of the real game.
 * Touch screens have no pointing, so there it plays while the card is in view.
 */
const Clip = ({ name, className = '' }: { name: string; className?: string }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = ref.current!;
    const card = video.closest('a')!;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    video.muted = true; // React leaves the attribute out, and unmuted video may not start
    const play = () => void video.play().catch(() => {}); // refused or interrupted: the still stays
    const pause = () => video.pause();

    if (window.matchMedia('(hover: none)').matches) {
      const observer = new IntersectionObserver(
        ([entry]) => (entry.isIntersecting ? play() : pause()),
        { threshold: 0.8 }
      );
      observer.observe(video);
      return () => observer.disconnect();
    }

    const on = ['pointerenter', 'focus'];
    const off = ['pointerleave', 'blur'];
    on.forEach((type) => card.addEventListener(type, play));
    off.forEach((type) => card.addEventListener(type, pause));
    return () => {
      on.forEach((type) => card.removeEventListener(type, play));
      off.forEach((type) => card.removeEventListener(type, pause));
    };
  }, []);

  return (
    <div className="relative h-full">
      <img src={`/${name}.jpg`} alt="" loading="lazy" className={`h-full w-full object-cover ${className}`} />
      <video
        ref={ref}
        src={`/${name}.mp4`}
        preload="none"
        loop
        muted
        playsInline
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setStarted(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
          started ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};

const BoatBanner = () => <Clip name="boat" className="object-[35%_30%]" />;
const PiazzaBanner = () => <Clip name="piazza" />;
const HexBanner = () => <Clip name="hex-settlers" />;

/** The example from the git-why README, shortened to fit. */
const GitWhyBanner = () => (
  <pre
    className="h-full overflow-hidden bg-black/40 p-5 font-mono text-xs leading-[1.6] text-haze-300"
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
    stack: 'Three.js, Vite, WebGL',
    Banner: BoatBanner,
    featured: true,
  },
  {
    key: 'snake',
    repo: 'AISnakeGame',
    live: 'https://ai-snake-game-ivory.vercel.app/',
    lang: 'JavaScript',
    stack: 'Canvas, Autopilot',
    Banner: SnakeDemo,
  },
  {
    key: 'piazza',
    repo: 'piazza',
    live: 'https://piazza-vrk5.onrender.com/',
    lang: 'TypeScript',
    stack: 'Three.js, WebSocket',
    Banner: PiazzaBanner,
  },
  {
    key: 'hex',
    repo: 'hex-settlers',
    live: 'https://hex-settlers-xdca.onrender.com/',
    lang: 'TypeScript',
    stack: 'React Three Fiber, Socket.IO',
    Banner: HexBanner,
  },
  { key: 'gitwhy', repo: 'git-why', lang: 'Rust', stack: 'tree-sitter, CLI', Banner: GitWhyBanner },
];

const ProjectsSection = () => {
  const { t } = useLang();

  return (
    <section id="projects" className="relative scroll-mt-16 py-16 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          title={t.projects.title}
          description={t.projects.description}
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CABINETS.map(({ key, repo, live, lang, stack, Banner, featured }, index) => {
            const project = t.projects.items[key];

            return (
              <a
                key={key}
                href={live ?? `https://github.com/iTzMattyz/${repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`panel panel-hover bracket group relative flex flex-col overflow-hidden ${
                  featured ? 'sm:col-span-2' : ''
                }`}
                data-reveal
                style={revealDelay(index)}
              >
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

                    <p className="mt-5 font-mono text-xs leading-relaxed text-haze-200">
                      {project.type}, {lang}
                      <br />
                      {stack}
                    </p>

                    <span
                      className="mt-5 inline-flex items-center gap-2 font-mono text-sm font-bold
                                 text-neon-cyan transition-colors duration-300 group-hover:text-neon-magenta"
                    >
                      {live ? t.projects.play : t.projects.code}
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
