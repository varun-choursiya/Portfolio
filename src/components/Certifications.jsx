import { ArrowUpRight, Award, Sparkles, Trophy } from "lucide-react"
import { recognitionData } from "../data/recognition.js"
import { usePortfolio } from "../lib/portfolioContext.jsx"
import SectionHeading from "./SectionHeading.jsx"

function CategoryIcon({ category }) {
  if (category === "Hackathon") return <Trophy size={16} aria-hidden="true" />
  if (category === "Community") return <Sparkles size={16} aria-hidden="true" />
  return <Award size={16} aria-hidden="true" />
}

export default function Certifications() {
  const { data } = usePortfolio()
  const items = data.achievements || []
  return (
    <section id="achievements" className="scroll-mt-20 border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={recognitionData.eyebrow}
          title={recognitionData.title}
          subtitle={recognitionData.subtitle}
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={`${item.title}-${item.issuer}`}
              className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors hover:border-border-strong"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-primary">
                    <CategoryIcon category={item.category} />
                  </span>
                  <div className="flex items-center gap-2 font-mono text-[10.5px] text-subtle">
                    <span>{item.category}</span>
                    {item.date && <span>· {item.date}</span>}
                  </div>
                </div>

                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-primary">{item.issuer}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>

              {item.verifyUrl && (
                <a
                  href={item.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 border-t border-border pt-3 font-mono text-[11px] text-foreground transition-colors hover:text-primary"
                >
                  Verify credential
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>

        {recognitionData.upcomingCategories?.length > 0 && (
          <div className="mt-8 rounded-xl border border-dashed border-border bg-surface/50 px-5 py-4">
            <p className="text-xs text-muted">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                Reserved for future verified items:{" "}
              </span>
              {recognitionData.upcomingCategories.join(" · ")}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
