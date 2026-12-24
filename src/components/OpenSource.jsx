import { ArrowRight, ArrowUpRight, BookMarked, GitPullRequest, Github, Package, Users } from "lucide-react"
import { openSourceData } from "../data/opensource.js"
import { usePortfolio } from "../lib/portfolioContext.jsx"
import { Link } from "../lib/router.jsx"
import SectionHeading from "./SectionHeading.jsx"

const categoryIcons = {
  packages: Package,
  "accepted-prs": GitPullRequest,
  docs: BookMarked,
  community: Users,
}

export default function OpenSource() {
  const { data } = usePortfolio()
  const repos = data.openSourceRepos || []
  const categories = data.openSourceCategories || []
  const username = data.site.githubUsername || openSourceData.username
  const profileUrl = data.site.githubUrl || openSourceData.profileUrl
  return (
    <section id="open-source" className="scroll-mt-20 border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="04"
          eyebrow={openSourceData.eyebrow}
          title={openSourceData.title}
          subtitle={openSourceData.subtitle}
          action={
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                <Github size={14} aria-hidden="true" />
                @{username}
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <Link
                to="/open-source"
                className="inline-flex items-center gap-1.5 rounded-md border border-border px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                Full view
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          }
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* My Open-Source Projects */}
          <div className="lg:col-span-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">
              My Open-Source Projects
            </h3>
            <ul className="mt-4 divide-y divide-border rounded-xl border border-border bg-surface">
              {repos.map((repo) => (
                <li key={repo.url} className="p-5 transition-colors hover:bg-card/50">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-foreground transition-colors hover:text-primary"
                    >
                      {username}/{repo.name}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                    <div className="flex flex-wrap gap-1.5">
                      {repo.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-muted"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {repo.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Ecosystem Contribution Categories */}
          <div className="lg:col-span-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">
              Ecosystem Contributions
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {categories.map((cat) => {
                const Icon = categoryIcons[cat.id] || GitPullRequest
                return (
                  <div
                    key={cat.id}
                    className="flex flex-col rounded-xl border border-dashed border-border-strong bg-surface/60 p-5"
                  >
                    <div className="flex items-center gap-2.5 text-primary">
                      <Icon size={15} aria-hidden="true" />
                      <h4 className="text-sm font-semibold text-foreground">
                        {cat.title}
                      </h4>
                    </div>

                    {cat.items.length > 0 ? (
                      <ul className="mt-3 space-y-2.5">
                        {cat.items.map((item) => (
                          <li key={item.link} className="text-xs">
                            <a
                              href={item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-foreground hover:text-primary"
                            >
                              {item.title}
                              <ArrowUpRight size={12} aria-hidden="true" />
                            </a>
                            {item.repository && (
                              <p className="font-mono text-[10.5px] text-subtle">
                                {item.repository}
                              </p>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-3 text-xs leading-relaxed text-muted">
                        {cat.emptyText}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
