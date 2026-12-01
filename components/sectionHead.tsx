type SectionHeadProps = {
  index: number;
  title: string;
  kicker: string;
};

export function SectionHead({ index, title, kicker }: SectionHeadProps) {
  return (
    <div className="mb-10 sm:mb-14">
      <p className="kicker">{kicker}</p>
      <div className="rule" />
      <div className="mt-6 flex items-start gap-3">
        <h2 className="font-sans text-5xl font-black leading-none tracking-[-0.035em] sm:text-6xl lg:text-7xl">
          {title}
        </h2>
        <span className="mt-1 font-serif text-base text-muted-foreground" aria-hidden="true">
          {index}
        </span>
      </div>
    </div>
  );
}
