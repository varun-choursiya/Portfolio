import { useEffect, useState } from "react"
import { Download, Menu, X } from "lucide-react"
import { site } from "../data/site.js"
import { Link, useRouter } from "../lib/router.jsx"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { path, hash } = useRouter()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  function isActive(href) {
    if (href.startsWith("/#")) {
      return path === "/" && hash === href.slice(1)
    }
    return path === href || path.startsWith(`${href}/`)
  }

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-colors ${
        scrolled
          ? "border-border bg-background/90 backdrop-blur-md"
          : "border-transparent bg-background/80 backdrop-blur-sm"
      }`}
    >
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4"
      >
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded border border-primary/40 bg-primary/10 font-mono text-xs font-semibold text-primary">
            {site.brandShort}
          </span>
          <span className="font-display">{site.brand}</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-5 lg:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link
                to={item.href}
                className={`text-xs font-medium tracking-wide transition-colors hover:text-primary ${
                  isActive(item.href) ? "text-primary" : "text-muted"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop resume CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={site.resumePath}
            download="Varun_Choursiya_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            <Download size={13} aria-hidden="true" />
            Resume
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="rounded-md border border-border bg-surface p-2 text-foreground transition-colors hover:border-primary/60 lg:hidden"
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile menu drawer */}
      {open && (
        <div id="mobile-nav" className="border-t border-border bg-background lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-surface hover:text-primary ${
                    isActive(item.href) ? "bg-surface text-primary" : "text-muted"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 border-t border-border pt-3">
              <a
                href={site.resumePath}
                download="Varun_Choursiya_Resume.pdf"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                <Download size={15} aria-hidden="true" />
                Download Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
