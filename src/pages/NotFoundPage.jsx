import { useEffect } from "react"
import { ArrowLeft } from "lucide-react"
import { Link } from "../lib/router.jsx"
import { applySeo } from "../lib/seo.js"

export default function NotFoundPage({ path }) {
  useEffect(() => {
    applySeo({
      title: "Page Not Found — Varun Choursiya",
      description: "The requested page could not be found.",
      path: path || "/404",
    })
  }, [path])

  return (
    <div className="mx-auto max-w-3xl px-6 py-28 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">404</p>
      <h1 className="mt-3 text-3xl font-semibold text-foreground">Page not found</h1>
      <p className="mt-3 text-sm text-muted">
        There is no page at <code className="font-mono text-foreground">{path}</code>.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
      >
        <ArrowLeft size={15} aria-hidden="true" />
        Return Home
      </Link>
    </div>
  )
}
