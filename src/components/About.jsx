import { usePortfolio } from "../lib/portfolioContext.jsx"
import SectionHeading from "./SectionHeading.jsx"

export default function About() {
  const { data } = usePortfolio()
  const { about } = data.site

  return (
    <section id="about" className="scroll-mt-20 border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="01" eyebrow={about.eyebrow} title={about.title} />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 text-[15px] leading-[1.8] text-muted sm:text-base lg:col-span-7">
            {about.paragraphs.map((paragraph, i) => (
              <p key={i} className="max-w-prose text-pretty">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5">
            <dl className="divide-y divide-border rounded-xl border border-border bg-surface">
              {about.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col justify-between gap-1 px-5 py-4 sm:flex-row sm:items-center sm:gap-4"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium text-foreground sm:text-right">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
