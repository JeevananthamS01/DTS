export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.24em] text-pink">{eyebrow}</p>}
      <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">{title}</h2>
      {description && <p className="mt-5 text-base leading-8 text-white/65 md:text-lg">{description}</p>}
    </div>
  );
}
