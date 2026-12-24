const styles = {
  Completed: "border-primary/40 bg-primary/10 text-primary",
  Deployed: "border-primary/40 bg-primary/10 text-primary",
  Published: "border-primary/40 bg-primary/10 text-primary",
  "In Progress": "border-violet/40 bg-violet/10 text-violet",
  "In Development": "border-violet/40 bg-violet/10 text-violet",
  Prototype: "border-border-strong bg-card text-silver",
  Exploring: "border-primary/30 bg-card text-silver",
  Planned: "border-border bg-card text-muted",
  Draft: "border-border bg-card text-muted",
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
