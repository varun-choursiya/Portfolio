import { Briefcase, Calendar, CheckCircle2 } from "lucide-react"
import { experienceData } from "../data/recognition.js"
import { usePortfolio } from "../lib/portfolioContext.jsx"
import SectionHeading from "./SectionHeading.jsx"

export default function Experience() {
  const { data } = usePortfolio()
  const items = data.experience || []
  return (
    <section id="experience" className="scroll-mt-20 border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="07"
          eyebrow="Experience & Recognition"
          title={experienceData.title}
          subtitle={experienceData.subtitle}
        />

        <div className="mt-10 space-y-5">
          {items.map((item) => (
            <article
              key={`${item.organization}-${item.period}`}
              className="rounded-xl border border-border bg-surface p-6 sm:p-8"
            >
              <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-2 text-primary">
                    <Briefcase size={15} aria-hidden="true" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                      {item.type}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-xl font-semibold text-foreground">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary">
                    {item.organization}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 rounded border border-border bg-card px-3 py-1.5 font-mono text-xs text-muted">
                  <Calendar size={13} aria-hidden="true" />
                  <span>{item.period}</span>
                </div>
              </div>

              <p className="mt-5 max-w-prose text-sm leading-relaxed text-muted">
                {item.summary}
              </p>

              {item.highlights?.length > 0 && (
                <ul className="mt-5 space-y-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-foreground/90"
                    >
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
