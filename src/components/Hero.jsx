import { ArrowRight, BookOpen, Download, Github } from "lucide-react"
import { site } from "../data/site.js"
import { Link } from "../lib/router.jsx"
import CubeBackground3D from "./CubeBackground3D.jsx"
import HeroSystemsDiagram from "./HeroSystemsDiagram.jsx"

export default function Hero() {
  const { hero } = site

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border py-16 sm:py-20 lg:py-28"
    >
      {/* Ambient Resend-inspired 3D rotating segmented cube background */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Subtle grid fading out from center-right */}
        <div className="editorial-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_75%_at_70%_45%,black,transparent)]" />
        {/* Soft sage atmospheric depth behind the cube */}
        <div className="absolute right-[8%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-primary/[0.06] blur-[100px]" />
        {/* 3D animated cube */}
        <CubeBackground3D
          className="absolute -right-[140px] top-1/2 h-[540px] w-[540px] -translate-y-1/2 opacity-40 sm:-right-[90px] sm:h-[620px] sm:w-[620px] sm:opacity-65 lg:-right-[40px] lg:h-[720px] lg:w-[720px] lg:opacity-90"
          scale={1.08}
          speed={0.95}
          accentStrength={1}
        />
        {/* Left-to-right vignette so headline copy always stays crisp */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent lg:via-background/50" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Copy column */}
        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary sm:text-xs">
            {hero.eyebrow}
          </p>

          <h1 className="mt-5 text-balance text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[54px]">
            {hero.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-[17px]">
            {hero.supportingText}
          </p>

          {/* Primary actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to={hero.actions.projects.href}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-ink transition-colors hover:bg-primary-hover"
            >
              {hero.actions.projects.label}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>

            <Link
              to={hero.actions.research.href}
              className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              <BookOpen size={15} aria-hidden="true" />
              {hero.actions.research.label}
            </Link>

            <a
              href={hero.actions.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-transparent px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <Github size={15} aria-hidden="true" />
              {hero.actions.github.label}
            </a>

            <a
              href={hero.actions.resume.href}
              download="Varun_Choursiya_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-transparent px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <Download size={15} aria-hidden="true" />
              {hero.actions.resume.label}
            </a>
          </div>

          {/* Grounded metadata row (no fabricated counters) */}
          <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-3">
            {hero.meta.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground/95">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Technical visual column */}
        <div className="lg:col-span-5">
          <HeroSystemsDiagram />
        </div>
      </div>
    </section>
  )
}
