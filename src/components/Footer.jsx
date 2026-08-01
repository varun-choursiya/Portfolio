import { content } from "../data/content.js"
import SocialLinks from "./SocialLinks.jsx"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <a href="#home" className="text-xl font-extrabold tracking-tight text-primary">
          {content.brand}
        </a>

        <ul className="flex flex-wrap items-center justify-center gap-6">
          {content.nav.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="text-sm text-muted transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <SocialLinks />
      </div>

      <p className="mt-8 text-center text-xs text-muted">
        &copy; {year} {content.footer.text}
      </p>
    </footer>
  )
}
