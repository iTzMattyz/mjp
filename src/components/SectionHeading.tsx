interface SectionHeadingProps {
  title: string;
  description?: string;
}

const SectionHeading = ({ title, description }: SectionHeadingProps) => (
  <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left" data-reveal>
    <h2 className="font-display text-[clamp(1.9rem,4.2vw,3.1rem)] font-bold uppercase text-haze-100">
      {title}
    </h2>
    {description && (
      <p className="mt-5 text-[1.05rem] leading-relaxed text-haze-300">{description}</p>
    )}
  </div>
);

export default SectionHeading;
