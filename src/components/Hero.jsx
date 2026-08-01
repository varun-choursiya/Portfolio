import { ArrowRight, Download, Github, Sparkles, Terminal } from "lucide-react"
import { content } from "../data/content.js"
import SocialLinks from "./SocialLinks.jsx"
import Stats from "./Stats.jsx"

export default function Hero() {
  const { hero } = content

  return (
    <section id="home" className="relative overflow-hidden pt-6 pb-16 md:pt-12 md:pb-24">
      {/* Background ambient glow effect */}
      <div 
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" 
        aria-hidden="true" 
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        {/* Left: Copy & Info */}
        <div className="order-2 md:order-1">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            {hero.badge}
          </div>

          <p className="mt-4 text-sm font-medium uppercase tracking-wider text-muted">{hero.greeting}</p>
          <h1 className="mt-1 text-3xl font-extrabold text-foreground sm:text-4xl md:text-5xl">
            {hero.name}
          </h1>
          <h2 className="mt-2 text-balance text-2xl font-bold leading-tight text-primary sm:text-3xl md:text-4xl">
            {hero.role}
          </h2>

          <p className="mt-4 text-pretty leading-relaxed text-muted max-w-xl">
            {hero.bio}
          </p>

          <div className="mt-6">
            <SocialLinks />
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={hero.secondaryCta.href}
              download="Varun_Choursiya_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:bg-primary-hover hover:shadow-lg hover:shadow-primary/25"
            >
              <Download size={18} aria-hidden="true" />
              {hero.secondaryCta.label}
            </a>
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary hover:text-primary"
            >
              {hero.primaryCta.label}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            {hero.projectsCta && (
              <a
                href={hero.projectsCta.href}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3.5 text-sm font-medium text-muted transition-all duration-300 hover:border-primary hover:text-foreground"
              >
                {hero.projectsCta.label}
              </a>
            )}
          </div>

          {/* Stats Bar */}
          <div className="mt-10">
            <Stats />
          </div>
        </div>

        {/* Right: AI/ML Interactive Visual Card */}
        <div className="order-1 flex justify-center md:order-2">
          <div className="relative w-full max-w-md">
            {/* Ambient Card Glow */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-primary/30 to-primary/10 blur-xl opacity-75" />

            <div className="relative rounded-3xl border border-border bg-surface p-6 shadow-2xl">
              {/* Header pill */}
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-red-500/80" />
                    <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                    <span className="h-3 w-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="ml-2 font-mono text-xs text-muted flex items-center gap-1">
                    <Terminal size={12} className="text-primary" /> varun_portfolio.py
                  </span>
                </div>
                <span className="rounded-md bg-primary/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-primary">
                  AI / ML ENTHUSIAST
                </span>
              </div>

              {/* Code snippet / profile summary graphic */}
              <div className="mt-4 space-y-3 font-mono text-xs">
                <div className="rounded-xl border border-border/80 bg-card p-4 text-muted">
                  <p className="text-primary font-semibold">class VarunChoursiya:</p>
                  <p className="pl-4 text-foreground/90 mt-1">
                    degree = <span className="text-primary">&quot;B.Tech CSE 2026&quot;</span>
                  </p>
                  <p className="pl-4 text-foreground/90">
                    cgpa = <span className="text-primary">7.88</span>
                  </p>
                  <p className="pl-4 text-foreground/90">
                    core_skills = [
                  </p>
                  <p className="pl-8 text-muted">
                    &quot;Deep Learning&quot;, &quot;Generative AI&quot;,
                  </p>
                  <p className="pl-8 text-muted">
                    &quot;Power BI&quot;, &quot;React.js&quot;, &quot;Python&quot;
                  </p>
                  <p className="pl-4 text-foreground/90">]</p>
                  <p className="pl-4 text-primary font-semibold mt-1">def get_status():</p>
                  <p className="pl-8 text-foreground/90">
                    return <span className="text-primary">&quot;Ready for Impact 🚀&quot;</span>
                  </p>
                </div>
              </div>

              {/* Floating feature pills */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-primary">
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground">GenAI & LLMs</p>
                    <p className="text-[10px] text-muted">Gemini & OpenAI</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-primary">
                    <Terminal size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground">Computer Vision</p>
                    <p className="text-[10px] text-muted">OpenCV & CNNs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
