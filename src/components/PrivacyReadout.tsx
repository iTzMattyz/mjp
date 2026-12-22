import { useEffect, useState } from 'react';
import { pathFor, useLang } from '../i18n';

/** What this page has really set and contacted, read back from the browser. */
function measure() {
  const hosts = performance
    .getEntriesByType('resource')
    .map(({ name }) => new URL(name))
    .filter(({ protocol, host }) => protocol.startsWith('http') && host !== location.host)
    .map(({ host }) => host);

  let saved = 0;
  try {
    saved = localStorage.length + sessionStorage.length;
  } catch {
    /* storage is blocked, so nothing is saved */
  }

  return [document.cookie ? document.cookie.split(';').length : 0, saved, new Set(hosts).size];
}

/** Stands where a cookie banner would: there is nothing to accept, so it shows the count instead. */
const PrivacyReadout = () => {
  const { t, lang } = useLang();
  const [counts, setCounts] = useState<number[] | null>(null);

  useEffect(() => {
    setCounts(measure());
    // Files keep loading as the visitor scrolls, so count again after each one.
    const observer = new PerformanceObserver(() => setCounts(measure()));
    observer.observe({ type: 'resource' });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="panel bracket mt-12" aria-label={t.privacy.aria}>
      <div className="grid items-center gap-7 p-6 sm:p-7 lg:grid-cols-[auto_1fr] lg:gap-12">
        <dl className="grid grid-cols-3 gap-4 sm:gap-8">
          {t.privacy.counters.map((label, i) => (
            <div key={label} className="flex flex-col-reverse justify-end gap-1.5">
              <dt className="font-mono text-[0.68rem] leading-snug text-haze-300">{label}</dt>
              <dd
                className={`font-display text-4xl font-bold tabular-nums ${
                  counts?.[i] ? 'text-neon-amber' : 'text-neon-phosphor'
                }`}
              >
                {counts?.[i] ?? '-'}
              </dd>
            </div>
          ))}
        </dl>

        <div>
          <p className="font-display text-lg font-semibold text-haze-100">{t.privacy.title}</p>
          <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-haze-300">
            {t.privacy.blurb}{' '}
            <a
              href={pathFor(lang, 'privacy')}
              className="text-neon-cyan underline decoration-neon-cyan/40 underline-offset-4 hover:decoration-neon-cyan"
            >
              {t.privacy.link}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default PrivacyReadout;
