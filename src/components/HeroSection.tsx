import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { revealDelay } from '../hooks/useScrollReveal';
import { useLang } from '../i18n';

const STACK = [
  'Python',
  'C++',
  'PyTorch',
  'OpenCV',
  'Java',
  'Kotlin',
  'TypeScript',
  'React',
  'Firebase',
  'SQL',
  'Segment Anything',
  'Grad-CAM',
];

const SOCIALS = [
  { href: 'https://github.com/iTzMattyz', label: 'GitHub', Icon: Github },
  {
    href: 'https://www.linkedin.com/in/mattia-jorgen-prugnoli-853169180/',
    label: 'LinkedIn',
    Icon: Linkedin,
  },
  { href: 'mailto:mattia.prugnoli@gmail.com', label: 'Email', Icon: Mail },
];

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
              className="mt-5 font-display text-[clamp(2.6rem,7.6vw,5.25rem)] font-bold uppercase leading-[0.94]"
              data-reveal
              style={revealDelay(1)}
            >
              <span className="block text-[0.44em] font-semibold tracking-[0.34em] text-haze-300">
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
              {t.hero.role}
              <span className="mx-2 text-neon-magenta">//</span>
              <span className="text-neon-cyan">{t.hero.roleAccent}</span>
            </p>

            {/* Power-on self-test, in one line. He repairs PCs for a living —
                the reference is his; it just should not outrank his name. */}
            <p
              // The line is nowrap, so it must fit 320px unaided: smaller and
              // tighter below sm, full size once there is room.
              className="type-line caret mx-auto mt-3 w-fit font-mono text-[0.58rem] uppercase
                         tracking-[0.08em] text-neon-phosphor sm:text-[0.68rem]
                         sm:tracking-[0.14em] lg:mx-0"
              style={{ '--type-delay': '450ms' } as React.CSSProperties}
            >
              &gt; {t.hero.bootLine}
            </p>

            <p
              className="mx-auto mt-6 max-w-xl text-[1.05rem] leading-relaxed text-haze-300 lg:mx-0"
              data-reveal
              style={revealDelay(3)}
            >
              {t.hero.blurb}
            </p>

            <div
              className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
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

              <div className="flex items-center gap-2">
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
              className="mx-auto mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-7 lg:mx-0"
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
                    <span className="mt-1 block font-mono text-[0.62rem] uppercase leading-snug tracking-[0.06em] text-haze-400 sm:tracking-[0.14em]">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Portrait: clean image, neon frame. No scanlines over the face. */}
          <div className="relative mx-auto w-full max-w-sm lg:max-w-none" data-reveal style={revealDelay(2)}>
            <div
              className="absolute inset-8 bg-neon-magenta/25 blur-[70px]"
              aria-hidden="true"
            />

            <div className="relative">
              <div className="panel bracket bracket-magenta mx-auto w-64 p-2 sm:w-80 lg:w-full lg:max-w-[25rem]">
                <div className="relative aspect-square overflow-hidden border border-neon-cyan/25">
                  <img
                    src="/propic.jpg"
                    alt={t.hero.portraitAlt}
                    width={720}
                    height={720}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-2 flex items-center justify-between gap-3 px-1 pb-1">
                  <span className="readout">MJP-01</span>
                  <span className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-neon-phosphor">
                    <span className="led" aria-hidden="true" />
                    Online
                  </span>
                </div>
              </div>

              <div className="panel mx-auto mt-3 w-64 px-4 py-3 text-left sm:w-80 lg:w-full lg:max-w-[25rem]">
                <p className="font-display text-sm font-semibold uppercase tracking-wide text-haze-100">
                  {t.hero.badgeTitle}
                </p>
                <p className="mt-0.5 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-haze-400">
                  {t.hero.badgeSub}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tech marquee — duplicated once so the -50% translate loops seamlessly. */}
        <div
          className="relative mt-24 overflow-hidden border-y border-white/10 py-3
                     [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]"
          data-reveal
          aria-hidden="true"
        >
          <div className="flex w-max animate-marquee items-center gap-3">
            {[...STACK, ...STACK].map((tech, i) => (
              <span key={`${tech}-${i}`} className="chip whitespace-nowrap">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#skills"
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
