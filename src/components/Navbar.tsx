import { useEffect, useMemo, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useActiveSection } from '../hooks/useActiveSection';
import { pathFor, useLang, type Lang } from '../i18n';

const LINK_IDS = ['skills', 'projects', 'ai', 'hardware', 'education'] as const;
const LANGS: Lang[] = ['it', 'en'];

/** `section` keeps the visitor where they were when the other language loads. */
const LangToggle = ({ section, className = '' }: { section: string; className?: string }) => {
  const { lang, page, t } = useLang();

  return (
    <div
      role="group"
      aria-label={t.meta.langAria}
      className={`flex border border-white/[0.12] ${className}`}
    >
      {LANGS.map((code) => (
        <a
          key={code}
          href={pathFor(code, page) + (section && `#${section}`)}
          hrefLang={code}
          aria-current={lang === code ? 'true' : undefined}
          className={`px-2.5 py-1 font-mono text-[0.7rem] font-bold uppercase tracking-[0.14em]
                      transition-colors duration-200 ${
                        lang === code
                          ? 'bg-neon-magenta text-void-950'
                          : 'text-haze-400 hover:text-neon-cyan'
                      }`}
        >
          {code}
        </a>
      ))}
    </div>
  );
};

const Navbar = () => {
  const { t, base } = useLang();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const ids = useMemo(() => [...LINK_IDS], []);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const close = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-expo ${
        scrolled || isMenuOpen
          ? 'border-b border-neon-cyan/20 bg-void-950/[0.85] py-2.5 backdrop-blur-xl'
          : 'border-b border-transparent py-4'
      }`}
    >
      <nav className="section-shell flex items-center justify-between gap-4" aria-label={t.meta.navAria}>
        <a href={`${base}#top`} className="group flex items-center gap-3">
          <span
            className="grid h-9 w-9 shrink-0 place-items-center border border-neon-magenta/60
                       font-display text-sm font-bold tracking-tight text-neon-magenta
                       transition-colors duration-300 group-hover:border-neon-cyan/70 group-hover:text-neon-cyan"
          >
            MJP
          </span>
          <span
            className={`hidden font-mono text-xs uppercase tracking-[0.24em] text-haze-200 transition-opacity
                        duration-300 sm:block ${scrolled || isMenuOpen ? 'opacity-100' : 'opacity-70'}`}
          >
            Prugnoli
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {LINK_IDS.map((id) => (
            <a
              key={id}
              href={`${base}#${id}`}
              aria-current={active === id ? 'true' : undefined}
              className={`relative px-3 py-2 font-mono text-xs font-medium uppercase tracking-[0.16em]
                          transition-colors duration-200 ${
                            active === id ? 'text-neon-cyan' : 'text-haze-300 hover:text-haze-100'
                          }`}
            >
              {t.nav[id]}
              <span
                className={`absolute inset-x-3 bottom-0.5 h-px origin-left bg-neon-cyan
                            transition-transform duration-300 ease-expo ${
                              active === id ? 'scale-x-100' : 'scale-x-0'
                            }`}
              />
            </a>
          ))}

          <LangToggle section={active} className="ml-3" />

          <a
            href={`${base}#contact`}
            className="ml-3 border border-neon-magenta bg-neon-magenta px-4 py-2 font-mono text-xs
                       font-bold uppercase tracking-[0.16em] text-void-950 transition-colors
                       duration-200 hover:bg-neon-pink"
          >
            {t.nav.cta}
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LangToggle section={active} />
          <button
            type="button"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? t.nav.close : t.nav.open}
            className="grid h-10 w-10 place-items-center border border-white/[0.12] bg-white/5 text-haze-100
                       transition-colors hover:border-neon-cyan/50 hover:text-neon-cyan"
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-expo md:hidden ${
          isMenuOpen ? 'max-h-[70vh] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="section-shell flex flex-col gap-1 py-4">
          {LINK_IDS.map((id) => (
            <a
              key={id}
              href={`${base}#${id}`}
              onClick={close}
              className={`border-l-2 px-3 py-3 font-mono text-sm uppercase tracking-[0.16em]
                          transition-colors ${
                            active === id
                              ? 'border-neon-cyan bg-neon-cyan/10 text-neon-cyan'
                              : 'border-transparent text-haze-200 hover:bg-white/5'
                          }`}
            >
              {t.nav[id]}
            </a>
          ))}
          <a
            href={`${base}#contact`}
            onClick={close}
            className="mt-2 bg-neon-magenta px-4 py-3 text-center font-mono text-sm font-bold
                       uppercase tracking-[0.16em] text-void-950"
          >
            {t.nav.cta}
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
