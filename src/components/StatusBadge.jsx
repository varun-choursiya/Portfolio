const styles = {
  Completed: "border-primary/40 bg-primary/10 text-primary",
  Deployed: "border-primary/40 bg-primary/10 text-primary",
  Published: "border-primary/40 bg-primary/10 text-primary",
  "In Progress": "border-amber/40 bg-amber/10 text-amber",
  "In Development": "border-amber/40 bg-amber/10 text-amber",
  Exploring: "border-border-strong bg-card text-foreground/85",
  Planned: "border-border bg-card text-muted",
  Archived: "border-border bg-card text-subtle",
}

export default function StatusBadge({ status }) {
  const tone = styles[status] || "border-border bg-card text-muted"
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono text-[11px] font-medium tracking-wide ${tone}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" aria-hidden="true" />
      {status}
    </span>
  )
}
