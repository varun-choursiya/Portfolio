import { GraduationCap, Award, BookOpen, Calendar, MapPin, CheckCircle2 } from "lucide-react"
import { content } from "../data/content.js"
import SectionHeading from "./SectionHeading.jsx"

export default function Education() {
  const { education } = content

  if (!education) return null

  return (
    <section id="education" className="scroll-mt-24 border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={education.eyebrow}
          title={education.title}
          subtitle="Academic qualifications, CGPA benchmarks, and core Computer Science coursework."
        />

        <div className="mt-14 max-w-3xl mx-auto">
          <div className="relative rounded-3xl border border-border bg-surface p-8 shadow-2xl overflow-hidden">
            {/* Background Icon Watermark */}
            <div className="absolute top-0 right-0 p-6 text-primary/10 pointer-events-none">
              <GraduationCap size={120} />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/80 pb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
                  <GraduationCap size={14} /> Bachelor of Technology (B.Tech)
                </span>
                <h3 className="mt-3 text-2xl font-extrabold text-foreground">
                  {education.degree}
                </h3>
                <p className="mt-1 text-base font-semibold text-primary">
                  {education.institution}
                </p>
              </div>

              <div className="shrink-0 flex sm:flex-col items-end justify-between gap-2">
                <span className="rounded-full bg-primary px-4 py-1.5 text-sm font-extrabold text-foreground shadow-md shadow-primary/20">
                  CGPA: {education.cgpa}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted">
                  <Calendar size={13} /> {education.duration}
                </span>
              </div>
            </div>

            {education.summary && (
              <p className="mt-6 text-sm leading-relaxed text-muted">
                {education.summary}
              </p>
            )}

            {/* Coursework list */}
            {education.coursework && (
              <div className="mt-6 pt-6 border-t border-border/60">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted flex items-center gap-2 mb-3">
                  <BookOpen size={14} className="text-primary" /> Key Specialized Coursework
                </h4>
                <div className="flex flex-wrap gap-2">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50"
                    >
                      <CheckCircle2 size={13} className="text-primary" />
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
