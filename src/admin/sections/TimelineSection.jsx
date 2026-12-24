import { useEffect, useState } from "react"
import { Eye, EyeOff, Loader2, Pencil, Plus, Trash2 } from "lucide-react"
import { supabase } from "../../lib/supabase.js"
import {
  ConfirmDialog,
  Field,
  Modal,
  PublishBadge,
  inputCls,
  splitLines,
  useToast,
} from "../components/AdminUI.jsx"

export default function TimelineSection({ mode = "experience" }) {
  const isExp = mode === "experience"
  const allowedTypes = isExp
    ? ["experience"]
    : ["achievement", "certification", "community", "education"]

  const { notify } = useToast()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({})
  const [saving, setSaving] = useState(false)
  const [toDelete, setToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  async function load() {
    setLoading(true)
    const { data, error } = await supabase
      .from("timeline_entries")
      .select("*")
      .in("entry_type", allowedTypes)
      .order("entry_type", { ascending: true })
      .order("sort_order", { ascending: true })
    if (error) notify(error.message, "error")
    else setRows(data || [])
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [mode])

  function openNew() {
    setEditing("new")
    setForm({
      entry_type: allowedTypes[0],
      title: "",
      organization: "",
      period: "",
      location: "",
      category_label: isExp ? "Internship" : "Achievement",
      summary: "",
      highlights: "",
      verify_url: "",
      cgpa: "",
      is_published: false,
    })
  }

  function openEdit(row) {
    setEditing(row)
    setForm({
      entry_type: row.entry_type,
      title: row.title || "",
      organization: row.organization || "",
      period: row.period || "",
      location: row.location || "",
      category_label: row.category_label || "",
      summary: row.summary || "",
      highlights: (row.highlights || []).join("\n"),
      verify_url: row.verify_url || "",
      cgpa: row.meta?.cgpa || "",
      is_published: Boolean(row.is_published),
    })
  }

  async function save(e) {
    e.preventDefault()
    setSaving(true)
    const payload = {
      entry_type: form.entry_type,
      title: form.title.trim(),
      organization: form.organization.trim(),
      period: form.period.trim() || null,
      location: form.location.trim() || null,
      category_label: form.category_label.trim() || null,
      summary: form.summary.trim(),
      highlights: splitLines(form.highlights),
      verify_url: form.verify_url.trim() || null,
      meta: form.entry_type === "education" && form.cgpa ? { cgpa: form.cgpa.trim() } : {},
      is_published: Boolean(form.is_published),
    }
    const res =
      editing === "new"
        ? await supabase.from("timeline_entries").insert(payload)
        : await supabase.from("timeline_entries").update(payload).eq("id", editing.id)
    setSaving(false)
    if (res.error) notify(res.error.message, "error")
    else {
      notify("Entry saved.")
      setEditing(null)
      await load()
    }
  }

  async function togglePublish(row) {
    const { error } = await supabase
      .from("timeline_entries")
      .update({ is_published: !row.is_published })
      .eq("id", row.id)
    if (error) notify(error.message, "error")
    else await load()
  }

  async function confirmDelete() {
    if (!toDelete) return
    setDeleting(true)
    const { error } = await supabase.from("timeline_entries").delete().eq("id", toDelete.id)
    setDeleting(false)
    if (error) notify(error.message, "error")
    else {
      notify("Deleted entry.")
      setToDelete(null)
      await load()
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            {isExp ? "Experience" : "Achievements, Credentials & Education"}
          </h1>
          <p className="mt-1 text-sm text-muted">
            {isExp
              ? "Manage verified internships and roles."
              : "Manage education, hackathons, certifications, and community recognitions."}
          </p>
        </div>
        <button type="button" onClick={openNew} className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-ink hover:bg-primary-hover">
          <Plus size={14} /> Add Entry
        </button>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-sm text-muted">
          <Loader2 size={16} className="animate-spin text-primary" /> Loading...
        </div>
      ) : (
        <div className="divide-y divide-border rounded-xl border border-border bg-surface">
          {rows.map((row) => (
            <div key={row.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <PublishBadge published={row.is_published} />
                  <span className="font-mono text-[11px] uppercase text-primary">
                    {row.category_label || row.entry_type}
                  </span>
                  {row.period && <span className="font-mono text-[11px] text-subtle">· {row.period}</span>}
                </div>
                <p className="mt-1.5 font-medium text-foreground">{row.title}</p>
                <p className="text-xs text-muted">{row.organization}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => togglePublish(row)} className="rounded border border-border p-1.5 text-muted hover:border-primary/60 hover:text-primary">
                  {row.is_published ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
                <button type="button" onClick={() => openEdit(row)} className="rounded border border-border p-1.5 text-muted hover:border-primary/60 hover:text-primary">
                  <Pencil size={14} />
                </button>
                <button type="button" onClick={() => setToDelete(row)} className="rounded border border-border p-1.5 text-subtle hover:border-red-500/50 hover:text-red-400">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={Boolean(editing)} title={editing === "new" ? "New Entry" : "Edit Entry"} onClose={() => setEditing(null)} maxWidth="max-w-xl">
        <form onSubmit={save} className="space-y-4">
          {!isExp && (
            <Field label="Type">
              <select value={form.entry_type} onChange={(e) => setForm((f) => ({ ...f, entry_type: e.target.value }))} className={inputCls}>
                {allowedTypes.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </Field>
          )}
          <Field label={isExp ? "Role *" : "Title *"}>
            <input required value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} className={inputCls} />
          </Field>
          <Field label="Organization / Issuer *">
            <input required value={form.organization} onChange={(e) => setForm((f) => ({ ...f, organization: e.target.value }))} className={inputCls} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Period / Date">
              <input value={form.period} onChange={(e) => setForm((f) => ({ ...f, period: e.target.value }))} className={inputCls} />
            </Field>
            <Field label="Badge Label">
              <input value={form.category_label} onChange={(e) => setForm((f) => ({ ...f, category_label: e.target.value }))} className={inputCls} />
            </Field>
          </div>
          {form.entry_type === "education" && (
            <Field label="CGPA">
              <input value={form.cgpa} onChange={(e) => setForm((f) => ({ ...f, cgpa: e.target.value }))} placeholder="7.88 / 10" className={inputCls} />
            </Field>
          )}
          <Field label="Summary">
            <textarea rows={2} value={form.summary} onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))} className={inputCls} />
          </Field>
          <Field label="Highlights / Coursework (one per line)">
            <textarea rows={3} value={form.highlights} onChange={(e) => setForm((f) => ({ ...f, highlights: e.target.value }))} className={inputCls} />
          </Field>
          <Field label="Verification URL (optional)">
            <input type="url" value={form.verify_url} onChange={(e) => setForm((f) => ({ ...f, verify_url: e.target.value }))} className={inputCls} />
          </Field>
          <label className="flex items-center gap-2 text-xs text-foreground">
            <input type="checkbox" checked={form.is_published} onChange={(e) => setForm((f) => ({ ...f, is_published: e.target.checked }))} className="accent-primary" />
            Published
          </label>
          <div className="flex justify-end gap-2.5 border-t border-border pt-4">
            <button type="button" onClick={() => setEditing(null)} className="rounded-md border border-border-strong bg-card px-4 py-2 text-xs">Cancel</button>
            <button type="submit" disabled={saving} className="rounded-md bg-primary px-5 py-2 text-xs font-semibold text-primary-ink">{saving ? "Saving..." : "Save"}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete entry?"
        message={`Permanently delete "${toDelete?.title}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
        busy={deleting}
      />
    </div>
  )
}
