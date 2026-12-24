import { useEffect, useState } from "react"
import {
  Award,
  BookOpen,
  Briefcase,
  FolderGit2,
  GitBranch,
  Image as ImageIcon,
  Layers,
  Loader2,
  RefreshCw,
} from "lucide-react"
import { supabase } from "../../lib/supabase.js"

const cardsMeta = [
  { key: "projects", label: "Projects", section: "projects", icon: FolderGit2 },
  { key: "publications", label: "Publications", section: "publications", icon: BookOpen },
  { key: "openSource", label: "Open Source", section: "open-source", icon: GitBranch },
  { key: "skills", label: "Skills", section: "skills", icon: Layers },
  { key: "experience", label: "Experience", section: "experience", icon: Briefcase },
  { key: "achievements", label: "Achievements", section: "achievements", icon: Award },
  { key: "media", label: "Media Files", section: "media", icon: ImageIcon },
]

export default function OverviewSection({ onNavigate }) {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  async function loadStats() {
    setLoading(true)
    const [proj, pubs, os, skills, tl, media] = await Promise.all([
      supabase.from("projects").select("is_published"),
      supabase.from("publications").select("is_published"),
      supabase.from("open_source_items").select("is_published"),
      supabase.from("skills").select("is_published"),
      supabase.from("timeline_entries").select("entry_type, is_published"),
      supabase.from("media_assets").select("id"),
    ])

    const count = (rows) => ({
      total: (rows || []).length,
      published: (rows || []).filter((r) => r.is_published).length,
      drafts: (rows || []).filter((r) => !r.is_published).length,
    })

    const expRows = (tl.data || []).filter((r) => r.entry_type === "experience")
    const achRows = (tl.data || []).filter((r) => r.entry_type !== "experience")

    setStats({
      projects: count(proj.data),
      publications: count(pubs.data),
      openSource: count(os.data),
      skills: count(skills.data),
      experience: count(expRows),
      achievements: count(achRows),
      media: { total: (media.data || []).length, published: (media.data || []).length, drafts: 0 },
    })
    setLoading(false)
  }

  useEffect(() => {
    loadStats()
  }, [])

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Dashboard Overview</h1>
          <p className="mt-1 text-sm text-muted">
            Live database status. Changes published here update your public portfolio immediately with no redeploy.
          </p>
        </div>
        <button
          type="button"
          onClick={loadStats}
          className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface px-3.5 py-2 text-xs font-medium text-foreground hover:border-primary/60 hover:text-primary"
        >
          <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {loading && !stats ? (
        <div className="flex items-center gap-2 text-sm text-muted">
          <Loader2 size={16} className="animate-spin text-primary" />
          Loading live counts...
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cardsMeta.map((meta) => {
            const Icon = meta.icon
            const row = stats?.[meta.key] || { total: 0, published: 0, drafts: 0 }
            return (
              <button
                key={meta.key}
                type="button"
                onClick={() => onNavigate(meta.section)}
                className="group rounded-xl border border-border bg-surface p-5 text-left transition-colors hover:border-primary/50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                    {meta.label}
                  </span>
                  <Icon size={16} className="text-primary" />
                </div>
                <p className="mt-3 font-display text-3xl font-semibold text-foreground">
                  {row.total}
                </p>
                {meta.key !== "media" ? (
                  <p className="mt-1.5 font-mono text-[11px] text-muted">
                    <span className="text-primary">{row.published} published</span>
                    {" · "}
                    <span>{row.drafts} draft{row.drafts === 1 ? "" : "s"}</span>
                  </p>
                ) : (
                  <p className="mt-1.5 font-mono text-[11px] text-muted">
                    Supabase Storage bucket
                  </p>
                )}
              </button>
            )
          })}
        </div>
      )}

      <div className="rounded-xl border border-border bg-surface p-6">
        <h2 className="text-sm font-semibold text-foreground">Security Posture</h2>
        <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-muted">
          <li>&bull; Connected via public publishable key only — no <code className="font-mono text-silver">service_role</code> secret in frontend code.</li>
          <li>&bull; Strict PostgreSQL Row Level Security hides every <code className="font-mono text-silver">Draft</code> row from unauthenticated visitors.</li>
          <li>&bull; Write operations require your authenticated UUID inside <code className="font-mono text-silver">public.admin_users</code>.</li>
          <li>&bull; <code className="font-mono text-silver">/admin</code> is excluded from search engines via <code className="font-mono text-silver">robots.txt</code> and <code className="font-mono text-silver">noindex, nofollow</code>.</li>
        </ul>
      </div>
    </div>
  )
}
