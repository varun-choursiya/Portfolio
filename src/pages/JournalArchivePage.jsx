import { useEffect, useState } from "react"
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Clock, Layers, Search } from "lucide-react"
import {
  matchesPublicationCategory,
  publicationCategories,
  publicationsData,
} from "../data/journal.js"
import { usePortfolio } from "../lib/portfolioContext.jsx"
import { site } from "../data/site.js"
import { Link } from "../lib/router.jsx"
import { applySeo } from "../lib/seo.js"
import EmptyState from "../components/EmptyState.jsx"
import PublicationCover from "../components/PublicationCover.jsx"

export default function JournalArchivePage() {
  const { data } = usePortfolio()
  const [category, setCategory] = useState("All")
  const [query, setQuery] = useState("")
  const articles = data.publications || []
  const seriesList = data.publicationSeries || []

  useEffect(() => {
    applySeo({
      title: "Publications — Beyond The Model | Varun Choursiya",
      description:
        "Published technical articles and series from Varun Choursiya on Beyond The Model (Hashnode), covering machine learning in practice, Python, and MLOps.",
      path: "/publications",
      breadcrumbs: [
        { name: "Home", url: `${site.domain}/` },
        { name: "Publications", url: `${site.domain}/publications` },
      ],
    })
  }, [])

  const q = query.trim().toLowerCase()
  const filtered = articles.filter((article) => {
    const matchesCat = matchesPublicationCategory(article, category)
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      (article.summary || article.description || "").toLowerCase().includes(q) ||
      (article.series || "").toLowerCase().includes(q) ||
      (article.tags || []).some((t) => t.toLowerCase().includes(q))
    return matchesCat && matchesQuery
  })

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <Link
        to="/#publications"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-primary"
      >
        <ArrowLeft size={13} aria-hidden="true" />
        Back to Home
      </Link>

      <header className="mt-8 border-b border-border pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
          {publicationsData.eyebrow} · {publicationsData.publication?.name}
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
          {publicationsData.title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {publicationsData.subtitle}
        </p>

        {publicationsData.publication?.url && (
          <a
            href={publicationsData.publication.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            Visit {publicationsData.publication.name} on {publicationsData.publication.platform}
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        )}

        <div className="relative mt-6 w-full sm:max-w-xs">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-subtle"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles, series, or tags..."
            aria-label="Search publications"
            className="w-full rounded-md border border-border-strong bg-surface py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-subtle focus:border-primary focus:outline-none"
          />
        </div>

        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {["All", ...publicationCategories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                category === cat
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <div className="mt-10 space-y-6">
        {filtered.length > 0 ? (
          filtered.map((article) => {
            const isExternal = Boolean(article.externalUrl)
            return (
              <article
                key={article.slug}
                className="group overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-primary/50 md:grid md:grid-cols-12"
              >
                <div className="md:col-span-5">
                  {isExternal ? (
                    <a
                      href={article.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full"
                    >
                      <PublicationCover article={article} />
                    </a>
                  ) : (
                    <Link to={`/publications/${article.slug}`} className="block h-full">
                      <PublicationCover article={article} />
                    </Link>
                  )}
                </div>

                <div className="flex flex-col justify-between p-6 md:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span className="text-primary">{article.publication}</span>
                      {article.series && (
                        <>
                          <span className="text-border-strong">/</span>
                          <span className="inline-flex items-center gap-1 text-silver">
                            <Layers size={11} aria-hidden="true" />
                            {article.series}
                          </span>
                        </>
                      )}
                      {article.part && (
                        <span className="rounded border border-primary/40 bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                          Part {article.part}
                          {article.totalParts ? ` of ${article.totalParts}` : ""}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-3 text-xl font-semibold text-foreground transition-colors group-hover:text-primary">
                      {isExternal ? (
                        <a
                          href={article.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {article.title}
                        </a>
                      ) : (
                        <Link to={`/publications/${article.slug}`}>{article.title}</Link>
                      )}
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {article.summary || article.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-[11px] text-subtle">
                      <time dateTime={article.isoDate || undefined}>
                        {article.dateLabel || article.date}
                      </time>
                      {article.readingTime && (
                        <span className="inline-flex items-center gap-1">
                          <Clock size={12} aria-hidden="true" />
                          {article.readingTime}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {(article.tags || []).map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-border bg-card px-2 py-0.5 font-mono text-[10.5px] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {isExternal ? (
                      <a
                        href={article.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-ink transition-colors hover:bg-primary-hover"
                      >
                        Read Article
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        to={`/publications/${article.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-hover"
                      >
                        Read Article
                        <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            )
          })
        ) : (
          <EmptyState
            icon={BookOpen}
            title="No published articles match this filter yet"
            description="Original articles published on Beyond The Model (Hashnode) will appear here."
          />
        )}
      </div>

      {/* Series Directory */}
      {seriesList.length > 0 && (
        <section className="mt-14 border-t border-border pt-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">
            Series
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {seriesList.map((s) => (
              <a
                key={s.slug}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl border border-border bg-surface p-5 transition-colors hover:border-primary/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-primary">{s.publication}</span>
                  <ArrowUpRight size={14} className="text-subtle group-hover:text-primary" aria-hidden="true" />
                </div>
                <h3 className="mt-1.5 text-base font-semibold text-foreground group-hover:text-primary">
                  {s.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{s.description}</p>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
