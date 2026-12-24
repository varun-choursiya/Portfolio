import { useEffect } from "react"
import { ArrowLeft, ArrowUpRight, FileText, Github } from "lucide-react"
import { getResearchBySlug } from "../data/research.js"
import { site } from "../data/site.js"
import { Link } from "../lib/router.jsx"
import { applySeo } from "../lib/seo.js"
import StatusBadge from "../components/StatusBadge.jsx"

export default function ResearchDetailPage({ slug }) {
  const entry = getResearchBySlug(slug)

  useEffect(() => {
    if (entry) {
      applySeo({
        title: `${entry.title} — Research | Varun Choursiya`,
        description: entry.problem || entry.motivation || "Applied AI research note by Varun Choursiya.",
        path: `/research/${entry.slug}`,
        type: "article",
        breadcrumbs: [
          { name: "Home", url: `${site.domain}/` },
          { name: "Research", url: `${site.domain}/#research` },
          { name: entry.title, url: `${site.domain}/research/${entry.slug}` },
        ],
      })
    } else {
      applySeo({
        title: "Research Entry Not Found — Varun Choursiya",
        description: "The requested research entry could not be found.",
        path: `/research/${slug}`,
      })
    }
  }, [entry, slug])

  if (!entry) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-24">
        <h1 className="text-2xl font-semibold text-foreground">
          Research entry not found
        </h1>
        <p className="mt-2 text-sm text-muted">
          No published experiment matches &ldquo;{slug}&rdquo;.
        </p>
        <Link
          to="/#research"
          className="mt-6 inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-foreground hover:border-primary/60 hover:text-primary"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Back to Research &amp; Experiments
        </Link>
      </div>
    )
  }

  return (
    <article className="mx-auto max-w-4xl px-6 py-14 sm:py-20">
      <Link
        to="/#research"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-primary"
      >
        <ArrowLeft size={13} aria-hidden="true" />
        Back to Research &amp; Experiments
      </Link>

      <header className="mt-8 border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={entry.status} />
          {entry.date && (
            <span className="font-mono text-xs text-subtle">{entry.date}</span>
          )}
        </div>
        <h1 className="mt-4 text-balance text-3xl font-semibold text-foreground sm:text-4xl">
          {entry.title}
        </h1>
        <div className="mt-6 flex flex-wrap gap-3">
          {entry.repoUrl && (
            <a
              href={entry.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-foreground hover:border-primary/60 hover:text-primary"
            >
              <Github size={15} aria-hidden="true" />
              Repository
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
          {entry.reportUrl && (
            <a
              href={entry.reportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-ink hover:bg-primary-hover"
            >
              <FileText size={15} aria-hidden="true" />
              Report / Paper
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
        </div>
      </header>

      <div className="mt-10 space-y-8 max-w-prose">
        {[
          { label: "Problem Investigated", body: entry.problem },
          { label: "Motivation", body: entry.motivation },
          { label: "Research Question", body: entry.researchQuestion },
          { label: "Dataset", body: entry.dataset },
          { label: "Methodology", body: entry.methodology },
          { label: "Results", body: entry.results },
        ].map(
          (section) =>
            section.body && (
              <section key={section.label}>
                <h2 className="text-lg font-semibold text-foreground">
                  {section.label}
                </h2>
                <p className="mt-2 text-sm leading-[1.75] text-muted sm:text-[15px]">
                  {section.body}
                </p>
              </section>
            )
        )}

        {entry.experiments?.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold text-foreground">Experiments</h2>
            <ul className="mt-3 space-y-3">
              {entry.experiments.map((exp) => (
                <li key={exp.name} className="rounded-lg border border-border bg-surface p-4">
                  <h3 className="text-sm font-semibold text-foreground">{exp.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{exp.summary}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {entry.evaluationMetrics?.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold text-foreground">Evaluation Metrics</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {entry.evaluationMetrics.map((m) => (
                <div key={m.name} className="rounded-lg border border-border bg-surface p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                    {m.name}
                  </p>
                  <p className="mt-1 font-mono text-lg font-semibold text-primary">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {entry.limitations?.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold text-foreground">Limitations</h2>
            <ul className="mt-2 space-y-1.5 text-sm text-muted">
              {entry.limitations.map((item) => (
                <li key={item}>&bull; {item}</li>
              ))}
            </ul>
          </section>
        )}

        {entry.futureWork?.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold text-foreground">Future Work</h2>
            <ul className="mt-2 space-y-1.5 text-sm text-muted">
              {entry.futureWork.map((item) => (
                <li key={item}>&bull; {item}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  )
}
