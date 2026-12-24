import { useState } from "react"
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react"
import { usePortfolio } from "../lib/portfolioContext.jsx"
import DataParticlesBackground from "./DataParticlesBackground.jsx"
import SectionHeading from "./SectionHeading.jsx"

const iconMap = {
  mail: Mail,
  mapPin: MapPin,
  linkedin: Linkedin,
  github: Github,
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || "/api/contact"

function buildMailtoHref(targetEmail, name, email, message) {
  const subject = encodeURIComponent(
    name ? `Portfolio Inquiry from ${name}` : "Portfolio Inquiry"
  )
  const body = encodeURIComponent(
    [
      message || "Hi Varun,",
      "",
      name ? `— ${name}` : "",
      email ? `Reply to: ${email}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  )
  return `mailto:${targetEmail}?subject=${subject}&body=${body}`
}

export default function Contact() {
  const { data } = usePortfolio()
  const site = data.site
  const { contact } = site
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("idle") // idle | loading | success | unavailable | error
  const [feedback, setFeedback] = useState("")

  function validate(values) {
    const next = {}
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters)."
    }
    if (!values.email.trim() || !EMAIL_RE.test(values.email.trim())) {
      next.email = "Please enter a valid email address."
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = "Please enter a message of at least 10 characters."
    }
    return next
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
    if (status !== "idle") {
      setStatus("idle")
      setFeedback("")
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()

    // Honeypot check — silently ignore automated bot submissions
    if (form.website.trim() !== "") {
      setStatus("success")
      setFeedback("Thanks! Your submission has been received.")
      setForm({ name: "", email: "", message: "", website: "" })
      return
    }

    const validation = validate(form)
    if (Object.keys(validation).length > 0) {
      setErrors(validation)
      setStatus("error")
      setFeedback("Please fix the highlighted fields before sending.")
      return
    }

    setErrors({})
    setStatus("loading")
    setFeedback("")

    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          website: form.website,
        }),
      })

      let data = null
      try {
        data = await res.json()
      } catch {
        data = null
      }

      if (!res.ok) {
        setStatus("error")
        setFeedback(
          data?.error ||
            "The contact endpoint returned an error. Please email me directly using the fallback button below."
        )
        return
      }

      const delivered =
        data?.delivered === true ||
        (CONTACT_ENDPOINT !== "/api/contact" &&
          (data?.ok === true || data?.success === true || res.ok))

      if (delivered) {
        setStatus("success")
        setFeedback(data?.message || "Your message has been delivered. I'll reply soon.")
        setForm({ name: "", email: "", message: "", website: "" })
      } else {
        setStatus("unavailable")
        setFeedback(
          data?.message ||
            "Automated email delivery is not configured on this server yet. Please click below to send your message directly from your email client."
        )
      }
    } catch {
      setStatus("unavailable")
      setFeedback(
        "Unable to reach the contact API from this environment. Please use the email client fallback below to contact me directly."
      )
    }
  }

  const mailtoFallback = buildMailtoHref(
    site.email,
    form.name.trim(),
    form.email.trim(),
    form.message.trim()
  )

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden py-20 md:py-24">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <DataParticlesBackground
          className="absolute inset-0 h-full w-full opacity-70"
          variant="subtle"
          interactive={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <SectionHeading
          index="08"
          eyebrow={contact.eyebrow}
          title={contact.title}
          subtitle={contact.subtitle}
        />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <ul className="min-w-0 space-y-3 lg:col-span-5">
            {contact.details.map((item) => {
              const Icon = iconMap[item.icon] || Mail
              const isExternal = item.href?.startsWith("http")
              const inner = (
                <div className="flex min-w-0 items-center gap-4 overflow-hidden rounded-xl border border-border bg-surface/90 p-4 backdrop-blur-sm transition-colors hover:border-primary/50 sm:p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-card text-primary">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                      {item.label}
                    </p>
                    <p className="mt-1 truncate text-sm font-medium text-foreground">
                      {item.value}
                    </p>
                  </div>
                </div>
              )
              return (
                <li key={item.label} className="min-w-0">
                  {item.href ? (
                    <a
                      href={item.href}
                      {...(isExternal
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="block min-w-0"
                    >
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </li>
              )
            })}
          </ul>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="w-full min-w-0 rounded-xl border border-border bg-surface/90 p-5 backdrop-blur-sm sm:p-8 lg:col-span-7"
          >
            {/* Honeypot spam protection field — hidden from humans & assistive tech */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange}
              />
            </div>

            <div className="grid gap-5">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-foreground">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  placeholder="Your name"
                  className="w-full rounded-md border border-border-strong bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle focus:border-primary focus:outline-none"
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 text-xs text-amber">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-foreground">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  placeholder="you@example.com"
                  className="w-full rounded-md border border-border-strong bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle focus:border-primary focus:outline-none"
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 text-xs text-amber">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-foreground">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  placeholder="Share context about the role, project, or collaboration..."
                  className="w-full resize-y rounded-md border border-border-strong bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle focus:border-primary focus:outline-none"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-amber">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-ink transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={15} aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>

                <a
                  href={mailtoFallback}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-border-strong bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary sm:w-auto"
                >
                  <Mail size={15} aria-hidden="true" />
                  Open in Email Client
                </a>
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-lg border border-primary/40 bg-primary/10 p-3.5 text-xs leading-relaxed text-primary"
                >
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              {(status === "unavailable" || status === "error") && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-amber/40 bg-amber/10 p-3.5 text-xs leading-relaxed text-foreground"
                >
                  <AlertCircle size={16} className="mt-0.5 shrink-0 text-amber" aria-hidden="true" />
                  <div className="min-w-0 flex-1 break-words">
                    <p>{feedback}</p>
                    <a
                      href={mailtoFallback}
                      className="mt-2 inline-flex items-center gap-1 break-all font-mono text-[11px] font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
                    >
                      Send via mailto:{site.email}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
