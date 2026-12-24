import { useEffect, useState } from "react"
import { Download, Menu, X } from "lucide-react"
import { site as staticSite } from "../data/site.js"
import { usePortfolio } from "../lib/portfolioContext.jsx"
import { Link, useRouter } from "../lib/router.jsx"

export default function Navbar() {
  const { data } = usePortfolio()
  const site = data?.site || staticSite
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const { path } = useRouter()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Track visible homepage section for active nav indicator
  useEffect(() => {
    if (path !== "/") return undefined
    const ids = site.nav.map((item) => item.sectionId).filter(Boolean)
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (elements.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [path])

  function isActive(item) {
    if (path === "/") {
      return activeSection === item.sectionId
    }
    if (item.sectionId === "projects" && path.startsWith("/projects/")) return true
    if (item.sectionId === "open-source" && path.startsWith("/open-source")) return true
    if (
      item.sectionId === "publications" &&
      (path.startsWith("/publications") || path.startsWith("/journal"))
    ) {
      return true
    }
    return false
  }

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-colors duration-200 ${
        scrolled
          ? "border-border bg-background/88 backdrop-blur-md"
          : "border-transparent bg-background/70 backdrop-blur-sm"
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
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border-strong bg-surface font-mono text-[11px] font-semibold text-silver">
            {site.brandShort}
          </span>
          <span className="font-display">{site.brand}</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-6 lg:flex lg:gap-7">
          {site.nav.map((item) => {
            const active = isActive(item)
            return (
              <li key={item.href}>
                <Link
                  to={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative whitespace-nowrap py-1 text-[13px] font-medium transition-colors hover:text-foreground ${
                    active ? "text-foreground" : "text-muted"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute inset-x-0 -bottom-[2px] h-[1.5px] rounded-full bg-primary"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Desktop resume CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={site.resumePath}
            download="Varun_Choursiya_Resume.pdf"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-border-strong bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            <Download size={13} aria-hidden="true" />
            Resume
          </a>
        </div>

        {/* Mobile / tablet menu button */}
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

      {/* Mobile / tablet menu drawer */}
      {open && (
        <div id="mobile-nav" className="border-t border-border bg-background/95 backdrop-blur-md lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
            {site.nav.map((item) => {
              const active = isActive(item)
              return (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-surface hover:text-foreground ${
                      active ? "bg-surface text-primary" : "text-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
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
