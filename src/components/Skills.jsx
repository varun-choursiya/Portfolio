import { useState } from "react"
import { Sparkles, Cpu, BarChart2, Code2, Database, CheckCircle2 } from "lucide-react"
import { content } from "../data/content.js"
import SectionHeading from "./SectionHeading.jsx"

const icons = {
  sparkles: Sparkles,
  cpu: Cpu,
  barChart: BarChart2,
  code: Code2,
  database: Database,
}

export default function Skills() {
  const { skills } = content
  const [selectedGroup, setSelectedGroup] = useState("all")

  if (!skills || !skills.groups) return null

  const displayedGroups =
    selectedGroup === "all"
      ? skills.groups
      : skills.groups.filter((g) => g.id === selectedGroup)

  return (
    <section id="skills" className="scroll-mt-24 border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={skills.eyebrow}
          title={skills.title}
          subtitle={skills.subtitle}
        />

        {/* Group Filter Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedGroup("all")}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition-all duration-200 ${
              selectedGroup === "all"
                ? "bg-primary text-foreground shadow-md shadow-primary/20"
                : "border border-border bg-surface text-muted hover:border-primary hover:text-foreground"
            }`}
          >
            All Skill Groups
          </button>
          {skills.groups.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => setSelectedGroup(group.id)}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-all duration-200 ${
                selectedGroup === group.id
                  ? "bg-primary text-foreground shadow-md shadow-primary/20"
                  : "border border-border bg-surface text-muted hover:border-primary hover:text-foreground"
              }`}
            >
              {group.badge}
            </button>
          ))}
        </div>

        {/* Categorized Skill Group Boxes Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {displayedGroups.map((group) => {
            const Icon = icons[group.icon] ?? Sparkles
            return (
              <div
                key={group.id}
                className="group flex flex-col justify-between rounded-3xl border border-border bg-surface p-7 transition-all duration-300 hover:border-primary hover:shadow-2xl hover:shadow-primary/5"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between border-b border-border/80 pb-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-card text-primary transition-colors group-hover:bg-primary group-hover:text-foreground">
                        <Icon size={24} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-xl font-extrabold text-foreground group-hover:text-primary transition-colors">
                          {group.title}
                        </h3>
                        <p className="text-xs text-muted mt-0.5">{group.description}</p>
                      </div>
                    </div>
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary shrink-0">
                      {group.badge}
                    </span>
                  </div>

                  {/* Skills List within this Box */}
                  <div className="mt-6 space-y-4">
                    {group.skills.map((skill) => (
                      <div key={skill.name} className="rounded-xl border border-border/60 bg-card/60 p-3.5">
                        <div className="flex items-center justify-between text-xs sm:text-sm">
                          <span className="font-bold text-foreground flex items-center gap-1.5">
                            <CheckCircle2 size={14} className="text-primary" />
                            {skill.name}
                          </span>
                          <span className="font-extrabold text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20 text-xs">
                            {skill.level}%
                          </span>
                        </div>

                        {/* Progress Bar */}
                        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-surface">
                          <div
                            className="h-full rounded-full bg-primary transition-all duration-500"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>

                        {/* Tech Tag / Focus */}
                        {skill.highlight && (
                          <div className="mt-2 flex items-center justify-between text-[11px] text-muted">
                            <span>Key Focus:</span>
                            <span className="font-medium text-foreground/90 bg-surface px-2 py-0.5 rounded border border-border">
                              {skill.highlight}
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
