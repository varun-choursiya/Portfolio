import { Award, Database, BarChart2, Trophy, CheckCircle, Sparkles } from "lucide-react"
import { content } from "../data/content.js"
import SectionHeading from "./SectionHeading.jsx"

const icons = {
  award: Award,
  database: Database,
  barChart: BarChart2,
  trophy: Trophy,
  checkCircle: CheckCircle,
  sparkles: Sparkles,
}

export default function Certifications() {
  const { certifications } = content

  if (!certifications) return null

  return (
    <section id="certifications" className="scroll-mt-24 border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={certifications.eyebrow}
          title={certifications.title}
          subtitle={certifications.subtitle}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.items.map((item) => {
            const Icon = icons[item.icon] ?? Award
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-card text-primary transition-colors group-hover:bg-primary group-hover:text-foreground">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary">
                    {item.category}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-primary">{item.issuer}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
