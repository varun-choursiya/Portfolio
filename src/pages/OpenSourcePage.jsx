import { useEffect } from "react"
import { ArrowLeft, ArrowUpRight, GitPullRequest, Github } from "lucide-react"
import { openSourceData } from "../data/opensource.js"
import { Link } from "../lib/router.jsx"
import EmptyState from "../components/EmptyState.jsx"

export default function OpenSourcePage() {
  useEffect(() => {
    document.title = "Open Source — Varun Choursiya"
  }, [])

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <Link
        to="/#open-source"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-primary"
      >
        <ArrowLeft size={13} aria-hidden="true" />
        Back to Home
      </Link>

      <header className="mt-8 border-b border-border pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
          Open Source
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
          Repositories &amp; Public Contributions
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {openSourceData.subtitle}
        </p>
        <a
          href={openSourceData.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
        >
          <Github size={16} aria-hidden="true" />
          github.com/{openSourceData.username}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </header>

      <section className="mt-10">
        <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">
          Own Public Repositories
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {openSourceData.ownRepositories.map((repo) => (
            <article
              key={repo.url}
              className="flex flex-col justify-between rounded-xl border border-border bg-surface p-5 transition-colors hover:border-primary/50"
            >
              <div>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-foreground hover:text-primary"
                >
                  {repo.name}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {repo.description}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-3">
                {repo.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-muted"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">
          External Contributions, Pull Requests &amp; Issues
        </h2>
        <div className="mt-4">
          {openSourceData.externalContributions.length > 0 ? (
            <ul className="divide-y divide-border rounded-xl border border-border bg-surface">
              {openSourceData.externalContributions.map((item) => (
                <li key={item.link} className="p-5">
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
                    {item.date ? ` · ${item.date}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={GitPullRequest}
              title="No external open-source contributions recorded yet"
              description="External pull requests and resolved issues will be listed here with verifiable links as contributions are made."
            />
          )}
        </div>
      </section>
    </div>
  )
}
