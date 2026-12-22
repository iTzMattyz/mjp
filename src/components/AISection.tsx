import SectionHeading from './SectionHeading';
import VisionDemo from './VisionDemo';
import { useLang } from '../i18n';

const BOTTLE = { x: 187, y: 120 }; // on the billboard

const AISection = () => {
  const { t } = useLang();

  return (
    <section id="ai" className="relative scroll-mt-16 py-16 sm:py-24">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative order-2 lg:order-1" data-reveal>
          <VisionDemo
            src="/scene.jpg"
            size={960}
            alt={t.ai.demo.alt}
            hint={t.ai.demo.hint}
            first={BOTTLE}
            adjustable
          />
        </div>

        <div className="order-1 lg:order-2">
          <SectionHeading title={t.ai.title} description={t.ai.description} />
          <p className="mx-auto mt-5 max-w-2xl text-center leading-relaxed text-haze-300 lg:mx-0 lg:text-left" data-reveal>
            {t.ai.demo.note}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AISection;
