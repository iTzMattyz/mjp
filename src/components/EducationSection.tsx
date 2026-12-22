import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useLang } from '../i18n';

const LOG = [
  { key: 'unisi', link: 'https://ing-informatica-informazione.unisi.it/it' },
  { key: 'sarrocchi', link: 'https://www.sarrocchi.edu.it/wp/indirizzo-di-studio/64/' },
] as const;

const Prompt = () => (
  <span aria-hidden="true">
    <span className="text-neon-phosphor">mattia@siena</span>:<span className="text-neon-cyan">~</span>${' '}
  </span>
);

const EducationSection = () => {
  const { t } = useLang();

  return (
    <section id="education" className="relative scroll-mt-16 py-16 sm:py-24">
      <div className="section-shell">
        <SectionHeading title={t.education.title} description={t.education.description} />

        <div
          className="mt-10 border border-white/[0.12] bg-void-950/90 p-5 font-mono text-sm leading-relaxed text-haze-200 sm:p-8"
          data-reveal
        >
          <p className="text-haze-100" aria-hidden="true">
            <Prompt />
            {t.education.command}
          </p>

          <ol className="my-8 space-y-10">
            {LOG.map(({ key, link }) => {
              const entry = t.education.entries[key];

              return (
                <li key={key} className="grid gap-2 lg:grid-cols-[9rem_1fr] lg:gap-6">
                  <p className="text-neon-amber">{entry.period}</p>
                  <div className="max-w-[72ch]">
                    <h3 className="!font-mono text-base font-bold !leading-snug text-haze-100">{entry.title}</h3>
                    <p className="text-neon-cyan">{entry.place}</p>
                    <p className="mt-3">{entry.text}</p>
                    <p className="mt-3 text-haze-300">{entry.tags.join(', ')}</p>
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-neon-cyan underline underline-offset-4
                                 transition-colors hover:text-neon-magenta"
                    >
                      {t.education.linkLabel}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </li>
              );
            })}
          </ol>

          <p className="caret" aria-hidden="true">
            <Prompt />
          </p>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
