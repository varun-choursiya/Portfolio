import { site } from "../data/site.js"
import SectionHeading from "./SectionHeading.jsx"

export default function About() {
  const { about } = site

  return (
    <section id="about" className="scroll-mt-20 border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="01" eyebrow={about.eyebrow} title={about.title} />

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait */}
          <div className="lg:col-span-4">
            <div className="mx-auto max-w-xs overflow-hidden rounded-xl border border-border bg-surface lg:mx-0">
              <div className="aspect-square w-full overflow-hidden">
                <img
                  src={about.portrait}
                  alt={about.portraitAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between border-t border-border px-4 py-3 font-mono text-[11px] text-subtle">
                <span>Varun Choursiya</span>
                <span>B.Tech CSE '26</span>
              </div>
            </div>
          </div>

          {/* Narrative & factual metadata */}
          <div className="lg:col-span-8">
            <div className="max-w-prose space-y-5 text-[15px] leading-[1.75] text-muted sm:text-base">
              {about.paragraphs.map((paragraph, i) => (
                <p key={i} className="text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-border pt-8 sm:grid-cols-2">
              {about.facts.map((fact) => (
                <div key={fact.label} className="border-l border-border-strong pl-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-foreground">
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
