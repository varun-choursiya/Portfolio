import { useEffect } from "react"
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react"
import { usePortfolio } from "../lib/portfolioContext.jsx"
import { site } from "../data/site.js"
import { Link } from "../lib/router.jsx"
import { applySeo } from "../lib/seo.js"
import CodeBlock from "../components/CodeBlock.jsx"

function renderBlock(block, idx) {
  switch (block.type) {
    case "heading":
      if (block.level === 3) {
        return (
          <h3 key={idx} className="mt-8 text-lg font-semibold text-foreground">
            {block.text}
          </h3>
        )
      }
      return (
        <h2 key={idx} className="mt-10 text-2xl font-semibold text-foreground">
          {block.text}
        </h2>
      )
    case "list":
      return (
        <ul key={idx} className="my-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-muted">
          {(block.items || []).map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )
    case "code":
      return (
        <CodeBlock
          key={idx}
          code={block.code}
          language={block.language}
          filename={block.filename}
        />
      )
    case "callout":
      return (
        <aside
          key={idx}
          className="my-6 rounded-lg border-l-2 border-primary bg-surface px-5 py-4"
        >
          {block.title && (
            <p className="font-mono text-xs uppercase tracking-wider text-primary">
              {block.title}
            </p>
          )}
          <p className="mt-1 text-sm leading-relaxed text-muted">{block.text}</p>
        </aside>
      )
    case "diagram":
      return (
        <figure
          key={idx}
          className="my-6 overflow-hidden rounded-lg border border-border bg-surface p-5"
        >
          <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-foreground/90">
            {block.content}
          </pre>
          {block.caption && (
            <figcaption className="mt-3 border-t border-border pt-2 font-mono text-[11px] text-subtle">
              {block.caption}
            </figcaption>
          )}
        </figure>
      )
    default:
      return (
        <p key={idx} className="my-4 text-[15px] leading-[1.8] text-muted sm:text-base">
          {block.text}
        </p>
      )
  }
}

export default function ArticleDetailPage({ slug }) {
  const { data } = usePortfolio()
  const article = (data.publications || []).find((a) => a.slug === slug) ?? null

  useEffect(() => {
    if (article) {
      applySeo({
        title: `${article.title} — Publications | Varun Choursiya`,
        description: article.description,
        path: `/publications/${article.slug}`,
        type: "article",
        breadcrumbs: [
          { name: "Home", url: `${site.domain}/` },
          { name: "Publications", url: `${site.domain}/publications` },
          { name: article.title, url: `${site.domain}/publications/${article.slug}` },
        ],
      })
    } else {
      applySeo({
        title: "Publication Not Found — Varun Choursiya",
        description: "The requested publication could not be found.",
        path: `/publications/${slug}`,
      })
    }
  }, [article, slug])

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24">
        <h1 className="text-2xl font-semibold text-foreground">Publication not found</h1>
        <p className="mt-2 text-sm text-muted">
          No publication matches &ldquo;{slug}&rdquo;.
        </p>
        <Link
          to="/publications"
          className="mt-6 inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-foreground hover:border-primary/60 hover:text-primary"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Back to Publications
        </Link>
      </div>
    )
  }

  const allProjects = [...(data.projects || []), ...(data.archivedProjects || [])]
  const related = (article.relatedProjects || [])
    .map((pSlug) => allProjects.find((p) => p.slug === pSlug))
    .filter(Boolean)

  return (
    <article className="mx-auto max-w-3xl px-6 py-14 sm:py-20">
      <Link
        to="/publications"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-primary"
      >
        <ArrowLeft size={13} aria-hidden="true" />
        Back to Publications
      </Link>

      <header className="mt-8 border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-subtle">
          <span className="text-primary">{article.category}</span>
          {article.date && <span>· {article.date}</span>}
          {article.readingTime && <span>· {article.readingTime}</span>}
        </div>
        <h1 className="mt-4 text-balance text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          {article.description}
        </p>
        {article.tags?.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-border bg-card px-2 py-0.5 font-mono text-[11px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {article.coverImage && (
        <div className="mt-8 overflow-hidden rounded-xl border border-border">
          <img
            src={article.coverImage}
            alt={article.title}
            className="h-auto w-full object-cover"
          />
        </div>
      )}

      <div className="mt-8 max-w-prose">
        {article.externalUrl ? (
          <div className="rounded-xl border border-border bg-surface p-6">
            <p className="text-sm leading-relaxed text-muted">
              This article is originally published on{" "}
              <strong className="text-foreground">
                {article.publication || article.platform || "Hashnode"}
              </strong>
              . To avoid duplicate copies, please read the full article at its original source.
            </p>
            <a
              href={article.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-ink transition-colors hover:bg-primary-hover"
            >
              Read Article on {article.platform || "Hashnode"}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        ) : (
          (article.content || []).map((block, idx) => renderBlock(block, idx))
        )}
      </div>

      {(related.length > 0 || article.githubLinks?.length > 0) && (
        <footer className="mt-14 space-y-6 border-t border-border pt-8">
          {related.length > 0 && (
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">
                Related Projects
              </h2>
              <ul className="mt-3 flex flex-wrap gap-3">
                {related.map((project) => (
                  <li key={project.slug}>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground hover:border-primary/60 hover:text-primary"
                    >
                      {project.title}
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {article.githubLinks?.length > 0 && (
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">
                GitHub References
              </h2>
              <ul className="mt-3 space-y-2">
                {article.githubLinks.map((ref) => (
                  <li key={ref.url}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-primary hover:underline"
                    >
                      <Github size={13} aria-hidden="true" />
                      {ref.label || ref.url}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </footer>
      )}
    </article>
  )
}
