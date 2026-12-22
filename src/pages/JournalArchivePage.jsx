import { useEffect, useState } from "react"
import { ArrowLeft, ArrowRight, BookOpen, Search } from "lucide-react"
import { journalCategories, journalData } from "../data/journal.js"
import { Link } from "../lib/router.jsx"
import EmptyState from "../components/EmptyState.jsx"

export default function JournalArchivePage() {
  const [category, setCategory] = useState("All")
  const [query, setQuery] = useState("")

  useEffect(() => {
    document.title = "Engineering Journal — Varun Choursiya"
  }, [])

  const q = query.trim().toLowerCase()
  const filtered = journalData.articles.filter((article) => {
    const matchesCat = category === "All" || article.category === category
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.description.toLowerCase().includes(q) ||
      (article.tags || []).some((t) => t.toLowerCase().includes(q))
    return matchesCat && matchesQuery
  })

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <Link
        to="/#journal"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-primary"
      >
        <ArrowLeft size={13} aria-hidden="true" />
        Back to Home
      </Link>

      <header className="mt-8 border-b border-border pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
          Engineering Journal
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
          Technical Writing Archive
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {journalData.subtitle}
        </p>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-subtle"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles or tags..."
              aria-label="Search journal articles"
              className="w-full rounded-md border border-border-strong bg-surface py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-subtle focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {["All", ...journalCategories].map((cat) => (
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

      <div className="mt-10">
        {filtered.length > 0 ? (
          <ul className="divide-y divide-border rounded-xl border border-border bg-surface">
            {filtered.map((article) => (
              <li key={article.slug} className="p-6 transition-colors hover:bg-card/50">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-subtle">
                  <span className="text-primary">{article.category}</span>
                  <span>
                    {article.date}
                    {article.readingTime ? ` · ${article.readingTime}` : ""}
                  </span>
                </div>
                <h2 className="mt-2 text-xl font-semibold text-foreground">
                  <Link
                    to={`/journal/${article.slug}`}
                    className="transition-colors hover:text-primary"
                  >
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">
                  {article.description}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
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
                  <Link
                    to={`/journal/${article.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-hover"
                  >
                    Read article
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            icon={BookOpen}
            title="No published articles match this filter yet"
            description="Technical articles and implementation breakdowns will appear here once published."
          />
        )}
      </div>
    </div>
  )
}
