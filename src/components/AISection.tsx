import { Brain, Cpu, Eye, Zap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import VisionDemo from './VisionDemo';
import { revealDelay } from '../hooks/useScrollReveal';
import { useLang } from '../i18n';

const CAPABILITIES = [
  { key: 'vision', Icon: Eye },
  { key: 'ml', Icon: Brain },
  { key: 'nets', Icon: Cpu },
  { key: 'xai', Icon: Zap },
] as const;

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

            <VisionDemo />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AISection;
