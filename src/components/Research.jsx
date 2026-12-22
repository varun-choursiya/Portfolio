import { useState } from "react"
import { ArrowRight, FlaskConical } from "lucide-react"
import { researchData, researchStatuses } from "../data/research.js"
import { Link } from "../lib/router.jsx"
import EmptyState from "./EmptyState.jsx"
import SectionHeading from "./SectionHeading.jsx"
import StatusBadge from "./StatusBadge.jsx"

export default function Research() {
  const [filter, setFilter] = useState("All")

  const filtered =
    filter === "All"
      ? researchData.entries
      : researchData.entries.filter((entry) => entry.status === filter)

  return (
    <section id="research" className="scroll-mt-20 border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="04"
          eyebrow={researchData.eyebrow}
          title={researchData.title}
          subtitle={researchData.subtitle}
        />

        {/* Status filters */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter research by status"
        >
          {["All", ...researchStatuses].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              aria-pressed={filter === status}
              className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                filter === status
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {filtered.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {filtered.map((entry) => (
                <article
                  key={entry.slug}
                  className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors hover:border-primary/50"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <StatusBadge status={entry.status} />
                      {entry.date && (
                        <span className="font-mono text-[11px] text-subtle">
                          {entry.date}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-foreground">
                      <Link
                        to={`/research/${entry.slug}`}
                        className="transition-colors hover:text-primary"
                      >
                        {entry.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {entry.problem}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {(entry.tags || []).map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-border bg-card px-2 py-0.5 font-mono text-[10.5px] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={`/research/${entry.slug}`}
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary hover:text-primary-hover"
                    >
                      View note
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={FlaskConical}
              title={
                filter === "All"
                  ? "No experiments documented yet"
                  : `No "${filter}" entries yet`
              }
              description="I only publish research entries and experiment logs once there is real methodology, evaluation data, and reproducible code behind them."
            >
              {researchData.plannedTopics.length > 0 && (
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                    Planned Areas (Not Yet Started)
                  </p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {researchData.plannedTopics.map((topic) => (
                      <li
                        key={topic.title}
                        className="rounded-lg border border-border bg-card p-4"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-sm font-medium text-foreground">
                            {topic.title}
                          </span>
                          <StatusBadge status="Planned" />
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted">
                          {topic.focus}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </EmptyState>
          )}
        </div>
      </div>
    </section>
  )
}
