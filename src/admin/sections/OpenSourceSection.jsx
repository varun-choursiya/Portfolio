import { useEffect, useState } from "react"
import { Eye, EyeOff, Loader2, Pencil, Plus, Trash2 } from "lucide-react"
import { supabase } from "../../lib/supabase.js"
import {
  ConfirmDialog,
  Field,
  Modal,
  PublishBadge,
  inputCls,
  splitCsv,
  useToast,
} from "../components/AdminUI.jsx"

const TYPES = [
  { id: "own_repo", label: "My Open-Source Project" },
  { id: "package", label: "Published Python Package" },
  { id: "accepted_pr", label: "Accepted GitHub PR" },
  { id: "docs", label: "Documentation Contribution" },
  { id: "community", label: "Community Project" },
]

const EMPTY = {
  item_type: "own_repo",
  title: "",
  repo_name: "",
  url: "",
  description: "",
  topics: "",
  sort_order: 10,
  is_published: false,
}

export default function OpenSourceSection() {
  const { notify } = useToast()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)
  const [toDelete, setToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  async function load() {
    setLoading(true)
    const { data, error } = await supabase
      .from("open_source_items")
      .select("*")
      .order("item_type", { ascending: true })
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
    setForm(EMPTY)
  }

  function openEdit(row) {
    setEditing(row)
    setForm({
      item_type: row.item_type,
      title: row.title || "",
      repo_name: row.repo_name || "",
      url: row.url || "",
      description: row.description || "",
      topics: (row.topics || []).join(", "),
      sort_order: row.sort_order ?? 0,
      is_published: Boolean(row.is_published),
    })
  }

  async function save(e) {
    e.preventDefault()
    setSaving(true)
    const payload = {
      item_type: form.item_type,
      title: form.title.trim(),
      repo_name: form.repo_name.trim() || null,
      url: form.url.trim(),
      description: form.description.trim(),
      topics: splitCsv(form.topics),
      sort_order: Number(form.sort_order) || 0,
      is_published: Boolean(form.is_published),
    }
    const res =
      editing === "new"
        ? await supabase.from("open_source_items").insert(payload)
        : await supabase.from("open_source_items").update(payload).eq("id", editing.id)
    setSaving(false)
    if (res.error) notify(res.error.message, "error")
    else {
      notify("Open-source entry saved.")
      setEditing(null)
      await load()
    }
  }

  async function togglePublish(row) {
    const { error } = await supabase
      .from("open_source_items")
      .update({ is_published: !row.is_published })
      .eq("id", row.id)
    if (error) notify(error.message, "error")
    else {
      notify(!row.is_published ? "Published live." : "Moved to draft.")
      await load()
    }
  }

  async function confirmDelete() {
    if (!toDelete) return
    setDeleting(true)
    const { error } = await supabase.from("open_source_items").delete().eq("id", toDelete.id)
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
          <h1 className="text-2xl font-semibold text-foreground">Open Source</h1>
          <p className="mt-1 text-sm text-muted">
            Manage repositories, Python packages, PRs, docs, and community contributions.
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
                  <span className="font-mono text-[11px] text-primary">
                    {TYPES.find((t) => t.id === row.item_type)?.label || row.item_type}
                  </span>
                </div>
                <p className="mt-1.5 font-medium text-foreground">{row.title}</p>
                <p className="font-mono text-[11px] text-subtle">{row.url}</p>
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

      <Modal open={Boolean(editing)} title={editing === "new" ? "Add Open Source Entry" : "Edit Entry"} onClose={() => setEditing(null)} maxWidth="max-w-xl">
        <form onSubmit={save} className="space-y-4">
          <Field label="Category">
            <select value={form.item_type} onChange={(e) => setForm((f) => ({ ...f, item_type: e.target.value }))} className={inputCls}>
              {TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>
          </Field>
          <Field label="Title *">
            <input required value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} className={inputCls} />
          </Field>
          <Field label="Repository (owner/repo)">
            <input value={form.repo_name} onChange={(e) => setForm((f) => ({ ...f, repo_name: e.target.value }))} className={inputCls} />
          </Field>
          <Field label="Verifiable URL *">
            <input required type="url" value={form.url} onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))} className={inputCls} />
          </Field>
          <Field label="Description">
            <textarea rows={2} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} className={inputCls} />
          </Field>
          <Field label="Topics (comma separated)">
            <input value={form.topics} onChange={(e) => setForm((f) => ({ ...f, topics: e.target.value }))} className={inputCls} />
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
        title="Delete open-source entry?"
        message={`Permanently delete "${toDelete?.title}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
        busy={deleting}
      />
    </div>
  )
}
