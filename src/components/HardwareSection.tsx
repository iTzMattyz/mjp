import { Cpu, HardDrive, PenTool as Tool, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { revealDelay } from '../hooks/useScrollReveal';
import { useLang } from '../i18n';

const SERVICES = [
  { key: 'build', Icon: HardDrive },
  { key: 'repair', Icon: Tool },
  { key: 'diag', Icon: Cpu },
  { key: 'maint', Icon: Wrench },
] as const;

/**
 * Board artwork, drawn rather than photographed — replaces a hotlinked Pexels
 * image. 45° traces, through-hole pads and a DIP package, because that is what
 * the boards he works on actually look like.
 */
const BoardArt = () => (
  <svg
    viewBox="0 0 400 250"
    className="h-auto w-full"
    role="img"
    aria-label="Printed circuit board artwork with copper traces, pads and an integrated circuit"
  >
    <rect width="400" height="250" fill="#0A0616" />

    {/* Ground pour, hatched. */}
    <defs>
      <pattern id="hatch" width="8" height="8" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
        <path d="M0 0 V8" stroke="#00E5FF" strokeOpacity="0.09" strokeWidth="1" />
      </pattern>
    </defs>
    <rect x="12" y="12" width="376" height="226" fill="url(#hatch)" />
    <rect x="12" y="12" width="376" height="226" fill="none" stroke="#00E5FF" strokeOpacity="0.28" />

    {/* Signal traces, 45° bends only. */}
    <g fill="none" stroke="#00E5FF" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="square">
      <path d="M30 60 H84 L104 80 H150" />
      <path d="M30 84 H70 L96 110 H150" />
      <path d="M30 108 H60 L92 140 V186 H140" />
      <path d="M250 80 H300 L322 58 H370" />
      <path d="M250 104 H310 L336 130 H370" />
      <path d="M250 128 H296 L318 150 V196 H370" />
    </g>

    <g fill="none" stroke="#FF2E97" strokeOpacity="0.8" strokeWidth="2.5" strokeLinecap="square">
      <path d="M30 200 H120 L146 174 H206 L232 200 H340" />
    </g>

    {/* DIP package. */}
    <g>
      <rect x="150" y="66" width="100" height="76" fill="#17102D" stroke="#9990BE" strokeOpacity="0.7" />
      <path d="M192 66 a8 8 0 0 0 16 0" fill="none" stroke="#9990BE" strokeOpacity="0.7" />
      {[80, 98, 116, 134].map((y) => (
        <g key={y}>
          <rect x="142" y={y - 3} width="8" height="6" fill="#C7C1E2" fillOpacity="0.55" />
          <rect x="250" y={y - 3} width="8" height="6" fill="#C7C1E2" fillOpacity="0.55" />
        </g>
      ))}
      <text
        x="200"
        y="108"
        textAnchor="middle"
        fontFamily="'IBM Plex Mono', monospace"
        fontSize="11"
        fill="#C7C1E2"
        fillOpacity="0.8"
      >
        MJP-286
      </text>
    </g>

    {/* Through-hole pads. */}
    <g>
      {[
        [30, 60],
        [30, 84],
        [30, 108],
        [30, 200],
        [370, 58],
        [370, 130],
        [370, 196],
        [340, 200],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="6" fill="#FFA92E" fillOpacity="0.75" />
          <circle cx={cx} cy={cy} r="2.4" fill="#0A0616" />
        </g>
      ))}
    </g>

    {/* Discretes: a resistor and an electrolytic can. */}
    <g stroke="#9990BE" strokeOpacity="0.7" fill="none">
      <rect x="146" y="168" width="60" height="12" fill="#17102D" />
      <path d="M154 168 v12 M162 168 v12 M170 168 v12" strokeOpacity="0.45" />
      <circle cx="300" cy="196" r="16" fill="#17102D" />
      <path d="M300 180 v32" strokeOpacity="0.35" />
    </g>

    {/* Silkscreen. */}
    <g fontFamily="'IBM Plex Mono', monospace" fontSize="8" fill="#3DFF88" fillOpacity="0.65">
      <text x="150" y="160">R1</text>
      <text x="282" y="226">C4</text>
      <text x="20" y="232">REV 2.5 · SIENA</text>
    </g>
  </svg>
);

const HardwareSection = () => {
  const { t } = useLang();

  return (
    <section id="hardware" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="section-shell">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 lg:order-1" data-reveal>
            <div className="absolute -inset-6 bg-neon-cyan/[0.12] blur-[80px]" aria-hidden="true" />

            <figure className="panel bracket relative overflow-hidden">
              <div className="panel-bar">
                <span>BENCH · BOARD 01</span>
                <span className="flex items-center gap-2">
                  <span className="led" aria-hidden="true" />
                  <span className="text-neon-phosphor">CONTINUITY OK</span>
                </span>
              </div>

              <BoardArt />

              <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3">
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-haze-300">
                  {t.hardware.boardCaption}
                </span>
                <span className="chip">{t.hardware.tools}</span>
              </figcaption>
            </figure>
          </div>

          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow={t.hardware.eyebrow}
              title={t.hardware.title}
              description={t.hardware.description}
            />

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {SERVICES.map(({ key, Icon }, index) => {
                const service = t.hardware.services[key];

                return (
                  <article
                    key={key}
                    className="panel panel-hover bracket group p-6"
                    data-reveal
                    style={revealDelay(index)}
                  >
                    <span
                      className="grid h-10 w-10 place-items-center border border-neon-amber/[0.35]
                                 bg-neon-amber/10 text-neon-amber transition-colors duration-300
                                 group-hover:border-neon-cyan/50 group-hover:text-neon-cyan"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-display text-base font-semibold uppercase tracking-wide text-haze-100">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-haze-300">{service.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HardwareSection;
