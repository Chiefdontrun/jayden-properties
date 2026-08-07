export default function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <div className="border-b border-hairline bg-surface/40">
      <div className="mx-auto max-w-4xl px-4 pb-12 pt-32 text-center sm:px-6 sm:pb-16 sm:pt-40">
        <p className="font-data text-xs uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-text sm:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl font-body text-sm text-muted sm:text-base">
          {intro}
        </p>
      </div>
    </div>
  );
}
