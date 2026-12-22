import { useState } from 'react';
import { Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useLang } from '../i18n';

const CHANNELS = [
  {
    label: 'Email',
    value: 'mattia.prugnoli@gmail.com',
    href: 'mailto:mattia.prugnoli@gmail.com',
    Icon: Mail,
  },
  {
    label: 'LinkedIn',
    value: 'Mattia Jorgen Prugnoli',
    href: 'https://www.linkedin.com/in/mattia-jorgen-prugnoli-853169180/',
    Icon: Linkedin,
  },
  {
    label: 'GitHub',
    value: 'iTzMattyz',
    href: 'https://github.com/iTzMattyz',
    Icon: Github,
  },
];

const ContactSection = () => {
  const { t } = useLang();
  const [formData, setFormData] = useState({ name: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // The visitor's own mail app sends the message, so no form service sees it.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`${t.contact.subject} ${formData.name}`);
    const body = encodeURIComponent(formData.message);
    window.location.href = `mailto:mattia.prugnoli@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          description={t.contact.description}
        />

        <div className="panel bracket mt-16 overflow-hidden" data-reveal>
          <div className="panel-bar">
            <span>UPLINK · /dev/mjp0</span>
            <span className="flex items-center gap-2">
              <span className="led" aria-hidden="true" />
              <span className="text-neon-phosphor">CARRIER DETECTED</span>
            </span>
          </div>

          <div className="grid gap-0 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="border-b border-white/10 bg-white/[0.02] p-7 sm:p-9 lg:border-b-0 lg:border-r">
              <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-haze-100">
                {t.contact.directTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-haze-300">{t.contact.directBlurb}</p>

              <div className="mt-8 space-y-3">
                {CHANNELS.map(({ label, value, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group flex items-center gap-4 border border-white/10 bg-white/[0.03] p-4
                               transition-all duration-300 ease-expo hover:border-neon-cyan/[0.45] hover:bg-white/[0.06]"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center border border-neon-magenta/30 bg-neon-magenta/10 text-neon-magenta transition-colors duration-300 group-hover:border-neon-cyan/50 group-hover:text-neon-cyan">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[0.6rem] uppercase tracking-[0.2em] text-haze-400">
                        {label}
                      </span>
                      <span className="block truncate font-mono text-sm text-haze-100 group-hover:text-neon-cyan">
                        {value}
                      </span>
                    </span>
                  </a>
                ))}
              </div>

              <p className="mt-8 flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-haze-400">
                <MapPin className="h-3.5 w-3.5 text-neon-magenta" aria-hidden="true" />
                {t.contact.location}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-7 sm:p-9">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block font-mono text-[0.68rem] uppercase tracking-[0.18em] text-haze-300"
                >
                  <span className="text-neon-cyan">&gt;</span> {t.contact.nameLabel}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder={t.contact.namePlaceholder}
                  className="field"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block font-mono text-[0.68rem] uppercase tracking-[0.18em] text-haze-300"
                >
                  <span className="text-neon-cyan">&gt;</span> {t.contact.messageLabel}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={8}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder={t.contact.messagePlaceholder}
                  className="field resize-y"
                />
              </div>

              <button type="submit" className="btn-neon w-full">
                {t.contact.submit}
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <p className="text-center text-sm leading-relaxed text-haze-300">{t.contact.hint}</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
