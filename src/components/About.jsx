import { useState } from "react"
import { GraduationCap, Award, BookOpen, Sparkles, Code2, Database, Cpu } from "lucide-react"
import { content } from "../data/content.js"

export default function About() {
  const { about, education } = content
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredSkills =
    activeCategory === "all"
      ? about.skills
      : about.skills.filter((skill) => skill.category === activeCategory)

  return (
    <section id="about" className="scroll-mt-24 border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Top: Bio & Personal Info */}
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Education & Quick Stats Card */}
          <div className="lg:col-span-5 space-y-6">
            {/* Education Card */}
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 text-primary/20">
                <GraduationCap size={64} />
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-md border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <GraduationCap size={14} /> Education
              </span>

              <h3 className="mt-3 text-lg font-bold text-foreground">
                {education.degree}
              </h3>
              <p className="mt-1 text-sm font-medium text-primary">
                {education.institution}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-b border-border/80 py-3 text-xs">
                <span className="text-muted">Batch: <strong className="text-foreground">{education.duration}</strong></span>
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-foreground">
                  CGPA: {education.cgpa}
                </span>
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted flex items-center gap-1.5">
                  <BookOpen size={14} className="text-primary" /> Key Coursework
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-md border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-foreground/90"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Resume Summary Card */}
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h4 className="text-xs uppercase tracking-widest text-primary font-bold">
                Professional Profile
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                B.Tech CSE student (2026) with specialized expertise in applied Machine Learning, Generative AI SaaS, Computer Vision pipelines, and Business Intelligence analytics.
              </p>
            </div>
          </div>

          {/* Right Column: Bio Copy & Details Grid */}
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
                <div key={item.label} className="rounded-xl border border-border bg-surface p-3.5 transition-colors hover:border-primary/50">
                  <dt className="text-[11px] uppercase tracking-wider text-muted">{item.label}</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-foreground">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Extended Interactive Skills Section */}
        <div className="mt-20 border-t border-border/80 pt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                Technical Proficiency
              </p>
              <h3 className="mt-2 text-2xl font-extrabold text-foreground sm:text-3xl">
                Expanded Skills & Tech Stack
              </h3>
              <p className="mt-1 text-sm text-muted">
                Comprehensive overview of Machine Learning, Data Analytics, Web Development, and Cloud Deployment capabilities.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {about.skillsCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                    activeCategory === cat.id
                      ? "bg-primary text-foreground shadow-md shadow-primary/20"
                      : "border border-border bg-surface text-muted hover:border-primary hover:text-foreground"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Skills Grid */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {filteredSkills.map((skill) => (
              <div
                key={skill.name}
                className="group rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-card text-primary font-bold text-xs">
                      {skill.category === "aiml" && <Sparkles size={14} />}
                      {skill.category === "analytics" && <Database size={14} />}
                      {skill.category === "dev" && <Code2 size={14} />}
                      {skill.category === "tools" && <Cpu size={14} />}
                    </span>
                    <span className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      {skill.name}
                    </span>
                  </div>
                  <span className="text-xs font-extrabold text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-card">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>

                {/* Sub highlight tag */}
                {skill.highlight && (
                  <div className="mt-3 flex items-center justify-between text-[11px] text-muted">
                    <span>Key Focus:</span>
                    <span className="font-medium text-foreground/90 bg-card px-2 py-0.5 rounded border border-border">
                      {skill.highlight}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
