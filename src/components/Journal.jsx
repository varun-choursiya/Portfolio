import { useState } from "react"
import { ArrowRight, BookOpen } from "lucide-react"
import { journalCategories, journalData } from "../data/journal.js"
import { Link } from "../lib/router.jsx"
import EmptyState from "./EmptyState.jsx"
import SectionHeading from "./SectionHeading.jsx"

export default function Journal() {
  const [category, setCategory] = useState("All")

  const filtered =
    category === "All"
      ? journalData.articles
      : journalData.articles.filter((article) => article.category === category)

  return (
    <section id="journal" className="scroll-mt-20 border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="05"
          eyebrow={journalData.eyebrow}
          title={journalData.title}
          subtitle={journalData.subtitle}
          action={
            <Link
              to="/journal"
              className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              Open archive
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          }
        />

        {/* Category filters */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter articles by category"
        >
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

        <div className="mt-8">
          {filtered.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((article) => (
                <article
                  key={article.slug}
                  className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors hover:border-primary/50"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-subtle">
                      <span className="text-primary">{article.category}</span>
                      <span>
                        {article.date}
                        {article.readingTime ? ` · ${article.readingTime}` : ""}
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-foreground">
                      <Link
                        to={`/journal/${article.slug}`}
                        className="transition-colors hover:text-primary"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {article.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {(article.tags || []).slice(0, 3).map((tag) => (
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
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary hover:text-primary-hover"
                    >
                      Read
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={BookOpen}
              title={
                category === "All"
                  ? "Engineering Journal is ready for its first entry"
                  : `No articles in "${category}" yet`
              }
              description="Technical breakdowns, code snippets, and architecture notes will be published here as drafts are completed."
            >
              {journalData.upcomingDraftTopics.length > 0 && (
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                    Planned Draft Topics
                  </p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {journalData.upcomingDraftTopics.map((topic) => (
                      <li
                        key={topic}
                        className="rounded-lg border border-border bg-card px-3.5 py-2.5 text-xs leading-relaxed text-muted"
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </EmptyState>
          )}
        </div>
      </div>
    </section>
  )
}
