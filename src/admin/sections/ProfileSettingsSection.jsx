import { useEffect, useState } from "react"
import { Loader2, Save } from "lucide-react"
import { supabase } from "../../lib/supabase.js"
import { Field, inputCls, useToast } from "../components/AdminUI.jsx"

export default function ProfileSettingsSection({ mode = "profile" }) {
  const { notify } = useToast()
  const [form, setForm] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    async function load() {
      setLoading(true)
      const { data, error } = await supabase
        .from("profile_settings")
        .select("*")
        .eq("id", 1)
        .maybeSingle()
      if (error) notify(error.message, "error")
      else if (data) {
        setForm({
          ...data,
          about_paragraphs_text: (data.about_paragraphs || []).join("\n\n"),
        })
      }
      setLoading(false)
    }
    load()
  }, [])

  async function save(e) {
    e.preventDefault()
    if (!form) return
    setSaving(true)
    const paragraphs = form.about_paragraphs_text
      .split(/\n{2,}/)
      .map((s) => s.trim())
      .filter(Boolean)

    const { error } = await supabase
      .from("profile_settings")
      .update({
        brand: form.brand,
        brand_short: form.brand_short,
        role_title: form.role_title,
        positioning: form.positioning,
        headline: form.headline,
        supporting_text: form.supporting_text,
        portrait_url: form.portrait_url,
        portrait_alt: form.portrait_alt,
        resume_url: form.resume_url,
        github_username: form.github_username,
        github_url: form.github_url,
        linkedin_url: form.linkedin_url,
        hashnode_url: form.hashnode_url || null,
        email: form.email,
        location: form.location,
        about_title: form.about_title,
        about_paragraphs: paragraphs,
        contact_subtitle: form.contact_subtitle,
        footer_tagline: form.footer_tagline,
        seo_title: form.seo_title,
        seo_description: form.seo_description,
      })
      .eq("id", 1)

    setSaving(false)
    if (error) notify(error.message, "error")
    else notify("Settings saved live.")
  }

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted">
        <Loader2 size={16} className="animate-spin text-primary" /> Loading profile...
      </div>
    )
  }

  if (!form) {
    return <p className="text-sm text-muted">No profile row found in database.</p>
  }

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  return (
    <form onSubmit={save} className="max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            {mode === "profile" ? "Profile & Bio" : "Social Links & SEO Settings"}
          </h1>
          <p className="mt-1 text-sm text-muted">
            Updates appear immediately on the public site.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-ink hover:bg-primary-hover disabled:opacity-60"
        >
          <Save size={14} /> {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {mode === "profile" ? (
        <div className="space-y-4 rounded-xl border border-border bg-surface p-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <Field label="Display Name">
                <input value={form.brand} onChange={update("brand")} className={inputCls} />
              </Field>
            </div>
            <Field label="Monogram">
              <input value={form.brand_short} onChange={update("brand_short")} className={inputCls} />
            </Field>
          </div>
          <Field label="Professional Title">
            <input value={form.role_title} onChange={update("role_title")} className={inputCls} />
          </Field>
          <Field label="Hero Headline">
            <input value={form.headline} onChange={update("headline")} className={inputCls} />
          </Field>
          <Field label="Hero Supporting Text">
            <textarea rows={3} value={form.supporting_text} onChange={update("supporting_text")} className={inputCls} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Portrait URL" hint="Use /portrait.jpg or a Media Library URL">
              <input value={form.portrait_url} onChange={update("portrait_url")} className={inputCls} />
            </Field>
            <Field label="Resume PDF URL">
              <input value={form.resume_url} onChange={update("resume_url")} className={inputCls} />
            </Field>
          </div>
          <Field label="About Title">
            <input value={form.about_title} onChange={update("about_title")} className={inputCls} />
          </Field>
          <Field label="About Paragraphs" hint="Separate paragraphs with a blank line.">
            <textarea rows={7} value={form.about_paragraphs_text} onChange={update("about_paragraphs_text")} className={inputCls} />
          </Field>
        </div>
      ) : (
        <div className="space-y-4 rounded-xl border border-border bg-surface p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Contact Email">
              <input type="email" value={form.email} onChange={update("email")} className={inputCls} />
            </Field>
            <Field label="Location">
              <input value={form.location} onChange={update("location")} className={inputCls} />
            </Field>
            <Field label="GitHub Username">
              <input value={form.github_username} onChange={update("github_username")} className={inputCls} />
            </Field>
            <Field label="GitHub Profile URL">
              <input type="url" value={form.github_url} onChange={update("github_url")} className={inputCls} />
            </Field>
            <Field label="LinkedIn URL">
              <input type="url" value={form.linkedin_url} onChange={update("linkedin_url")} className={inputCls} />
            </Field>
            <Field label="Hashnode Publication URL">
              <input type="url" value={form.hashnode_url || ""} onChange={update("hashnode_url")} className={inputCls} />
            </Field>
          </div>
          <Field label="Contact Subtitle">
            <textarea rows={2} value={form.contact_subtitle} onChange={update("contact_subtitle")} className={inputCls} />
          </Field>
          <Field label="Footer Tagline">
            <input value={form.footer_tagline} onChange={update("footer_tagline")} className={inputCls} />
          </Field>
          <Field label="Default SEO Title">
            <input value={form.seo_title} onChange={update("seo_title")} className={inputCls} />
          </Field>
          <Field label="Default SEO Meta Description">
            <textarea rows={2} value={form.seo_description} onChange={update("seo_description")} className={inputCls} />
          </Field>
        </div>
      )}
    </form>
  )
}
