import { Briefcase, Trophy, Award, Sparkles, CheckCircle2, Calendar, MapPin } from "lucide-react"
import { content } from "../data/content.js"
import SectionHeading from "./SectionHeading.jsx"

export default function Experience() {
  const { experience } = content

  if (!experience || !experience.items) return null

  return (
    <section id="experience" className="scroll-mt-24 border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={experience.eyebrow}
          title={experience.title}
          subtitle={experience.subtitle}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {experience.items.map((item, idx) => (
            <div
              key={idx}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/5"
            >
              <div>
                {/* Type Badge */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {item.type === "Hackathon Finalist" && <Trophy size={13} />}
                    {item.type === "Certification" && <Award size={13} />}
                    {item.type === "Project Lead" && <Briefcase size={13} />}
                    {item.type === "Open Source / Data Science" && <Sparkles size={13} />}
                    {item.type}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-muted">
                    <Calendar size={12} />
                    {item.duration}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                  {item.role}
                </h3>
                <p className="mt-1 text-xs font-semibold text-primary">{item.organization}</p>

                <p className="mt-3 text-xs leading-relaxed text-muted">{item.description}</p>
              </div>

              {item.highlights && (
                <ul className="mt-5 space-y-1.5 pt-4 border-t border-border/60">
                  {item.highlights.map((h, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-1.5 text-[11px] text-foreground/80">
                      <CheckCircle2 size={12} className="mt-0.5 shrink-0 text-primary" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
