import { useEffect } from "react"
import { ArrowLeft, ArrowUpRight, BookMarked, GitPullRequest, Github, Package, Users } from "lucide-react"
import { openSourceData } from "../data/opensource.js"
import { usePortfolio } from "../lib/portfolioContext.jsx"
import { site } from "../data/site.js"
import { Link } from "../lib/router.jsx"
import { applySeo } from "../lib/seo.js"

const categoryIcons = {
  packages: Package,
  "accepted-prs": GitPullRequest,
  docs: BookMarked,
  community: Users,
}

export default function OpenSourcePage() {
  const { data } = usePortfolio()
  const repos = data.openSourceRepos || []
  const categories = data.openSourceCategories || []
  const profileUrl = data.site.githubUrl || openSourceData.profileUrl
  const username = data.site.githubUsername || openSourceData.username
  useEffect(() => {
    applySeo({
      title: "Open Source — Varun Choursiya",
      description:
        "Public GitHub repositories, Python projects, and ecosystem contributions by Varun Choursiya.",
      path: "/open-source",
      breadcrumbs: [
        { name: "Home", url: `${site.domain}/` },
        { name: "Open Source", url: `${site.domain}/open-source` },
      ],
    })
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
          {openSourceData.eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
          {openSourceData.title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {openSourceData.subtitle}
        </p>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
        >
          <Github size={16} aria-hidden="true" />
          github.com/{username}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </header>

      <section className="mt-10">
        <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">
          My Open-Source Projects
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {repos.map((repo) => (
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
                <p className="mt-2 text-xs leading-relaxed text-muted">{repo.description}</p>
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

      <section className="mt-12 grid gap-4 sm:grid-cols-2">
        {categories.map((cat) => {
          const Icon = categoryIcons[cat.id] || GitPullRequest
          return (
            <div
              key={cat.id}
              className="rounded-xl border border-dashed border-border-strong bg-surface/60 p-6"
            >
              <div className="flex items-center gap-2.5 text-primary">
                <Icon size={16} aria-hidden="true" />
                <h2 className="text-base font-semibold text-foreground">{cat.title}</h2>
              </div>
              {cat.items.length > 0 ? (
                <ul className="mt-4 space-y-3">
                  {cat.items.map((item) => (
                    <li key={item.link} className="text-sm">
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-foreground hover:text-primary"
                      >
                        {item.title}
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-muted">{cat.emptyText}</p>
              )}
            </div>
          )
        })}
      </section>
    </div>
  )
}
