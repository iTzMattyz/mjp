import { useState } from 'react';
import SectionHeading from './SectionHeading';
import { useLang } from '../i18n';

const SERVICES = ['build', 'repair', 'diag', 'maint'] as const;
type Service = (typeof SERVICES)[number];

/**
 * Board artwork, drawn rather than photographed — replaces a hotlinked Pexels
 * image. 45° traces, through-hole pads and a DIP package, because that is what
 * the boards he works on actually look like. Each service lights the part of the board it is about.
 */
const BoardArt = ({ lit, onLight }: { lit: Service; onLight: (service: Service) => void }) => {
  const part = (service: Service) => ({
    className: `transition-opacity duration-300 ${lit === service ? '' : 'opacity-30'}`,
    style: lit === service ? { filter: 'drop-shadow(0 0 5px currentColor)' } : undefined,
    onPointerEnter: () => onLight(service),
  });

  return (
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
    <g {...part('diag')} fill="none" stroke="#00E5FF" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="square">
      <path d="M30 60 H84 L104 80 H150" />
      <path d="M30 84 H70 L96 110 H150" />
      <path d="M30 108 H60 L92 140 V186 H140" />
      <path d="M250 80 H300 L322 58 H370" />
      <path d="M250 104 H310 L336 130 H370" />
      <path d="M250 128 H296 L318 150 V196 H370" />
    </g>

    {/* Supply line and the resistor soldered into it. */}
    <g {...part('repair')}>
      <path
        d="M30 200 H120 L146 174 H206 L232 200 H340"
        fill="none"
        stroke="#FF2E97"
        strokeOpacity="0.8"
        strokeWidth="2.5"
        strokeLinecap="square"
      />
      <g stroke="#9990BE" strokeOpacity="0.7" fill="none">
        <rect x="146" y="168" width="60" height="12" fill="#17102D" />
        <path d="M154 168 v12 M162 168 v12 M170 168 v12" strokeOpacity="0.45" />
      </g>
    </g>

    {/* DIP package. */}
    <g {...part('build')}>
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
    <g {...part('diag')}>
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

    {/* Electrolytic can. */}
    <g {...part('maint')} stroke="#9990BE" strokeOpacity="0.7" fill="none">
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
};

const HardwareSection = () => {
  const { t } = useLang();
  const [lit, setLit] = useState<Service>('build');

  return (
    <section id="hardware" className="relative scroll-mt-16 py-16 sm:py-24">
      <div className="section-shell">
        <SectionHeading title={t.hardware.title} description={t.hardware.description} />

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12" data-reveal>
          <div className="border border-white/[0.12] text-neon-cyan">
            <BoardArt lit={lit} onLight={setLit} />
          </div>

          <dl>
            {SERVICES.map((key) => (
              <div
                key={key}
                onPointerEnter={() => setLit(key)}
                className={`px-4 py-4 transition-colors duration-300 ${lit === key ? 'bg-neon-amber/10' : ''}`}
              >
                <dt
                  className={`font-display text-lg font-semibold transition-colors duration-300 ${
                    lit === key ? 'text-neon-amber' : 'text-haze-100'
                  }`}
                >
                  {t.hardware.services[key].title}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-haze-300">
                  {t.hardware.services[key].text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default HardwareSection;
