import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import VisionDemo from './VisionDemo';
import { revealDelay } from '../hooks/useScrollReveal';
import { useLang } from '../i18n';

const SOCIALS = [
  { href: 'https://github.com/iTzMattyz', label: 'GitHub', Icon: Github },
  {
    href: 'https://www.linkedin.com/in/mattia-jorgen-prugnoli-853169180/',
    label: 'LinkedIn',
    Icon: Linkedin,
  },
  { href: 'mailto:mattia.prugnoli@gmail.com', label: 'Email', Icon: Mail },
];

const FACE = { x: 152, y: 165 };

const HeroSection = () => {
  const { t } = useLang();

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      <div className="pointer-events-none absolute inset-0 grid-overlay" aria-hidden="true" />

      <div className="section-shell relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
          <div className="text-center lg:text-left">
            <p className="eyebrow" data-reveal>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-neon-phosphor" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-phosphor" />
              </span>
              {t.hero.status}
            </p>

            <h1
              className="mt-5 font-display text-[clamp(2.9rem,14.5vw,3.75rem)] font-bold
                         uppercase leading-[0.94] lg:text-[clamp(2.6rem,7.6vw,5.25rem)]"
              data-reveal
              style={revealDelay(1)}
            >
              <span className="block pl-[0.34em] text-[0.42em] font-semibold tracking-[0.34em] text-haze-300 lg:pl-0 lg:text-[0.44em]">
                Mattia Jorgen
              </span>
              <span className="chrome-text glitch mt-1 block tracking-tight" data-text="Prugnoli">
                Prugnoli
              </span>
            </h1>

            <p
              className="mt-5 font-mono text-sm uppercase tracking-[0.2em] text-haze-200 sm:text-base"
              data-reveal
              style={revealDelay(2)}
            >
              <span className="block sm:inline">{t.hero.role}</span>
              <span className="mx-2 hidden text-neon-magenta sm:inline">//</span>
              <span className="mt-1 block text-neon-cyan sm:mt-0 sm:inline">{t.hero.roleAccent}</span>
            </p>

            <p
              className="mx-auto mt-6 max-w-xl text-[1.05rem] leading-relaxed text-haze-300 lg:mx-0"
              data-reveal
              style={revealDelay(3)}
            >
              {t.hero.blurb}
            </p>

            <div
              className="mx-auto mt-9 flex max-w-xs flex-col gap-4 sm:max-w-none sm:flex-row sm:flex-wrap
                         sm:items-center sm:justify-center lg:mx-0 lg:justify-start"
              data-reveal
              style={revealDelay(4)}
            >
              <a href="#contact" className="btn-neon group">
                {t.hero.ctaPrimary}
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a href="#projects" className="btn-ghost">
                {t.hero.ctaSecondary}
              </a>

              <a
                href={t.cv.file}
                download
                className="inline-flex items-center justify-center gap-2 border border-white/20 bg-white/[0.04] px-6 py-3
                           font-mono text-sm font-bold uppercase tracking-[0.16em] text-haze-100 transition-colors
                           duration-200 hover:border-neon-cyan/50 hover:text-neon-cyan"
              >
                <Download size={16} aria-hidden="true" />
                {t.cv.label}
              </a>

              <div className="mt-1 flex items-center justify-center gap-3 sm:mt-0 sm:gap-2">
                {SOCIALS.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    title={label}
                    className="grid h-11 w-11 place-items-center border border-white/[0.12] bg-white/[0.04]
                               text-haze-300 transition-all duration-300 ease-expo hover:-translate-y-0.5
                               hover:border-neon-cyan/50 hover:text-neon-cyan"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <dl
              className="mx-auto mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-7 lg:mx-0"
              data-reveal
              style={revealDelay(5)}
            >
              {t.hero.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-3xl font-bold text-neon-cyan">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-haze-300">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* The portrait is the demo: his thesis was on outlining things in photos. */}
          <div
            className="relative mx-auto w-full max-w-sm lg:mr-0 lg:max-w-[30rem]"
            data-reveal
            style={revealDelay(2)}
          >
            <div className="absolute inset-8 bg-neon-magenta/25 blur-[70px]" aria-hidden="true" />
            <VisionDemo
              src="/propic.jpg"
              size={720}
              alt={t.hero.portraitAlt}
              hint={t.ai.demo.heroHint}
              first={FACE}
              shape="/person.png"
              eager
            />
          </div>
        </div>
      </div>

      <a
        href="#projects"
        aria-label={t.hero.scrollAria}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-haze-400
                   transition-colors hover:text-neon-cyan lg:block"
      >
        <ArrowDown size={20} className="animate-bounce" />
      </a>
    </section>
  );
};

export default HeroSection;
