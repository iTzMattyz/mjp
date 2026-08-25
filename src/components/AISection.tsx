import { Brain, Cpu, Eye, Zap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { revealDelay } from '../hooks/useScrollReveal';
import { useLang } from '../i18n';

const CAPABILITIES = [
  { key: 'vision', Icon: Eye },
  { key: 'ml', Icon: Brain },
  { key: 'nets', Icon: Cpu },
  { key: 'xai', Icon: Zap },
] as const;

/**
 * Detector output, drawn rather than photographed. This replaces a hotlinked
 * stock photo from a third-party site: no external request, no broken image
 * the day that site reorganises, and it shows his actual thesis subject —
 * ground segmentation inside a fenced perimeter.
 */
const DetectorHud = () => (
  <svg
    viewBox="0 0 400 250"
    className="h-auto w-full"
    role="img"
    aria-label="Bounding boxes and segmentation masks drawn over a wireframe scene"
  >
    <rect width="400" height="250" fill="#0A0616" />

    {/* Receding ground plane. */}
    <g stroke="#00E5FF" strokeOpacity="0.16" strokeWidth="1">
      <path d="M0 150 H400" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <path key={i} d={`M${-160 + i * 90} 250 L${140 + i * 15} 150`} />
      ))}
      {[160, 176, 198, 226, 262, 306].map((y) => (
        <path key={y} d={`M0 ${y} H400`} />
      ))}
    </g>

    {/* Segmented ground region — the mask, not a box. */}
    <path
      d="M52 236 L96 172 L206 166 L288 186 L336 236 Z"
      fill="#FF2E97"
      fillOpacity="0.18"
      stroke="#FF2E97"
      strokeWidth="1.5"
      strokeDasharray="5 3"
    />

    {/* Fence line and a couple of scene objects. */}
    <g stroke="#9990BE" strokeOpacity="0.55" strokeWidth="1.5" fill="none">
      <path d="M60 150 V128 M110 150 V126 M160 150 V124 M210 150 V126 M260 150 V128" />
      <path d="M56 132 H264" />
      <path d="M312 150 V112 M304 118 L312 104 L320 118 Z" />
    </g>

    {/* Detections. Labels are set at 11px in a 400-wide viewBox so they stay
        legible once the figure is scaled down to a phone's width. */}
    <g fontFamily="'IBM Plex Mono', monospace" fontSize="11" fontWeight="600">
      <rect
        x="50"
        y="162"
        width="290"
        height="78"
        fill="none"
        stroke="#FF2E97"
        strokeWidth="1.5"
      />
      <rect x="50" y="148" width="80" height="14" fill="#FF2E97" />
      <text x="54" y="159" fill="#0A0616">
        ground 0.94
      </text>

      <rect x="52" y="116" width="216" height="30" fill="none" stroke="#00E5FF" strokeWidth="1.5" />
      <rect x="52" y="102" width="74" height="14" fill="#00E5FF" />
      <text x="56" y="113" fill="#0A0616">
        fence 0.88
      </text>

      <rect x="296" y="100" width="34" height="52" fill="none" stroke="#FFA92E" strokeWidth="1.5" />
      <rect x="296" y="86" width="68" height="14" fill="#FFA92E" />
      <text x="300" y="97" fill="#0A0616">
        tree 0.71
      </text>
    </g>

    {/* Reticle corners and centre crosshair. */}
    <g stroke="#00E5FF" strokeOpacity="0.65" strokeWidth="1.5" fill="none">
      <path d="M10 24 V10 H24 M376 10 H390 V24 M390 226 V240 H376 M24 240 H10 V226" />
      <path d="M194 125 h-9 M206 125 h9 M200 119 v-9 M200 131 v9" strokeOpacity="0.4" />
    </g>

    {/* Confidence histogram, bottom right. */}
    <g fill="#3DFF88" fillOpacity="0.7">
      {[7, 12, 9, 16, 21, 14, 24].map((h, i) => (
        <rect key={i} x={306 + i * 8} y={236 - h} width="5" height={h} />
      ))}
    </g>
  </svg>
);

const AISection = () => {
  const { t } = useLang();

  return (
    <section id="ai" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="section-shell">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow={t.ai.eyebrow}
              title={t.ai.title}
              description={t.ai.description}
            />

            {/* Same cabinet treatment as the bench unit: each capability is a
                panel, not loose text. */}
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {CAPABILITIES.map(({ key, Icon }, index) => {
                const cap = t.ai.capabilities[key];

                return (
                  <article
                    key={key}
                    className="panel panel-hover bracket group p-6"
                    data-reveal
                    style={revealDelay(index)}
                  >
                    <span
                      className="grid h-10 w-10 place-items-center border border-neon-cyan/30
                                 bg-neon-cyan/10 text-neon-cyan transition-colors duration-300
                                 group-hover:border-neon-magenta/50 group-hover:text-neon-magenta"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-display text-base font-semibold uppercase tracking-wide text-haze-100">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-haze-300">{cap.text}</p>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="relative" data-reveal style={revealDelay(2)}>
            <div className="absolute -inset-6 bg-neon-violet/20 blur-[80px]" aria-hidden="true" />

            <figure className="panel bracket relative overflow-hidden">
              <div className="panel-bar">
                <span className="flex items-center gap-2">
                  <span className="led" style={{ '--led-color': '#FF2E97' } as React.CSSProperties} />
                  REC
                </span>
                <span className="text-neon-cyan/70">
                  <span className="hidden sm:inline">640 × 400 · </span>30 FPS
                </span>
              </div>

              <DetectorHud />

              <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3">
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-haze-300">
                  {t.ai.hudCaption}
                </span>
                <span className="chip">PyTorch · OpenCV</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AISection;
