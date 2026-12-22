import { Github, Linkedin, Mail } from "lucide-react"
import { site } from "../data/site.js"

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
}

export default function SocialLinks({ compact = false }) {
  return (
    <ul className="flex flex-wrap items-center gap-2.5">
      {site.socials.map((social) => {
        const Icon = iconMap[social.icon]
        if (!Icon) return null
        const isExternal = social.href.startsWith("http")
        return (
          <li key={social.label}>
            <a
              href={social.href}
              {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-label={social.label}
              title={social.label}
              className={`flex items-center justify-center rounded-md border border-border bg-surface text-muted transition-colors hover:border-primary/60 hover:text-primary ${
                compact ? "h-9 w-9" : "h-10 w-10"
              }`}
            >
              <Icon size={compact ? 16 : 18} aria-hidden="true" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
