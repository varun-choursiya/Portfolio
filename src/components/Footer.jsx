import { site as staticSite } from "../data/site.js"
import { usePortfolio } from "../lib/portfolioContext.jsx"
import { Link } from "../lib/router.jsx"
import SocialLinks from "./SocialLinks.jsx"

export default function Footer() {
  const { data } = usePortfolio()
  const site = data?.site || staticSite
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Link
              to="/"
              className="font-display text-base font-semibold text-foreground transition-colors hover:text-primary"
            >
              {site.brand}
            </Link>
            <p className="mt-1.5 text-xs text-subtle">{site.footer.tagline}</p>
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className="text-xs text-muted transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <SocialLinks compact />
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-border pt-6 font-mono text-[11px] text-subtle sm:flex-row sm:items-center">
          <p>
            &copy; {year} {site.footer.copyright}
          </p>
          <p>{site.location}</p>
        </div>
      </div>
    </footer>
  )
}
