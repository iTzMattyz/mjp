import { Braces, Brain, Server, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { revealDelay } from '../hooks/useScrollReveal';
import { useLang } from '../i18n';

/**
 * Deliberately no proficiency bars. Invented "Python 92%" numbers are the
 * clearest tell of a generated portfolio, and they say nothing true.
 */
const GROUPS = [
  { key: 'languages', Icon: Braces },
  { key: 'ai', Icon: Brain },
  { key: 'web', Icon: Server },
  { key: 'hardware', Icon: Wrench },
] as const;

const SkillsSection = () => {
  const { t } = useLang();

  return (
    <section id="skills" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
          description={t.skills.description}
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {GROUPS.map(({ key, Icon }, index) => {
            const group = t.skills.groups[key];

            return (
              <article
                key={key}
                className="panel panel-hover bracket group"
                data-reveal
                style={revealDelay(index)}
              >
                <div className="panel-bar">
                  <span>SPEC {String(index + 1).padStart(2, '0')}</span>
                  <span className="text-neon-cyan/70">{group.items.length} MOD</span>
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex items-start gap-4">
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center border border-neon-magenta/[0.35]
                                 bg-neon-magenta/10 text-neon-magenta transition-colors duration-300
                                 group-hover:border-neon-cyan/50 group-hover:text-neon-cyan"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-haze-100">
                        {group.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-haze-300">{group.blurb}</p>
                    </div>
                  </div>

                  <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-white/10 pt-5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-haze-200"
                      >
                        <span className="text-neon-cyan/60" aria-hidden="true">
                          &rsaquo;
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
