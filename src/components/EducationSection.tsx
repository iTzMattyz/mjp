import { ArrowUpRight, Calendar, GraduationCap, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { revealDelay } from '../hooks/useScrollReveal';
import { useLang } from '../i18n';

/**
 * The two building photos this section used to show were hotlinked from the
 * schools' own websites — a broken image waiting to happen, and neither one
 * said anything about the work. The log entry carries the information.
 */
const TIMELINE = [
  {
    key: 'unisi',
    link: 'https://ing-informatica-informazione.unisi.it/it',
    code: 'LOG.0002',
    state: 'COMPLETE',
  },
  {
    key: 'sarrocchi',
    link: 'https://www.sarrocchi.edu.it/wp/indirizzo-di-studio/64/',
    code: 'LOG.0001',
    state: 'ARCHIVED',
  },
] as const;

const EducationSection = () => {
  const { t } = useLang();

  return (
    <section id="education" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow={t.education.eyebrow}
          title={t.education.title}
          description={t.education.description}
        />

        <ol className="relative mt-16 space-y-6 pl-6 sm:pl-10">
          {/* The rail. Fades out at the bottom so the list does not just stop. */}
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-neon-magenta via-neon-cyan to-transparent"
          />

          {TIMELINE.map(({ key, link, code, state }, index) => {
            const entry = t.education.entries[key];

            return (
              <li key={key} className="relative" data-reveal style={revealDelay(index, 120)}>
                <span
                  className="absolute top-9 grid h-3 w-3 place-items-center border border-neon-cyan bg-void-950
                             -left-[1.625rem] sm:-left-[2.625rem]"
                  aria-hidden="true"
                >
                  {index === 0 && <span className="h-1 w-1 bg-neon-cyan" />}
                </span>

                <article className="panel panel-hover bracket">
                  <div className="panel-bar">
                    <span className="text-neon-magenta">{code}</span>
                    <span className="flex items-center gap-2">
                      <span
                        className="led"
                        style={
                          {
                            '--led-color': index === 0 ? '#3DFF88' : '#6E6693',
                          } as React.CSSProperties
                        }
                        aria-hidden="true"
                      />
                      {state}
                    </span>
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="flex items-start gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center border border-neon-cyan/30 bg-neon-cyan/10 text-neon-cyan">
                        <GraduationCap className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-xl font-semibold uppercase leading-tight tracking-wide text-haze-100 sm:text-2xl">
                        {entry.title}
                      </h3>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-haze-300">
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-neon-magenta" aria-hidden="true" />
                        {entry.place}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 text-neon-magenta" aria-hidden="true" />
                        {entry.period}
                      </span>
                    </div>

                    <p className="mt-5 leading-relaxed text-haze-300">{entry.text}</p>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {entry.tags.map((tag) => (
                        <li key={tag} className="chip">
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 font-mono text-[0.7rem] font-bold
                                 uppercase tracking-[0.18em] text-neon-cyan transition-colors hover:text-neon-magenta"
                    >
                      {t.education.linkLabel}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default EducationSection;
