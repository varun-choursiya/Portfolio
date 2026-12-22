import {
  BarChart2,
  Code2,
  Container,
  Cpu,
  Layers,
  Layout,
  Server,
  Sparkles,
} from "lucide-react"
import { skillsData } from "../data/skills.js"
import SectionHeading from "./SectionHeading.jsx"

const icons = {
  code: Code2,
  barChart: BarChart2,
  cpu: Cpu,
  layers: Layers,
  sparkles: Sparkles,
  server: Server,
  layout: Layout,
  container: Container,
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          eyebrow={skillsData.eyebrow}
          title={skillsData.title}
          subtitle={skillsData.subtitle}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillsData.categories.map((category) => {
            const Icon = icons[category.icon] || Code2
            return (
              <div
                key={category.id}
                className="flex flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-border-strong"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-card text-primary">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold leading-snug text-foreground">
                    {category.title}
                  </h3>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {category.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-4">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded border border-border bg-card px-2 py-1 font-mono text-[11px] text-foreground/90"
                    >
                      {skill}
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
