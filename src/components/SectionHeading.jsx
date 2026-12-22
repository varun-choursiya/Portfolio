// Reusable editorial section heading aligned with the dark grid aesthetic.
export default function SectionHeading({ index, eyebrow, title, subtitle, action }) {
  return (
    <div className="flex flex-col gap-6 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <div className="flex items-center gap-3">
          {index && (
            <span className="font-mono text-xs text-primary">{index}</span>
          )}
          {eyebrow && (
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">
              {eyebrow}
            </p>
          )}
        </div>
        <h2 className="mt-3 text-balance text-2xl font-semibold text-foreground sm:text-3xl md:text-4xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-pretty text-sm leading-relaxed text-muted sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
