import { useEffect, useState } from "react"
import { Eye, EyeOff, Loader2, Plus, Trash2 } from "lucide-react"
import { supabase } from "../../lib/supabase.js"
import { ConfirmDialog, inputCls, useToast } from "../components/AdminUI.jsx"

const LEVELS = ["Core", "Working Knowledge", "Foundational"]

export default function SkillsSection() {
  const { notify } = useToast()
  const [groups, setGroups] = useState([])
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)
  const [newName, setNewName] = useState("")
  const [newLevel, setNewLevel] = useState("Working Knowledge")
  const [newGroupId, setNewGroupId] = useState("")
  const [toDelete, setToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  async function load() {
    setLoading(true)
    const [gRes, sRes] = await Promise.all([
      supabase.from("skill_groups").select("*").order("sort_order", { ascending: true }),
      supabase.from("skills").select("*").order("sort_order", { ascending: true }),
    ])
    if (gRes.error) notify(gRes.error.message, "error")
    else {
      setGroups(gRes.data || [])
      if (!newGroupId && gRes.data?.[0]) setNewGroupId(gRes.data[0].id)
    }
    if (sRes.error) notify(sRes.error.message, "error")
    else setSkills(sRes.data || [])
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  async function addSkill(e) {
    e.preventDefault()
    if (!newName.trim() || !newGroupId) return
    const { error } = await supabase.from("skills").insert({
      group_id: newGroupId,
      name: newName.trim(),
      level: newLevel,
      is_published: true,
      sort_order: skills.filter((s) => s.group_id === newGroupId).length + 1,
    })
    if (error) notify(error.message, "error")
    else {
      notify(`Added ${newName.trim()}.`)
      setNewName("")
      await load()
    }
  }

  async function updateLevel(row, level) {
    const { error } = await supabase.from("skills").update({ level }).eq("id", row.id)
    if (error) notify(error.message, "error")
    else {
      notify(`Updated ${row.name} → ${level}.`)
      await load()
    }
  }

  async function togglePublish(row) {
    const { error } = await supabase
      .from("skills")
      .update({ is_published: !row.is_published })
      .eq("id", row.id)
    if (error) notify(error.message, "error")
    else await load()
  }

  async function confirmDelete() {
    if (!toDelete) return
    setDeleting(true)
    const { error } = await supabase.from("skills").delete().eq("id", toDelete.id)
    setDeleting(false)
    if (error) notify(error.message, "error")
    else {
      notify(`Deleted ${toDelete.name}.`)
      setToDelete(null)
      await load()
    }
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-5">
        <h1 className="text-2xl font-semibold text-foreground">Skills Management</h1>
        <p className="mt-1 text-sm text-muted">
          Add, re-tier, publish, or remove skills across your 4 engineering categories.
        </p>
      </div>

      <form onSubmit={addSkill} className="grid gap-3 rounded-xl border border-border bg-surface p-5 sm:grid-cols-12">
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New skill (e.g. PostgreSQL)"
          className={`${inputCls} sm:col-span-4`}
        />
        <select value={newGroupId} onChange={(e) => setNewGroupId(e.target.value)} className={`${inputCls} sm:col-span-3`}>
          {groups.map((g) => <option key={g.id} value={g.id}>{g.title}</option>)}
        </select>
        <select value={newLevel} onChange={(e) => setNewLevel(e.target.value)} className={`${inputCls} sm:col-span-3`}>
          {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
        </select>
        <button type="submit" className="inline-flex items-center justify-center gap-1.5 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-ink hover:bg-primary-hover sm:col-span-2">
          <Plus size={14} /> Add
        </button>
      </form>

      {loading ? (
        <div className="flex items-center gap-2 text-sm text-muted">
          <Loader2 size={16} className="animate-spin text-primary" /> Loading skills...
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {groups.map((g) => (
            <div key={g.id} className="rounded-xl border border-border bg-surface p-5">
              <h2 className="text-base font-semibold text-foreground">{g.title}</h2>
              <ul className="mt-4 divide-y divide-border">
                {skills.filter((s) => s.group_id === g.id).map((sk) => (
                  <li key={sk.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                    <span className={`text-sm ${sk.is_published ? "text-foreground" : "text-subtle line-through"}`}>
                      {sk.name}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <select
                        value={sk.level}
                        onChange={(e) => updateLevel(sk, e.target.value)}
                        aria-label={`Proficiency for ${sk.name}`}
                        className="rounded border border-border-strong bg-card px-2 py-1 font-mono text-[10.5px] text-foreground focus:border-primary focus:outline-none"
                      >
                        {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
                      </select>
                      <button type="button" onClick={() => togglePublish(sk)} className="rounded border border-border p-1 text-muted hover:text-primary">
                        {sk.is_published ? <EyeOff size={13} /> : <Eye size={13} />}
                      </button>
                      <button type="button" onClick={() => setToDelete(sk)} className="rounded border border-border p-1 text-subtle hover:text-red-400">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete skill?"
        message={`Remove "${toDelete?.name}" permanently?`}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
        busy={deleting}
      />
    </div>
  )
}
