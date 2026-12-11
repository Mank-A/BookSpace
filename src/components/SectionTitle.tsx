interface SectionTitleProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
}

export default function SectionTitle({
  id,
  eyebrow,
  title,
  description,
}: SectionTitleProps) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 text-lg text-muted readable">{description}</p>
      )}
    </div>
  );
}
