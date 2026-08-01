// Reusable centered section heading used across sections.
export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 text-balance text-3xl font-extrabold text-foreground md:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-pretty leading-relaxed text-muted">{subtitle}</p>}
    </div>
  )
}
