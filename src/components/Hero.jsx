import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react"
import { Link } from "../lib/router.jsx"
import { usePortfolio } from "../lib/portfolioContext.jsx"
import DataParticlesBackground from "./DataParticlesBackground.jsx"

export default function Hero() {
  const { data } = usePortfolio()
  const site = data.site
  const { hero } = site

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20"
    >
      {/* Premium Data Particles Background — calm left, flowing wave structure right */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="editorial-grid absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_80%_at_72%_45%,black,transparent)]" />
        <DataParticlesBackground className="absolute inset-0 h-full w-full" variant="hero" />
        {/* Soft left scrim guarantees crisp headline contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/45 to-transparent lg:from-background/85 lg:via-background/35" />
        {/* Subtle bottom edge blend */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: clear identity & CTA */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
              {hero.name}
            </p>
            <p className="mt-2 text-sm font-medium text-silver sm:text-base">
              {hero.title}
            </p>

            <h1 className="mt-5 text-balance text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[54px]">
              {hero.headline}
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-[17px]">
              {hero.supportingText}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={hero.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-ink transition-colors hover:bg-primary-hover"
              >
                {hero.primaryCta.label}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>

              <Link
                to={hero.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface/90 px-5 py-2.5 text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:border-primary/60 hover:text-primary"
              >
                {hero.secondaryCta.label}
              </Link>

              <a
                href={site.resumePath}
                download="Varun_Choursiya_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-transparent px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                <Download size={14} aria-hidden="true" />
                Resume
              </a>
            </div>

            {/* Verified profile & direct links */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-border/80 pt-6">
              <a
                href={site.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-foreground"
              >
                <Github size={15} aria-hidden="true" />
                github.com/{site.githubUsername}
              </a>
              <span className="text-border-strong" aria-hidden="true">/</span>
              <a
                href={site.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-foreground"
              >
                <Linkedin size={15} aria-hidden="true" />
                LinkedIn
              </a>
              <span className="hidden text-border-strong sm:inline" aria-hidden="true">/</span>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-foreground"
              >
                <Mail size={15} aria-hidden="true" />
                {site.email}
              </a>
            </div>
          </div>

          {/* Right column: editorial portrait framed cleanly over the data-particle field */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <figure className="w-full max-w-[320px] sm:max-w-[360px]">
              <div className="overflow-hidden rounded-2xl border border-border-strong/90 bg-surface/80 p-2 backdrop-blur-sm">
                <div className="aspect-square w-full overflow-hidden rounded-xl bg-card">
                  <img
                    src={hero.portrait}
                    alt={hero.portraitAlt}
                    width={hero.portraitWidth}
                    height={hero.portraitHeight}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
              <figcaption className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] text-subtle">
                <span>Indore, India</span>
                <span>B.Tech CSE · 2022–2026</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Subtle scroll indicator */}
        <div className="mt-14 hidden justify-center lg:flex">
          <Link
            to="/#about"
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle transition-colors hover:text-foreground"
          >
            <span>Scroll</span>
            <ArrowDown size={13} className="animate-scroll-cue" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
