import { useEffect, useState } from "react"
import { Eye, EyeOff, Loader2, Pencil, Plus, Trash2 } from "lucide-react"
import { supabase } from "../../lib/supabase.js"
import {
  ConfirmDialog,
  Field,
  Modal,
  PublishBadge,
  inputCls,
  slugify,
  splitCsv,
  splitLines,
  useToast,
} from "../components/AdminUI.jsx"

const EMPTY_PROJECT = {
  title: "",
  slug: "",
  index_label: "07",
  tagline: "",
  category: "Software Engineering",
  kind: "Prototype",
  status: "In Development",
  date_label: "",
  featured: true,
  is_archived: false,
  cover_variant: "ml-pipeline",
  cover_label: "PROJECT",
  cover_image_url: "",
  stack: "",
  repo_url: "",
  live_url: "",
  overview: "",
  problem_statement: "",
  why_it_matters: "",
  implementation: "",
  contribution: "",
  learnings: "",
  future_improvements: "",
  notes: "",
  sort_order: 10,
  is_published: false,
}

export default function ProjectsSection() {
  const { notify } = useToast()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [editing, setEditing] = useState(null) // null | "new" | row
  const [form, setForm] = useState(EMPTY_PROJECT)
  const [saving, setSaving] = useState(false)
  const [toDelete, setToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  async function load() {
    setLoading(true)
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("is_archived", { ascending: true })
      .order("sort_order", { ascending: true })
    if (error) notify(error.message, "error")
    else setRows(data || [])
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  function openNew() {
    setEditing("new")
    setForm({ ...EMPTY_PROJECT, sort_order: rows.length + 1 })
  }

  function openEdit(row) {
    setEditing(row)
    setForm({
      title: row.title || "",
      slug: row.slug || "",
      index_label: row.index_label || "01",
      tagline: row.tagline || "",
      category: row.category || "",
      kind: row.kind || "Prototype",
      status: row.status || "In Development",
      date_label: row.date_label || "",
      featured: Boolean(row.featured),
      is_archived: Boolean(row.is_archived),
      cover_variant: row.cover_variant || "ml-pipeline",
      cover_label: row.cover_label || "PROJECT",
      cover_image_url: row.cover_image_url || "",
      stack: (row.stack || []).join(", "),
      repo_url: row.repo_url || "",
      live_url: row.live_url || "",
      overview: row.overview || "",
      problem_statement: row.problem_statement || "",
      why_it_matters: row.why_it_matters || "",
      implementation: row.implementation || "",
      contribution: row.contribution || "",
      learnings: (Array.isArray(row.learnings) ? row.learnings : []).join("\n"),
      future_improvements: (Array.isArray(row.future_improvements) ? row.future_improvements : []).join("\n"),
      notes: row.notes || "",
      sort_order: row.sort_order ?? 0,
      is_published: Boolean(row.is_published),
    })
  }

  async function handleSave(e) {
    e.preventDefault()
    if (!form.title.trim()) {
      notify("Project title is required.", "error")
      return
    }
    setSaving(true)
    const payload = {
      title: form.title.trim(),
      slug: (form.slug.trim() || slugify(form.title)),
      index_label: form.index_label.trim() || "01",
      tagline: form.tagline.trim(),
      category: form.category.trim(),
      kind: form.kind,
      status: form.status,
      date_label: form.date_label.trim() || null,
      featured: Boolean(form.featured),
      is_archived: Boolean(form.is_archived),
      cover_variant: form.cover_variant,
      cover_label: form.cover_label.trim() || "PROJECT",
      cover_image_url: form.cover_image_url.trim() || null,
      stack: splitCsv(form.stack),
      repo_url: form.repo_url.trim() || null,
      live_url: form.live_url.trim() || null,
      overview: form.overview.trim(),
      problem_statement: form.problem_statement.trim() || null,
      why_it_matters: form.why_it_matters.trim() || null,
      implementation: form.implementation.trim() || null,
      contribution: form.contribution.trim() || null,
      learnings: splitLines(form.learnings),
      future_improvements: splitLines(form.future_improvements),
      notes: form.notes.trim() || null,
      sort_order: Number(form.sort_order) || 0,
      is_published: Boolean(form.is_published),
    }

    const res =
      editing === "new"
        ? await supabase.from("projects").insert(payload)
        : await supabase.from("projects").update(payload).eq("id", editing.id)

    setSaving(false)
    if (res.error) {
      notify(res.error.message, "error")
      return
    }
    notify(editing === "new" ? "Project created." : "Project updated.")
    setEditing(null)
    await load()
  }

  async function togglePublish(row) {
    const next = !row.is_published
    const { error } = await supabase
      .from("projects")
      .update({ is_published: next })
      .eq("id", row.id)
    if (error) notify(error.message, "error")
    else {
      notify(`${row.title} ${next ? "published live" : "moved to draft"}.`)
      await load()
    }
  }

  async function confirmDelete() {
    if (!toDelete) return
    setDeleting(true)
    const { error } = await supabase.from("projects").delete().eq("id", toDelete.id)
    setDeleting(false)
    if (error) notify(error.message, "error")
    else {
      notify(`Deleted ${toDelete.title}.`)
      setToDelete(null)
      await load()
    }
  }

  const filtered = rows.filter(
    (r) =>
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      (r.category || "").toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Projects</h1>
          <p className="mt-1 text-sm text-muted">
            Manage engineering case studies, archive items, and publish status.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-ink hover:bg-primary-hover"
        >
          <Plus size={14} /> New Project
        </button>
      </div>

      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search projects..."
        className="w-full max-w-xs rounded-md border border-border-strong bg-surface px-3 py-2 text-sm text-foreground placeholder:text-subtle focus:border-primary focus:outline-none"
      />

      {loading ? (
        <div className="flex items-center gap-2 text-sm text-muted">
          <Loader2 size={16} className="animate-spin text-primary" /> Loading projects...
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-surface">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border font-mono text-[10.5px] uppercase tracking-[0.12em] text-subtle">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Stage</th>
                <th className="px-4 py-3">Visibility</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((row) => (
                <tr key={row.id} className="hover:bg-card/40">
                  <td className="px-4 py-3 font-mono text-xs text-subtle">
                    {row.is_archived ? "ARC" : row.sort_order}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-foreground">{row.title}</p>
                    <p className="font-mono text-[11px] text-subtle">/{row.slug}</p>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-muted">{row.status}</td>
                  <td className="px-4 py-3">
                    <PublishBadge published={row.is_published} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => togglePublish(row)}
                        title={row.is_published ? "Unpublish (move to Draft)" : "Publish live"}
                        className="rounded border border-border p-1.5 text-muted hover:border-primary/60 hover:text-primary"
                      >
                        {row.is_published ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                      <button
                        type="button"
                        onClick={() => openEdit(row)}
                        title="Edit project"
                        className="rounded border border-border p-1.5 text-muted hover:border-primary/60 hover:text-primary"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setToDelete(row)}
                        title="Delete project"
                        className="rounded border border-border p-1.5 text-subtle hover:border-red-500/50 hover:text-red-400"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        open={Boolean(editing)}
        title={editing === "new" ? "New Project" : `Edit: ${editing?.title}`}
        onClose={() => setEditing(null)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Title *">
              <input
                required
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className={inputCls}
              />
            </Field>
            <Field label="Slug (URL)">
              <input
                value={form.slug}
                onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                placeholder="auto-generated-from-title"
                className={inputCls}
              />
            </Field>
            <Field label="Category">
              <input
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className={inputCls}
              />
            </Field>
            <Field label="Status">
              <select
                value={form.status}
                onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                className={inputCls}
              >
                {["Deployed", "Completed", "In Development", "Planned", "Archived"].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </Field>
            <Field label="Stage / Kind">
              <select
                value={form.kind}
                onChange={(e) => setForm((f) => ({ ...f, kind: e.target.value }))}
                className={inputCls}
              >
                {["Deployed", "Prototype", "In Development", "Draft"].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </Field>
            <Field label="Sort Order">
              <input
                type="number"
                value={form.sort_order}
                onChange={(e) => setForm((f) => ({ ...f, sort_order: e.target.value }))}
                className={inputCls}
              />
            </Field>
          </div>

          <Field label="Short Tagline">
            <input
              value={form.tagline}
              onChange={(e) => setForm((f) => ({ ...f, tagline: e.target.value }))}
              className={inputCls}
            />
          </Field>

          <Field label="Tech Stack (comma separated)">
            <input
              value={form.stack}
              onChange={(e) => setForm((f) => ({ ...f, stack: e.target.value }))}
              placeholder="Python, FastAPI, Docker"
              className={inputCls}
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="GitHub Repo URL">
              <input
                type="url"
                value={form.repo_url}
                onChange={(e) => setForm((f) => ({ ...f, repo_url: e.target.value }))}
                placeholder="https://github.com/varun-choursiya/..."
                className={inputCls}
              />
            </Field>
            <Field label="Live Demo URL">
              <input
                type="url"
                value={form.live_url}
                onChange={(e) => setForm((f) => ({ ...f, live_url: e.target.value }))}
                placeholder="https://..."
                className={inputCls}
              />
            </Field>
          </div>

          <Field label="Cover Image URL" hint="Paste a URL from Media Library, or leave empty to use the SVG cover.">
            <input
              value={form.cover_image_url}
              onChange={(e) => setForm((f) => ({ ...f, cover_image_url: e.target.value }))}
              className={inputCls}
            />
          </Field>

          <Field label="Overview">
            <textarea rows={3} value={form.overview} onChange={(e) => setForm((f) => ({ ...f, overview: e.target.value }))} className={inputCls} />
          </Field>

          <Field label="Problem Being Solved">
            <textarea rows={2} value={form.problem_statement} onChange={(e) => setForm((f) => ({ ...f, problem_statement: e.target.value }))} className={inputCls} />
          </Field>

          <Field label="Why This Problem Matters">
            <textarea rows={2} value={form.why_it_matters} onChange={(e) => setForm((f) => ({ ...f, why_it_matters: e.target.value }))} className={inputCls} />
          </Field>

          <Field label="Actual Implementation">
            <textarea rows={3} value={form.implementation} onChange={(e) => setForm((f) => ({ ...f, implementation: e.target.value }))} className={inputCls} />
          </Field>

          <Field label="My Contribution">
            <textarea rows={2} value={form.contribution} onChange={(e) => setForm((f) => ({ ...f, contribution: e.target.value }))} className={inputCls} />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Learnings (one per line)">
              <textarea rows={3} value={form.learnings} onChange={(e) => setForm((f) => ({ ...f, learnings: e.target.value }))} className={inputCls} />
            </Field>
            <Field label="Future Improvements (one per line)">
              <textarea rows={3} value={form.future_improvements} onChange={(e) => setForm((f) => ({ ...f, future_improvements: e.target.value }))} className={inputCls} />
            </Field>
          </div>

          <div className="flex flex-wrap items-center gap-6 border-t border-border pt-4 text-xs text-foreground">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm((f) => ({ ...f, is_published: e.target.checked }))}
                className="accent-primary"
              />
              Published (visible on public portfolio)
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.is_archived}
                onChange={(e) => setForm((f) => ({ ...f, is_archived: e.target.checked }))}
                className="accent-primary"
              />
              Archived project
            </label>
          </div>

          <div className="flex justify-end gap-2.5 border-t border-border pt-4">
            <button type="button" onClick={() => setEditing(null)} className="rounded-md border border-border-strong bg-card px-4 py-2 text-xs font-medium text-foreground">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="rounded-md bg-primary px-5 py-2 text-xs font-semibold text-primary-ink hover:bg-primary-hover disabled:opacity-60">
              {saving ? "Saving..." : "Save Project"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete project?"
        message={`Are you sure you want to permanently delete "${toDelete?.title}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
        busy={deleting}
      />
    </div>
  )
}
