import { FileText } from "lucide-react"

export default function EmptyState({ icon: Icon = FileText, title, description, children }) {
  return (
    <div className="rounded-xl border border-dashed border-border-strong bg-surface/60 p-8 sm:p-10">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-primary">
          <Icon size={20} aria-hidden="true" />
        </div>
        <div className="max-w-2xl">
          <h3 className="text-base font-semibold text-foreground">{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
        </div>
      </div>
      {children && <div className="mt-6 border-t border-border pt-6">{children}</div>}
    </div>
  )
}
