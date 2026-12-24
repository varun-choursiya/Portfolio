import { useEffect } from "react"
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Info,
  Layers,
} from "lucide-react"
import { usePortfolio } from "../lib/portfolioContext.jsx"
import { site } from "../data/site.js"
import { Link } from "../lib/router.jsx"
import { applySeo } from "../lib/seo.js"
import ProjectCover from "../components/ProjectCover.jsx"
import StatusBadge from "../components/StatusBadge.jsx"

export default function ProjectDetailPage({ slug }) {
  const { data } = usePortfolio()
  const allProjects = [...(data.projects || []), ...(data.archivedProjects || [])]
  const project = allProjects.find((p) => p.slug === slug) ?? null

  useEffect(() => {
    if (project) {
      applySeo({
        title: `${project.title} — Case Study | Varun Choursiya`,
        description: project.tagline || project.overview,
        path: `/projects/${project.slug}`,
        type: "article",
        breadcrumbs: [
          { name: "Home", url: `${site.domain}/` },
          { name: "Projects", url: `${site.domain}/#projects` },
          { name: project.title, url: `${site.domain}/projects/${project.slug}` },
        ],
      })
    } else {
      applySeo({
        title: "Project Not Found — Varun Choursiya",
        description: "The requested project case study could not be found.",
        path: `/projects/${slug}`,
      })
    }
  }, [project, slug])

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-24">
        <h1 className="text-2xl font-semibold text-foreground">Project not found</h1>
        <p className="mt-2 text-sm text-muted">
          No project matches &ldquo;{slug}&rdquo;.
        </p>
        <Link
          to="/#projects"
          className="mt-6 inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-foreground hover:border-primary/60 hover:text-primary"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Back to projects
        </Link>
      </div>
    )
  }

  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug)
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length]

  return (
    <article className="mx-auto max-w-4xl px-6 py-14 sm:py-20">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-primary"
      >
        <ArrowLeft size={13} aria-hidden="true" />
        Back to Projects
      </Link>

      <header className="mt-8 border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={project.status} />
          {project.kind && project.kind !== project.status && (
            <StatusBadge status={project.kind} />
          )}
          <span className="font-mono text-xs uppercase tracking-wider text-subtle">
            {project.category}
          </span>
          {project.date && (
            <span className="font-mono text-xs text-subtle">· {project.date}</span>
          )}
        </div>

        <h1 className="mt-4 text-balance text-3xl font-semibold text-foreground sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-prose text-base leading-relaxed text-muted">
          {project.tagline}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-ink transition-colors hover:bg-primary-hover"
            >
              Live Demo
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              <Github size={15} aria-hidden="true" />
              GitHub Repository
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </header>

      <div className="mt-8 overflow-hidden rounded-xl border border-border">
        <ProjectCover project={project} />
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-12">
        <div className="space-y-7 md:col-span-8">
          <section>
            <h2 className="text-lg font-semibold text-foreground">Overview</h2>
            <p className="mt-2.5 max-w-prose text-sm leading-[1.8] text-muted sm:text-[15px]">
              {project.overview}
            </p>
          </section>

          {project.problemStatement && (
            <section>
              <h2 className="text-lg font-semibold text-foreground">Problem Being Solved</h2>
              <p className="mt-2.5 max-w-prose text-sm leading-[1.8] text-muted sm:text-[15px]">
                {project.problemStatement}
              </p>
            </section>
          )}

          {project.whyItMatters && (
            <section>
              <h2 className="text-lg font-semibold text-foreground">Why This Problem Matters</h2>
              <p className="mt-2.5 max-w-prose text-sm leading-[1.8] text-muted sm:text-[15px]">
                {project.whyItMatters}
              </p>
            </section>
          )}

          {project.implementation && (
            <section>
              <h2 className="text-lg font-semibold text-foreground">Actual Implementation</h2>
              <p className="mt-2.5 max-w-prose text-sm leading-[1.8] text-muted sm:text-[15px]">
                {project.implementation}
              </p>
            </section>
          )}

          {project.contribution && (
            <section>
              <h2 className="text-lg font-semibold text-foreground">My Contribution</h2>
              <p className="mt-2.5 max-w-prose text-sm leading-[1.8] text-muted sm:text-[15px]">
                {project.contribution}
              </p>
            </section>
          )}
        </div>

        <aside className="md:col-span-4">
          <div className="rounded-xl border border-border bg-surface p-5">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
              Technology Stack
            </h2>
            {project.stack.length > 0 ? (
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-border bg-card px-2 py-1 font-mono text-[11px] text-foreground/90"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-xs text-subtle">Stack details pending verification.</p>
            )}

            <div className="mt-5 space-y-1.5 border-t border-border pt-4 font-mono text-[11px] text-subtle">
              <p>
                Stage: <span className="text-foreground/90">{project.kind || project.status}</span>
              </p>
              <p>
                Repository:{" "}
                <span className="text-foreground/90">
                  {project.repoUrl ? "Linked above" : "Pending verification"}
                </span>
              </p>
              <p>
                Live demo:{" "}
                <span className="text-foreground/90">
                  {project.liveUrl ? "Linked above" : "Not published"}
                </span>
              </p>
            </div>
          </div>
        </aside>
      </div>

      {project.metrics?.values && (
        <section className="mt-12 rounded-xl border border-border bg-surface p-6 sm:p-8">
          <div className="border-b border-border pb-4">
            <h2 className="text-lg font-semibold text-foreground">
              {project.metrics.headline || "Evaluation Metrics"}
            </h2>
            {project.metrics.model && (
              <p className="mt-0.5 font-mono text-xs text-primary">
                Model: {project.metrics.model}
              </p>
            )}
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {project.metrics.values.map((metric) => (
              <div key={metric.label} className="rounded-lg border border-border bg-card p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                  {metric.label}
                </p>
                <p className="mt-1.5 font-mono text-xl font-semibold text-primary">
                  {metric.value}
                </p>
                {metric.note && (
                  <p className="mt-1.5 text-[11px] leading-snug text-muted">{metric.note}</p>
                )}
              </div>
            ))}
          </div>

          {project.metrics.tradeoffNote && (
            <div className="mt-6 rounded-lg border border-border-strong bg-card/70 p-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-foreground">
                Honest Metric Interpretation &amp; Trade-offs
              </h3>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">
                {project.metrics.tradeoffNote}
              </p>
            </div>
          )}
        </section>
      )}

      {(project.architecture?.summary || project.architecture?.layers?.length > 0) && (
        <section className="mt-12">
          <div className="flex items-center gap-2">
            <Layers size={17} className="text-primary" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-foreground">Architecture &amp; Workflow</h2>
          </div>
          {project.architecture.summary && (
            <p className="mt-2.5 max-w-prose text-sm leading-[1.8] text-muted sm:text-[15px]">
              {project.architecture.summary}
            </p>
          )}
          {project.architecture.layers?.length > 0 && (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {project.architecture.layers.map((layer, index) => (
                <div key={layer.name} className="rounded-lg border border-border bg-surface p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
                    Layer 0{index + 1}
                  </p>
                  <h3 className="mt-1 text-sm font-semibold text-foreground">{layer.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{layer.detail}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {project.technicalDecisions?.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg font-semibold text-foreground">Key Technical Decisions</h2>
          <div className="mt-4 space-y-3">
            {project.technicalDecisions.map((decision) => (
              <div key={decision.title} className="rounded-lg border border-border bg-surface p-5">
                <h3 className="text-sm font-semibold text-foreground">{decision.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{decision.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {project.challenges?.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg font-semibold text-foreground">Challenges &amp; Solutions</h2>
          <ul className="mt-4 space-y-3">
            {project.challenges.map((item, idx) => (
              <li key={idx} className="rounded-lg border border-border bg-surface p-4 text-sm text-muted">
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.limitations?.length > 0 && (
        <section className="mt-12 rounded-xl border border-amber/30 bg-amber/5 p-6">
          <div className="flex items-center gap-2 text-amber">
            <AlertTriangle size={16} aria-hidden="true" />
            <h2 className="text-base font-semibold">Known Limitations &amp; Scope</h2>
          </div>
          <ul className="mt-3 space-y-2">
            {project.limitations.map((item) => (
              <li key={item} className="text-sm leading-relaxed text-muted">
                &bull; {item}
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.learnings?.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg font-semibold text-foreground">What I Learned</h2>
          <ul className="mt-4 space-y-2.5">
            {project.learnings.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                <CheckCircle2 size={15} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.futureImprovements?.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg font-semibold text-foreground">Future Improvements</h2>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
            {project.futureImprovements.map((item) => (
              <li key={item} className="rounded-lg border border-border bg-surface/60 px-4 py-3">
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.notes && (
        <div className="mt-12 flex items-start gap-2.5 rounded-lg border border-border bg-surface/60 p-4 text-xs leading-relaxed text-subtle">
          <Info size={14} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" />
          <p>{project.notes}</p>
        </div>
      )}

      {nextProject && nextProject.slug !== project.slug && (
        <div className="mt-14 border-t border-border pt-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
            Next Project
          </p>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="mt-2 inline-flex items-center gap-2 text-xl font-semibold text-foreground transition-colors hover:text-primary"
          >
            {nextProject.title}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      )}
    </article>
  )
}
