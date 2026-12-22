import { ArrowRight, ArrowUpRight, GitPullRequest, Github } from "lucide-react"
import { openSourceData } from "../data/opensource.js"
import { Link } from "../lib/router.jsx"
import SectionHeading from "./SectionHeading.jsx"

export default function OpenSource() {
  const hasExternal =
    openSourceData.externalContributions.length > 0 ||
    openSourceData.pullRequests.length > 0 ||
    openSourceData.issuesResolved.length > 0

  return (
    <section id="open-source" className="scroll-mt-20 border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="06"
          eyebrow={openSourceData.eyebrow}
          title={openSourceData.title}
          subtitle={openSourceData.subtitle}
          action={
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={openSourceData.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                <Github size={14} aria-hidden="true" />
                @{openSourceData.username}
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <Link
                to="/open-source"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-transparent px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                Full view
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          }
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Own Repositories */}
          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">
              Own Public Repositories
            </h3>
            <ul className="mt-4 divide-y divide-border rounded-xl border border-border bg-surface">
              {openSourceData.ownRepositories.map((repo) => (
                <li key={repo.url} className="p-5 transition-colors hover:bg-card/60">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-foreground transition-colors hover:text-primary"
                    >
                      {openSourceData.username}/{repo.name}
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

          {/* External Contributions */}
          <div className="lg:col-span-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">
              External PRs &amp; Issues
            </h3>
            <div className="mt-4 rounded-xl border border-dashed border-border-strong bg-surface/60 p-6">
              {hasExternal ? (
                <ul className="space-y-4">
                  {openSourceData.externalContributions.map((item) => (
                    <li key={item.link} className="border-b border-border pb-4 last:border-b-0 last:pb-0">
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-primary"
                      >
                        {item.title}
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                      <p className="mt-1 font-mono text-[11px] text-subtle">
                        {item.repository} · {item.type} · {item.status}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex items-start gap-3">
                  <GitPullRequest
                    size={18}
                    className="mt-0.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      No external pull requests listed yet
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      Verified external pull requests, resolved issues, and contributed
                      libraries will appear here as contributions are made.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
