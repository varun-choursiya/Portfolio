import { ArrowUpRight, Github, Calendar, CheckCircle2, FolderGit2, Info } from "lucide-react"
import { content } from "../data/content.js"
import SectionHeading from "./SectionHeading.jsx"

/* ============================================================================
 * FEATURED PROJECTS COMPONENT
 * All project items are driven automatically by `content.portfolio.projects` in:
 * file:///e:/Portfolio/src/data/content.js
 * ============================================================================ */

export default function Portfolio() {
  const { portfolio } = content

  return (
    <section id="portfolio" className="scroll-mt-24 border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={portfolio.eyebrow}
          title={portfolio.title}
          subtitle={portfolio.subtitle}
        />

        {/* Projects Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.projects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-2xl hover:shadow-primary/10"
            >
              <div>
                {/* Header bar */}
                <div className="flex items-center justify-between border-b border-border/80 bg-card/60 px-6 py-4">
                  <div className="flex items-center gap-2">
                    <FolderGit2 size={18} className="text-primary" />
                    <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                      {project.category}
                    </span>
                  </div>
                  {project.date && (
                    <span className="flex items-center gap-1 text-[11px] text-muted">
                      <Calendar size={12} />
                      {project.date}
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="mt-1 text-xs font-medium text-muted">{project.subtitle}</p>
                  )}

                  {/* Highlights list */}
                  {project.highlights && (
                    <ul className="mt-5 space-y-2.5">
                      {project.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-muted">
                          <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Card Footer with tags & link */}
              <div className="border-t border-border/80 p-6 pt-4 bg-surface">
                {project.tags && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-card px-2 py-0.5 text-[11px] font-medium text-foreground/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card py-2.5 text-xs font-semibold text-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-foreground"
                >
                  <Github size={15} />
                  View Repository
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
