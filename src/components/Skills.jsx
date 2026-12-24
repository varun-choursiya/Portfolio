import { BarChart2, Code2, Cpu, Server } from "lucide-react"
import { proficiencyLegend, skillsData } from "../data/skills.js"
import { usePortfolio } from "../lib/portfolioContext.jsx"
import SectionHeading from "./SectionHeading.jsx"

const icons = {
  code: Code2,
  cpu: Cpu,
  server: Server,
  barChart: BarChart2,
}

const levelTone = {
  Core: "border-primary/40 bg-primary/10 text-primary",
  "Working Knowledge": "border-border-strong bg-card text-silver",
  Foundational: "border-border bg-background/60 text-subtle",
}

export default function Skills() {
  const { data } = usePortfolio()
  const categories = data.skillsCategories || []
  return (
    <section id="skills" className="scroll-mt-20 border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          eyebrow={skillsData.eyebrow}
          title={skillsData.title}
          subtitle={skillsData.subtitle}
        />

        {/* Compact honest proficiency legend */}
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-xs text-muted">
          {proficiencyLegend.map((entry) => (
            <li key={entry.level} className="flex items-center gap-2">
              <span
                className={`rounded border px-2 py-0.5 font-mono text-[10px] font-medium ${
                  levelTone[entry.level] || "border-border bg-card text-muted"
                }`}
              >
                {entry.level}
              </span>
              <span>{entry.description}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {categories.map((category) => {
            const Icon = icons[category.icon] || Code2
            return (
              <div
                key={category.id}
                className="flex flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-border-strong"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-card text-primary">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">
                      {category.title}
                    </h3>
                    <p className="text-xs text-muted">{category.description}</p>
                  </div>
                </div>

                <ul className="mt-5 divide-y divide-border/80 border-t border-border">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-4 py-2.5"
                    >
                      <span className="text-sm font-medium text-foreground/95">
                        {skill.name}
                      </span>
                      <span
                        className={`shrink-0 rounded border px-2 py-0.5 font-mono text-[10px] font-medium ${
                          levelTone[skill.level] || "border-border bg-card text-muted"
                        }`}
                      >
                        {skill.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
