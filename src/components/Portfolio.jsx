import { Archive, ArrowRight, ArrowUpRight, Github } from "lucide-react"
import { usePortfolio } from "../lib/portfolioContext.jsx"
import { Link } from "../lib/router.jsx"
import ProjectCover from "./ProjectCover.jsx"
import SectionHeading from "./SectionHeading.jsx"
import StatusBadge from "./StatusBadge.jsx"

export default function Portfolio() {
  const { data } = usePortfolio()
  const projects = data.projects || []
  const archivedProjects = data.archivedProjects || []
  return (
    <section id="projects" className="scroll-mt-20 border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="03"
          eyebrow="Featured Projects"
          title="Engineering Case Studies"
          subtitle="Selected software, ML, and developer-tool projects. Deployed systems, prototypes, and drafts are clearly distinguished."
        />

        {/* Featured Projects Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-primary/50"
            >
              <div>
                <Link to={`/projects/${project.slug}`} className="block">
                  <ProjectCover project={project} />
                </Link>

                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] uppercase tracking-wider text-subtle">
                      {project.category}
                    </span>
                    <StatusBadge status={project.status} />
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                    <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.tagline}
                  </p>

                  {project.kind && project.kind !== project.status && (
                    <p className="mt-3 font-mono text-[10.5px] text-subtle">
                      Stage: <span className="text-silver">{project.kind}</span>
                    </p>
                  )}

                  {project.metrics?.values && (
                    <dl className="mt-4 grid grid-cols-3 gap-2 rounded-lg border border-border bg-card p-3">
                      {project.metrics.values.slice(0, 3).map((m) => (
                        <div key={m.label}>
                          <dt className="font-mono text-[9.5px] uppercase tracking-wider text-subtle">
                            {m.label}
                          </dt>
                          <dd className="mt-0.5 font-mono text-xs font-semibold text-primary">
                            {m.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </div>

              <div className="border-t border-border px-6 py-4">
                {project.stack.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-border bg-card px-2 py-0.5 font-mono text-[10.5px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="rounded border border-border bg-card px-2 py-0.5 font-mono text-[10.5px] text-subtle">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-primary-hover"
                  >
                    Read case study
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>

                  <div className="flex items-center gap-3">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-muted transition-colors hover:text-foreground"
                      >
                        <Github size={13} aria-hidden="true" />
                        Repo
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-muted transition-colors hover:text-foreground"
                      >
                        Live
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Archived Work */}
        {archivedProjects.length > 0 && (
          <div className="mt-16 border-t border-border pt-10">
            <div className="flex items-center gap-2.5 text-subtle">
              <Archive size={15} aria-hidden="true" />
              <h3 className="font-mono text-xs uppercase tracking-[0.16em]">
                Archived / Older Projects
              </h3>
            </div>

            <div className="mt-5 grid gap-5">
              {archivedProjects.map((project) => (
                <article
                  key={project.slug}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface/60 p-6 md:flex-row md:items-center"
                >
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <StatusBadge status={project.status} />
                      <span className="font-mono text-[11px] text-subtle">
                        {project.category}
                      </span>
                      {project.date && (
                        <span className="font-mono text-[11px] text-subtle">
                          · {project.date}
                        </span>
                      )}
                    </div>
                    <h4 className="mt-2.5 text-lg font-semibold text-foreground">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="transition-colors hover:text-primary"
                      >
                        {project.title}
                      </Link>
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {project.overview}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-3">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-card px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
                    >
                      Details &amp; limitations
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-border px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:text-foreground"
                      >
                        <Github size={13} aria-hidden="true" />
                        Repository
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
