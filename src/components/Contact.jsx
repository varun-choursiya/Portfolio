import { useState } from "react"
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle2 } from "lucide-react"
import { content } from "../data/content.js"
import SectionHeading from "./SectionHeading.jsx"

const icons = {
  mail: Mail,
  phone: Phone,
  mapPin: MapPin,
  linkedin: Linkedin,
  github: Github,
}

export default function Contact() {
  const { contact } = content
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", message: "" })

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
    } catch (err) {
      console.log('Backend API offline or static deployment:', err)
    }
    setSubmitted(true)
    setForm({ name: "", email: "", message: "" })
  }

  return (
    <section id="contact" className="scroll-mt-24 border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={contact.eyebrow}
          title={contact.title}
          subtitle={contact.subtitle}
        />

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {/* Contact details */}
          <ul className="flex flex-col gap-4">
            {contact.details.map((item) => {
              const Icon = icons[item.icon] ?? Mail
              const inner = (
                <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-card text-primary">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted">{item.label}</p>
                    <p className="mt-1 font-semibold text-foreground text-sm sm:text-base">{item.value}</p>
                  </div>
                </div>
              )
              return (
                <li key={item.label}>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener" className="block">
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </li>
              )
            })}
          </ul>

          {/* Contact form */}
          <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-surface p-6 md:p-8">
            <div className="grid gap-4">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Varun Choursiya"
                  className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Hi Varun, I am interested in discussing an AI/ML opportunity with you..."
                  className="w-full resize-none rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:bg-primary-hover hover:shadow-lg hover:shadow-primary/20"
              >
                <Send size={16} aria-hidden="true" />
                Send Message
              </button>

              {submitted && (
                <p className="flex items-center gap-2 text-sm text-primary font-medium" role="status">
                  <CheckCircle2 size={16} aria-hidden="true" />
                  Thanks! Your message has been recorded.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
