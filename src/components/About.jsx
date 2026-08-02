import { User, Terminal, CheckCircle2, Code2 } from "lucide-react"
import { content } from "../data/content.js"

export default function About() {
  const { about } = content

  return (
    <section id="about" className="scroll-mt-24 border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Portrait Card & Python Developer Code Snippet */}
          <div className="lg:col-span-5 space-y-6">
            {/* Portrait Image Card */}
            <div className="group relative w-full max-w-sm sm:max-w-md mx-auto">
              {/* Ambient primary glow behind frame */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-primary/40 via-primary/20 to-transparent opacity-70 blur-xl transition-all duration-500 group-hover:opacity-100" />
              
              {/* Frame container */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border/80 bg-surface shadow-2xl transition-all duration-500 group-hover:border-primary/50">
                <img
                  src={about.image || "/portrait.jpg"}
                  alt={about.imageAlt}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Soft bottom vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-60" />
              </div>
            </div>

            {/* Python Developer Code Snippet Widget */}
            <div className="rounded-2xl border border-border bg-surface p-5 shadow-xl">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                  </div>
                  <span className="ml-2 font-mono text-[11px] text-muted flex items-center gap-1">
                    <Terminal size={12} className="text-primary" /> varun_profile.py
                  </span>
                </div>
                <span className="rounded-md bg-primary/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-primary">
                  PYTHON 3.13
                </span>
              </div>

              <div className="mt-3.5 space-y-1 font-mono text-xs text-muted">
                <p className="text-primary font-semibold">class VarunChoursiya:</p>
                <p className="pl-4 text-foreground/90">
                  degree = <span className="text-primary">&quot;B.Tech CSE 2026&quot;</span>
                </p>
                <p className="pl-4 text-foreground/90">
                  cgpa = <span className="text-primary">7.88</span>
                </p>
                <p className="pl-4 text-foreground/90">
                  core_domains = [
                </p>
                <p className="pl-8 text-primary">
                  &quot;Machine Learning&quot;, &quot;Deep Learning&quot;,
                </p>
                <p className="pl-8 text-primary">
                  &quot;Generative AI&quot;, &quot;Power BI Analytics&quot;
                </p>
                <p className="pl-4 text-foreground/90">]</p>
                <p className="pl-4 text-primary font-semibold mt-1">def get_status():</p>
                <p className="pl-8 text-foreground/90">
                  return <span className="text-primary">&quot;Ready for Impact 🚀&quot;</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Bio & Info Grid */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              {about.eyebrow}
            </p>
            <h2 className="mt-2 text-balance text-3xl font-extrabold text-foreground sm:text-4xl">
              {about.title}
            </h2>

            <div className="mt-5 space-y-4">
              {about.paragraphs.map((p, i) => (
                <p key={i} className="text-pretty leading-relaxed text-muted text-sm sm:text-base">
                  {p}
                </p>
              ))}
            </div>

            {/* Personal info grid */}
            <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {about.info.map((item) => (
                <div key={item.label} className="rounded-xl border border-border bg-surface p-4 transition-colors hover:border-primary/50">
                  <dt className="text-[11px] uppercase tracking-wider text-muted">{item.label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
