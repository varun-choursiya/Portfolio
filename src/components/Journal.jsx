import { useState } from "react"
import { ArrowRight, ArrowUpRight, BookOpen, Clock, Layers } from "lucide-react"
import {
  matchesPublicationCategory,
  publicationCategories,
  publicationsData,
} from "../data/journal.js"
import { usePortfolio } from "../lib/portfolioContext.jsx"
import { Link } from "../lib/router.jsx"
import EmptyState from "./EmptyState.jsx"
import PublicationCover from "./PublicationCover.jsx"
import SectionHeading from "./SectionHeading.jsx"

export default function Journal() {
  const { data } = usePortfolio()
  const [category, setCategory] = useState("All")

  const articles = data.publications || []
  const seriesList = data.publicationSeries || []
  const filtered = articles.filter((article) =>
    matchesPublicationCategory(article, category)
  )

  return (
    <section id="publications" className="scroll-mt-20 border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="05"
          eyebrow={publicationsData.eyebrow}
          title={publicationsData.title}
          subtitle={publicationsData.subtitle}
          action={
            <div className="flex flex-wrap items-center gap-2.5">
              {publicationsData.publication?.url && (
                <a
                  href={publicationsData.publication.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
                >
                  {publicationsData.publication.name}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              )}
              <Link
                to="/publications"
                className="inline-flex items-center gap-1.5 rounded-md border border-border px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                All publications
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          }
        />

        {/* Category filters */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter publications by category"
        >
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

        {/* Articles */}
        <div className="mt-8">
          {filtered.length > 0 ? (
            <div className="grid gap-6 lg:grid-cols-2">
              {filtered.map((article) => {
                const isExternal = Boolean(article.externalUrl)
                return (
                  <article
                    key={article.slug}
                    className={`group flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-primary/50 ${
                      filtered.length === 1 ? "lg:col-span-2 lg:grid lg:grid-cols-12" : ""
                    }`}
                  >
                    <div className={filtered.length === 1 ? "lg:col-span-5" : ""}>
                      {isExternal ? (
                        <a
                          href={article.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block h-full"
                          aria-label={`Read ${article.title} on ${article.platform || "Hashnode"}`}
                        >
                          <PublicationCover article={article} />
                        </a>
                      ) : (
                        <Link to={`/publications/${article.slug}`} className="block h-full">
                          <PublicationCover article={article} />
                        </Link>
                      )}
                    </div>

                    <div
                      className={`flex flex-col justify-between p-6 sm:p-7 ${
                        filtered.length === 1 ? "lg:col-span-7" : ""
                      }`}
                    >
                      <div>
                        {/* Meta header: Publication / Series / Part */}
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                          <span className="text-primary">{article.publication}</span>
                          {article.series && (
                            <>
                              <span className="text-border-strong" aria-hidden="true">/</span>
                              {article.seriesUrl ? (
                                <a
                                  href={article.seriesUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-silver transition-colors hover:text-primary"
                                >
                                  <Layers size={11} aria-hidden="true" />
                                  {article.series}
                                </a>
                              ) : (
                                <span className="text-silver">{article.series}</span>
                              )}
                            </>
                          )}
                          {article.part && (
                            <span className="rounded border border-primary/40 bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                              Part {article.part}
                              {article.totalParts ? ` of ${article.totalParts}` : ""}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3 text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-[22px]">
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
                        </h3>

                        <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted">
                          {article.summary || article.description}
                        </p>

                        {/* Date & Reading Time */}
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
                          <span>Originally published on {article.platform || "Hashnode"}</span>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {(article.tags || []).slice(0, 4).map((tag) => (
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
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-ink transition-colors hover:bg-primary-hover"
                          >
                            Read Article
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            to={`/publications/${article.slug}`}
                            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary hover:text-primary-hover"
                          >
                            Read Article
                            <ArrowRight size={13} aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <EmptyState
              icon={BookOpen}
              title={`No publications in "${category}" yet`}
              description="Articles published on Beyond The Model (Hashnode) will appear here under their matching category."
            />
          )}
        </div>

        {/* Series overview (supports adding future series effortlessly) */}
        {seriesList.length > 0 && (
          <div className="mt-10 border-t border-border pt-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
              Active Series
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {seriesList.map((s) => (
                <a
                  key={s.slug}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-xl border border-border bg-surface/60 p-5 transition-colors hover:border-primary/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-primary">{s.publication}</span>
                    <ArrowUpRight
                      size={14}
                      className="text-subtle transition-colors group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                    {s.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {s.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
