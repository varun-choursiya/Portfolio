import { ArrowRight, Download } from "lucide-react"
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
          {/* Status Badge */}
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

        {/* Right: Premium Portrait Image Container */}
        <div className="order-1 flex justify-center md:order-2">
          <div className="group relative w-full max-w-sm sm:max-w-md">
            {/* Ambient primary glow behind frame */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-primary/40 via-primary/20 to-transparent opacity-70 blur-xl transition-all duration-500 group-hover:opacity-100" />
            
            {/* Frame container */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border/80 bg-surface shadow-2xl transition-all duration-500 group-hover:border-primary/50">
              <img
                src={hero.image || "/portrait.jpg"}
                alt={hero.imageAlt}
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Soft bottom vignette overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-60" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
