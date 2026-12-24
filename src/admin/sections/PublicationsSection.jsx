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
  useToast,
} from "../components/AdminUI.jsx"

const EMPTY_PUB = {
  title: "",
  slug: "",
  summary: "",
  publication: "Beyond The Model",
  publication_url: "https://varunstechnotes.hashnode.dev/",
  platform: "Hashnode",
  series_id: "",
  part: "",
  total_parts: "",
  categories: "Machine Learning",
  tags: "",
  date_label: "",
  iso_date: "",
  reading_time: "5 min read",
  external_url: "",
  cover_image_url: "",
  is_published: false,
}

const EMPTY_SERIES = {
  name: "",
  slug: "",
  publication: "Beyond The Model",
  platform: "Hashnode",
  url: "",
  description: "",
  is_published: true,
}

export default function PublicationsSection() {
  const { notify } = useToast()
  const [tab, setTab] = useState("articles")
  const [articles, setArticles] = useState([])
  const [series, setSeries] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_PUB)
  const [saving, setSaving] = useState(false)
  const [toDelete, setToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  async function load() {
    setLoading(true)
    const [aRes, sRes] = await Promise.all([
      supabase.from("publications").select("*").order("iso_date", { ascending: false }).order("sort_order", { ascending: true }),
      supabase.from("publication_series").select("*").order("sort_order", { ascending: true }),
    ])
    if (aRes.error) notify(aRes.error.message, "error")
    else setArticles(aRes.data || [])
    if (sRes.error) notify(sRes.error.message, "error")
    else setSeries(sRes.data || [])
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  function openNewArticle() {
    setEditing({ type: "article", row: null })
    setForm(EMPTY_PUB)
  }

  function openEditArticle(row) {
    setEditing({ type: "article", row })
    setForm({
      title: row.title || "",
      slug: row.slug || "",
      summary: row.summary || "",
      publication: row.publication || "Beyond The Model",
      publication_url: row.publication_url || "",
      platform: row.platform || "Hashnode",
      series_id: row.series_id || "",
      part: row.part ?? "",
      total_parts: row.total_parts ?? "",
      categories: (row.categories || []).join(", "),
      tags: (row.tags || []).join(", "),
      date_label: row.date_label || "",
      iso_date: row.iso_date || "",
      reading_time: row.reading_time || "",
      external_url: row.external_url || "",
      cover_image_url: row.cover_image_url || "",
      is_published: Boolean(row.is_published),
    })
  }

  function openNewSeries() {
    setEditing({ type: "series", row: null })
    setForm(EMPTY_SERIES)
  }

  function openEditSeries(row) {
    setEditing({ type: "series", row })
    setForm({
      name: row.name || "",
      slug: row.slug || "",
      publication: row.publication || "Beyond The Model",
      platform: row.platform || "Hashnode",
      url: row.url || "",
      description: row.description || "",
      is_published: Boolean(row.is_published),
    })
  }

  async function save(e) {
    e.preventDefault()
    setSaving(true)
    let res
    if (editing.type === "article") {
      const payload = {
        title: form.title.trim(),
        slug: form.slug.trim() || slugify(form.title),
        summary: form.summary.trim(),
        publication: form.publication.trim() || "Beyond The Model",
        publication_url: form.publication_url.trim() || null,
        platform: form.platform.trim() || "Hashnode",
        series_id: form.series_id || null,
        part: form.part === "" ? null : Number(form.part),
        total_parts: form.total_parts === "" ? null : Number(form.total_parts),
        categories: splitCsv(form.categories),
        tags: splitCsv(form.tags),
        date_label: form.date_label.trim() || null,
        iso_date: form.iso_date || null,
        reading_time: form.reading_time.trim() || null,
        external_url: form.external_url.trim() || null,
        cover_image_url: form.cover_image_url.trim() || null,
        is_published: Boolean(form.is_published),
      }
      res = editing.row
        ? await supabase.from("publications").update(payload).eq("id", editing.row.id)
        : await supabase.from("publications").insert(payload)
    } else {
      const payload = {
        name: form.name.trim(),
        slug: form.slug.trim() || slugify(form.name),
        publication: form.publication.trim() || "Beyond The Model",
        platform: form.platform.trim() || "Hashnode",
        url: form.url.trim() || null,
        description: form.description.trim(),
        is_published: Boolean(form.is_published),
      }
      res = editing.row
        ? await supabase.from("publication_series").update(payload).eq("id", editing.row.id)
        : await supabase.from("publication_series").insert(payload)
    }

    setSaving(false)
    if (res.error) notify(res.error.message, "error")
    else {
      notify("Saved successfully.")
      setEditing(null)
      await load()
    }
  }

  async function togglePublish(table, row) {
    const { error } = await supabase
      .from(table)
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
    const { error } = await supabase.from(toDelete.table).delete().eq("id", toDelete.row.id)
    setDeleting(false)
    if (error) notify(error.message, "error")
    else {
      notify("Deleted.")
      setToDelete(null)
      await load()
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Publications &amp; Series</h1>
          <p className="mt-1 text-sm text-muted">
            Manage Hashnode articles, canonical links, and series without duplicating content.
          </p>
        </div>
        <button
          type="button"
          onClick={tab === "articles" ? openNewArticle : openNewSeries}
          className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-ink hover:bg-primary-hover"
        >
          <Plus size={14} /> {tab === "articles" ? "New Article" : "New Series"}
        </button>
      </div>

      <div className="flex gap-2">
        {["articles", "series"].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-md border px-3.5 py-1.5 font-mono text-xs capitalize ${
              tab === t
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-surface text-muted hover:text-foreground"
            }`}
          >
            {t} ({t === "articles" ? articles.length : series.length})
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-sm text-muted">
          <Loader2 size={16} className="animate-spin text-primary" /> Loading publications...
        </div>
      ) : tab === "articles" ? (
        <div className="divide-y divide-border rounded-xl border border-border bg-surface">
          {articles.map((row) => (
            <div key={row.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <PublishBadge published={row.is_published} />
                  <span className="font-mono text-[11px] text-primary">{row.publication}</span>
                  {row.part && (
                    <span className="font-mono text-[11px] text-subtle">
                      Part {row.part}{row.total_parts ? ` of ${row.total_parts}` : ""}
                    </span>
                  )}
                </div>
                <p className="mt-2 font-medium text-foreground">{row.title}</p>
                <p className="mt-0.5 font-mono text-[11px] text-subtle">
                  {row.date_label || row.iso_date} · {row.reading_time}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => togglePublish("publications", row)} className="rounded border border-border p-1.5 text-muted hover:border-primary/60 hover:text-primary">
                  {row.is_published ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
                <button type="button" onClick={() => openEditArticle(row)} className="rounded border border-border p-1.5 text-muted hover:border-primary/60 hover:text-primary">
                  <Pencil size={14} />
                </button>
                <button type="button" onClick={() => setToDelete({ table: "publications", row })} className="rounded border border-border p-1.5 text-subtle hover:border-red-500/50 hover:text-red-400">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="divide-y divide-border rounded-xl border border-border bg-surface">
          {series.map((row) => (
            <div key={row.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2">
                  <PublishBadge published={row.is_published} />
                  <span className="font-mono text-[11px] text-primary">{row.publication}</span>
                </div>
                <p className="mt-2 font-medium text-foreground">{row.name}</p>
                <p className="mt-1 text-xs text-muted">{row.description}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => togglePublish("publication_series", row)} className="rounded border border-border p-1.5 text-muted hover:border-primary/60 hover:text-primary">
                  {row.is_published ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
                <button type="button" onClick={() => openEditSeries(row)} className="rounded border border-border p-1.5 text-muted hover:border-primary/60 hover:text-primary">
                  <Pencil size={14} />
                </button>
                <button type="button" onClick={() => setToDelete({ table: "publication_series", row })} className="rounded border border-border p-1.5 text-subtle hover:border-red-500/50 hover:text-red-400">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={Boolean(editing)}
        title={
          editing?.type === "series"
            ? editing.row ? "Edit Series" : "New Series"
            : editing?.row ? "Edit Article" : "New Article"
        }
        onClose={() => setEditing(null)}
      >
        {editing?.type === "article" ? (
          <form onSubmit={save} className="space-y-4">
            <Field label="Article Title *">
              <input required value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} className={inputCls} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Original Hashnode URL">
                <input type="url" value={form.external_url} onChange={(e) => setForm((f) => ({ ...f, external_url: e.target.value }))} className={inputCls} />
              </Field>
              <Field label="Series">
                <select value={form.series_id} onChange={(e) => setForm((f) => ({ ...f, series_id: e.target.value }))} className={inputCls}>
                  <option value="">None</option>
                  {series.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </Field>
              <Field label="Publication">
                <input value={form.publication} onChange={(e) => setForm((f) => ({ ...f, publication: e.target.value }))} className={inputCls} />
              </Field>
              <Field label="Reading Time">
                <input value={form.reading_time} onChange={(e) => setForm((f) => ({ ...f, reading_time: e.target.value }))} placeholder="5 min read" className={inputCls} />
              </Field>
              <Field label="Part Number">
                <input type="number" value={form.part} onChange={(e) => setForm((f) => ({ ...f, part: e.target.value }))} className={inputCls} />
              </Field>
              <Field label="Total Parts">
                <input type="number" value={form.total_parts} onChange={(e) => setForm((f) => ({ ...f, total_parts: e.target.value }))} className={inputCls} />
              </Field>
              <Field label="Display Date">
                <input value={form.date_label} onChange={(e) => setForm((f) => ({ ...f, date_label: e.target.value }))} placeholder="Updated Dec 21, 2026" className={inputCls} />
              </Field>
              <Field label="ISO Date">
                <input type="date" value={form.iso_date} onChange={(e) => setForm((f) => ({ ...f, iso_date: e.target.value }))} className={inputCls} />
              </Field>
            </div>
            <Field label="Summary">
              <textarea rows={3} value={form.summary} onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))} className={inputCls} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Categories (comma separated)">
                <input value={form.categories} onChange={(e) => setForm((f) => ({ ...f, categories: e.target.value }))} className={inputCls} />
              </Field>
              <Field label="Tags (comma separated)">
                <input value={form.tags} onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))} className={inputCls} />
              </Field>
            </div>
            <Field label="Cover Image URL (optional)">
              <input value={form.cover_image_url} onChange={(e) => setForm((f) => ({ ...f, cover_image_url: e.target.value }))} className={inputCls} />
            </Field>
            <label className="flex items-center gap-2 text-xs text-foreground">
              <input type="checkbox" checked={form.is_published} onChange={(e) => setForm((f) => ({ ...f, is_published: e.target.checked }))} className="accent-primary" />
              Published (visible on public portfolio)
            </label>
            <div className="flex justify-end gap-2.5 border-t border-border pt-4">
              <button type="button" onClick={() => setEditing(null)} className="rounded-md border border-border-strong bg-card px-4 py-2 text-xs">Cancel</button>
              <button type="submit" disabled={saving} className="rounded-md bg-primary px-5 py-2 text-xs font-semibold text-primary-ink">{saving ? "Saving..." : "Save Article"}</button>
            </div>
          </form>
        ) : (
          <form onSubmit={save} className="space-y-4">
            <Field label="Series Name *">
              <input required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className={inputCls} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Publication">
                <input value={form.publication} onChange={(e) => setForm((f) => ({ ...f, publication: e.target.value }))} className={inputCls} />
              </Field>
              <Field label="Series URL">
                <input type="url" value={form.url} onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))} className={inputCls} />
              </Field>
            </div>
            <Field label="Description">
              <textarea rows={3} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} className={inputCls} />
            </Field>
            <label className="flex items-center gap-2 text-xs text-foreground">
              <input type="checkbox" checked={form.is_published} onChange={(e) => setForm((f) => ({ ...f, is_published: e.target.checked }))} className="accent-primary" />
              Published
            </label>
            <div className="flex justify-end gap-2.5 border-t border-border pt-4">
              <button type="button" onClick={() => setEditing(null)} className="rounded-md border border-border-strong bg-card px-4 py-2 text-xs">Cancel</button>
              <button type="submit" disabled={saving} className="rounded-md bg-primary px-5 py-2 text-xs font-semibold text-primary-ink">{saving ? "Saving..." : "Save Series"}</button>
            </div>
          </form>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete entry?"
        message="This action permanently deletes the selected record from Supabase."
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
        busy={deleting}
      />
    </div>
  )
}
