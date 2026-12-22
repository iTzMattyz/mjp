import { Github, Linkedin, Mail } from 'lucide-react';
import PrivacyReadout from './PrivacyReadout';
import { useLang } from '../i18n';

const SOCIALS = [
  { href: 'https://github.com/iTzMattyz', label: 'GitHub', Icon: Github },
  {
    href: 'https://www.linkedin.com/in/mattia-jorgen-prugnoli-853169180/',
    label: 'LinkedIn',
    Icon: Linkedin,
  },
  { href: 'mailto:mattia.prugnoli@gmail.com', label: 'Email', Icon: Mail },
];

const NAV_IDS = ['skills', 'projects', 'ai', 'hardware', 'education', 'contact'] as const;

const Footer = () => {
  const { t, base } = useLang();

  return (
    <footer className="relative overflow-hidden border-t border-neon-magenta/25 bg-void-950">
      {/* The one outrun horizon on the site. Held back until here so it lands. */}
      <div className="relative h-40 overflow-hidden sm:h-48" aria-hidden="true">
        <div className="grid-floor" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-void-950 to-transparent" />
      </div>

      <div className="section-shell relative -mt-10 pb-10">
        <div className="flex flex-col items-center gap-10 text-center md:flex-row md:items-start md:justify-between md:text-left">
          <div className="max-w-sm">
            <a href={`${base}#top`} className="group inline-flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center border border-neon-magenta/60 font-display text-sm font-bold text-neon-magenta transition-colors group-hover:border-neon-cyan/70 group-hover:text-neon-cyan">
                MJP
              </span>
              <span className="font-display text-base font-semibold uppercase tracking-[0.18em] text-haze-100">
                Prugnoli
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-haze-300">{t.footer.blurb}</p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5">
              {NAV_IDS.map((id) => (
                <li key={id}>
                  <a
                    href={`${base}#${id}`}
                    className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-haze-400 transition-colors hover:text-neon-cyan"
                  >
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex gap-2">
            {SOCIALS.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                title={label}
                className="grid h-10 w-10 place-items-center border border-white/[0.12] bg-white/[0.04] text-haze-300
                           transition-all duration-300 ease-expo hover:-translate-y-0.5
                           hover:border-neon-cyan/50 hover:text-neon-cyan"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <PrivacyReadout />

        <div className="mt-12 border-t border-white/10 pt-7 text-center font-mono text-[0.68rem] uppercase tracking-[0.12em] text-haze-400">
          {/* The year in the built page may be last year's by the time someone reads it. */}
          <p suppressHydrationWarning>
            &copy; {new Date().getFullYear()} Mattia Jorgen Prugnoli. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
