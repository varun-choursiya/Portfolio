import { useState } from "react"
import { Menu, X, Download } from "lucide-react"
import { content } from "../data/content.js"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="relative z-20">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        {/* Brand Logo with generous right margin for spacing */}
        <a href="#home" className="text-2xl font-extrabold tracking-tight text-primary mr-8 lg:mr-16 shrink-0">
          {content.brand}
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 lg:gap-8 lg:flex mr-auto">
          {content.nav.map((item, index) => (
            <li key={item.label}>
              <a
                href={item.href}
                className={`text-sm transition-colors hover:text-primary ${
                  index === 0 ? "text-primary font-semibold" : "text-muted"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/Varun_Choursiya_Resume.pdf"
            download="Varun_Choursiya_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-5 py-2 text-xs font-semibold text-foreground transition-all duration-300 hover:border-primary hover:text-primary"
          >
            <Download size={14} />
            Download CV
          </a>
          <a
            href={content.headerCta.href}
            className="rounded-full bg-primary px-5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-primary-hover shadow-md shadow-primary/20"
          >
            {content.headerCta.label}
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="text-foreground md:hidden"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="mx-auto max-w-6xl px-6 pb-6 md:hidden">
          <ul className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-6">
            {content.nav.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-sm text-muted transition-colors hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2 flex flex-col gap-2">
              <a
                href="/Varun_Choursiya_Resume.pdf"
                download="Varun_Choursiya_Resume.pdf"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-2.5 text-sm font-semibold text-foreground"
              >
                <Download size={16} />
                Download CV
              </a>
              <a
                href={content.headerCta.href}
                onClick={() => setOpen(false)}
                className="inline-block text-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-primary-hover"
              >
                {content.headerCta.label}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
