import { Calendar, GraduationCap } from "lucide-react"
import { usePortfolio } from "../lib/portfolioContext.jsx"
import SectionHeading from "./SectionHeading.jsx"

export default function Education() {
  const { data } = usePortfolio()
  const education = data.education

  return (
    <section id="education" className="scroll-mt-20 border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={education.eyebrow}
          title={education.title}
        />

        <div className="mt-10 rounded-xl border border-border bg-surface p-6 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-primary">
                <GraduationCap size={16} aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                  Undergraduate Degree
                </span>
              </div>
              <h3 className="mt-2.5 text-xl font-semibold text-foreground sm:text-2xl">
                {education.degree}
              </h3>
              <p className="mt-1 text-sm font-medium text-muted">
                {education.institution}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
              <span className="rounded border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-xs font-semibold text-primary">
                CGPA {education.cgpa}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-subtle">
                <Calendar size={12} aria-hidden="true" />
                {education.duration}
              </span>
            </div>
          </div>

          <p className="mt-5 max-w-prose text-sm leading-relaxed text-muted">
            {education.summary}
          </p>

          <div className="mt-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
              Relevant Coursework
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {education.coursework.map((course) => (
                <li
                  key={course}
                  className="rounded border border-border bg-card px-2.5 py-1 font-mono text-xs text-foreground/90"
                >
                  {course}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
