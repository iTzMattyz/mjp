import { POLICY } from '../policy';
import { useLang } from '../i18n';

const PrivacyPage = () => {
  const { lang, home } = useLang();
  const policy = POLICY[lang];

  return (
    <article className="section-shell pb-24 pt-32 sm:pt-40">
      <div className="max-w-[68ch]">
        <h1 className="font-display text-[clamp(2rem,5vw,3.4rem)] font-bold uppercase leading-tight text-haze-100">
          {policy.title}
        </h1>
        <p className="mt-3 font-mono text-xs text-haze-300">{policy.updated}</p>
        <p className="mt-8 text-lg leading-relaxed text-haze-100">{policy.intro}</p>

        {policy.sections.map(({ heading, body }) => (
          <section key={heading} className="mt-12">
            <h2 className="font-display text-xl font-semibold text-neon-cyan">{heading}</h2>
            {body.map((paragraph) => (
              <p key={paragraph} className="mt-4 leading-relaxed text-haze-200">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <a href={home} className="btn-ghost mt-14">
          {policy.back}
        </a>
      </div>
    </article>
  );
};

export default PrivacyPage;
