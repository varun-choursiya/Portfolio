import { Sparkles, Eye, Code, BarChart, Cpu, Database } from "lucide-react"
import { content } from "../data/content.js"
import SectionHeading from "./SectionHeading.jsx"

// Maps the `icon` string from content.js to a lucide icon component.
const icons = {
  sparkles: Sparkles,
  eye: Eye,
  code: Code,
  barChart: BarChart,
  cpu: Cpu,
  database: Database,
}

export default function Services() {
  const { services } = content

  return (
    <section id="services" className="scroll-mt-24 border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={services.eyebrow}
          title={services.title}
          subtitle={services.subtitle}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((item) => {
            const Icon = icons[item.icon] ?? Sparkles
            return (
              <article
                key={item.title}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/5"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-card text-primary transition-colors group-hover:bg-primary group-hover:text-foreground">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>

                {item.tags && (
                  <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-border/60">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
