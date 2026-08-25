interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

const SectionHeading = ({ eyebrow, title, description, align = 'center' }: SectionHeadingProps) => (
  <div
    // "left" means left from lg up. Below that everything centres, so a
    // side-by-side section does not read as ragged once it stacks.
    className={
      align === 'center'
        ? 'mx-auto max-w-2xl text-center'
        : 'mx-auto max-w-2xl text-center lg:mx-0 lg:text-left'
    }
    data-reveal
  >
    <p className="eyebrow">{eyebrow}</p>

    <h2 className="mt-5 font-display text-[clamp(1.9rem,4.2vw,3.1rem)] font-bold uppercase text-haze-100">
      {title}
    </h2>

    {/* Gradient rule doubling as an underline for the heading. */}
    <span
      aria-hidden="true"
      className={`mt-5 block h-px w-24 bg-gradient-to-r from-neon-magenta to-neon-cyan ${
        align === 'center' ? 'mx-auto' : 'mx-auto lg:mx-0'
      }`}
    />

    {description && (
      <p className="mt-5 text-[1.05rem] leading-relaxed text-haze-300">{description}</p>
    )}
  </div>
);

export default SectionHeading;
