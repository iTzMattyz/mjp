import { useState } from 'react';
import { Download } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useLang } from '../i18n';

/** Tools sit next to the place they were used in, so none is just a claim. */
const TOOLS = {
  snap4: ['Kotlin', 'Flutter', 'JavaScript', 'TypeScript', 'Node-RED', 'PHP', 'Python', 'REST API', 'Docker', 'PostgreSQL', 'MySQL', 'Linux', 'Git'],
  thesis: ['Segment Anything'],
  own: ['TypeScript', 'JavaScript', 'React', 'Three.js', 'Node.js', 'Kotlin', 'Rust', 'Python', 'PyTorch', 'OpenCV', 'Grad-CAM', 'Firebase', 'Git'],
  bench: [],
} as const;
const PLACES = Object.keys(TOOLS) as (keyof typeof TOOLS)[];

const ExperienceSection = () => {
  const { t } = useLang();
  const [tool, setTool] = useState('');

  return (
    <section id="experience" className="relative scroll-mt-16 py-16 sm:py-24">
      <div className="section-shell">
        <SectionHeading title={t.experience.title} description={t.experience.description} />

        <ol className="mt-10" data-reveal onPointerLeave={(e) => e.pointerType === 'mouse' && setTool('')}>
          {PLACES.map((key) => {
            const place = t.experience.places[key];
            const tools: readonly string[] = TOOLS[key];
            const lit = tools.includes(tool);

            return (
              <li
                key={key}
                className={`grid gap-x-10 gap-y-4 border-t border-white/[0.12] py-8 text-center transition-opacity
                            duration-300 lg:grid-cols-[17rem_1fr] lg:text-left ${tool && !lit ? 'opacity-40' : ''}`}
              >
                <div>
                  <h3
                    className={`font-display text-3xl font-bold leading-none transition-colors duration-300 sm:text-4xl ${
                      lit ? 'text-neon-cyan' : 'text-haze-100'
                    }`}
                  >
                    {place.name}
                  </h3>
                  <p className="mt-3 font-mono text-sm text-neon-amber">{place.when}</p>
                </div>

                <div className="mx-auto max-w-[68ch] lg:mx-0">
                  <p className="text-balance text-lg font-semibold leading-snug text-haze-100">{place.role}</p>
                  <p className="mt-2 leading-relaxed text-haze-300">{place.text}</p>

                  {tools.length > 0 && (
                    <ul className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
                      {tools.map((name) => (
                        <li key={name}>
                          <button
                            type="button"
                            aria-pressed={tool === name}
                            onPointerEnter={(e) => e.pointerType === 'mouse' && setTool(name)}
                            onClick={() => setTool(tool === name ? '' : name)}
                            className={`border px-2.5 py-1 font-mono text-sm transition-colors duration-200 ${
                              tool === name
                                ? 'border-neon-cyan bg-neon-cyan text-void-950'
                                : 'border-white/[0.16] text-haze-200'
                            }`}
                          >
                            {name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        <div className="flex flex-col items-center gap-6 border-t border-white/[0.12] pt-8 text-center
                     lg:flex-row lg:justify-between lg:text-left" data-reveal>
          <p className="max-w-xl leading-relaxed text-haze-300">{t.experience.offDuty}</p>
          <a href={t.cv.file} download className="btn-ghost">
            <Download size={16} aria-hidden="true" />
            {t.cv.label}
          </a>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
