import { Github, Linkedin, Mail, Phone } from "lucide-react"
import { content } from "../data/content.js"

// Maps the `icon` string from content.js to an actual icon element.
function Icon({ name }) {
  const size = 18
  switch (name) {
    case "github":
      return <Github size={size} aria-hidden="true" />
    case "linkedin":
      return <Linkedin size={size} aria-hidden="true" />
    case "mail":
      return <Mail size={size} aria-hidden="true" />
    case "phone":
      return <Phone size={size} aria-hidden="true" />
    default:
      return null
  }
}

export default function SocialLinks() {
  return (
    <ul className="flex flex-wrap items-center gap-3">
      {content.socials.map((social) => (
        <li key={social.label}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener"
            aria-label={social.label}
            title={social.label}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted transition-all duration-300 hover:border-primary hover:bg-primary/10 hover:text-primary hover:scale-105"
          >
            <Icon name={social.icon} />
          </a>
        </li>
      ))}
    </ul>
  )
}
