import { useEffect, useRef, useState } from "react"
import { Copy, FileText, Loader2, Trash2, Upload } from "lucide-react"
import { MEDIA_BUCKET, supabase } from "../../lib/supabase.js"
import { ConfirmDialog, useToast } from "../components/AdminUI.jsx"

export default function MediaLibrarySection() {
  const { notify } = useToast()
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [altText, setAltText] = useState("")
  const [toDelete, setToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const fileRef = useRef(null)

  async function load() {
    setLoading(true)
    const { data, error } = await supabase
      .from("media_assets")
      .select("*")
      .order("created_at", { ascending: false })
    if (error) notify(error.message, "error")
    else setAssets(data || [])
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  async function handleUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-").toLowerCase()
      const bucketPath = `uploads/${Date.now()}-${safeName}`

      const { error: uploadError } = await supabase.storage
        .from(MEDIA_BUCKET)
        .upload(bucketPath, file, { upsert: false, contentType: file.type })
      if (uploadError) throw uploadError

      const { data: pub } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(bucketPath)
      const publicUrl = pub.publicUrl

      const { error: dbError } = await supabase.from("media_assets").insert({
        file_name: file.name,
        bucket_path: bucketPath,
        public_url: publicUrl,
        alt_text: altText.trim(),
        mime_type: file.type || "application/octet-stream",
        size_bytes: file.size || 0,
      })
      if (dbError) throw dbError

      notify(`Uploaded ${file.name}`)
      setAltText("")
      if (fileRef.current) fileRef.current.value = ""
      await load()
    } catch (err) {
      notify(err.message || "Upload failed.", "error")
    } finally {
      setUploading(false)
    }
  }

  async function confirmDelete() {
    if (!toDelete) return
    setDeleting(true)
    try {
      await supabase.storage.from(MEDIA_BUCKET).remove([toDelete.bucket_path])
      const { error } = await supabase.from("media_assets").delete().eq("id", toDelete.id)
      if (error) throw error
      notify("Media deleted.")
      setToDelete(null)
      await load()
    } catch (err) {
      notify(err.message || "Delete failed.", "error")
    } finally {
      setDeleting(false)
    }
  }

  async function copyUrl(url) {
    try {
      await navigator.clipboard.writeText(url)
      notify("Public URL copied to clipboard.")
    } catch {
      notify("Unable to copy URL.", "error")
    }
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-5">
        <h1 className="text-2xl font-semibold text-foreground">Media Library</h1>
        <p className="mt-1 text-sm text-muted">
          Upload project screenshots, cover images, portraits, or resume PDFs to Supabase Storage (<code className="font-mono text-silver">portfolio-media</code>).
        </p>
      </div>

      {/* Upload bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-dashed border-border-strong bg-surface p-5 sm:flex-row sm:items-center">
        <input
          type="text"
          value={altText}
          onChange={(e) => setAltText(e.target.value)}
          placeholder="Optional alt text for accessibility..."
          className="flex-1 rounded-md border border-border-strong bg-card px-3 py-2 text-sm text-foreground placeholder:text-subtle focus:border-primary focus:outline-none"
        />
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/svg+xml,application/pdf"
          onChange={handleUpload}
          className="hidden"
          id="media-upload-input"
        />
        <label
          htmlFor="media-upload-input"
          className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-ink transition-colors hover:bg-primary-hover ${
            uploading ? "pointer-events-none opacity-60" : ""
          }`}
        >
          {uploading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
          {uploading ? "Uploading..." : "Upload Image / PDF"}
        </label>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-sm text-muted">
          <Loader2 size={16} className="animate-spin text-primary" /> Loading media...
        </div>
      ) : assets.length === 0 ? (
        <div className="rounded-xl border border-border bg-surface p-10 text-center text-sm text-muted">
          No files uploaded to the Media Library yet. Upload a screenshot or PDF above.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {assets.map((asset) => {
            const isPdf = asset.mime_type === "application/pdf"
            return (
              <div key={asset.id} className="overflow-hidden rounded-xl border border-border bg-surface">
                <div className="flex aspect-[16/10] items-center justify-center border-b border-border bg-card">
                  {isPdf ? (
                    <FileText size={32} className="text-primary" />
                  ) : (
                    <img
                      src={asset.public_url}
                      alt={asset.alt_text || asset.file_name}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <div className="p-4">
                  <p className="truncate text-xs font-medium text-foreground">{asset.file_name}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-subtle">
                    {Math.max(1, Math.round((asset.size_bytes || 0) / 1024))} KB · {asset.mime_type}
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => copyUrl(asset.public_url)}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded border border-border-strong bg-card px-2.5 py-1.5 text-[11px] font-medium text-foreground hover:border-primary/60 hover:text-primary"
                    >
                      <Copy size={12} /> Copy URL
                    </button>
                    <button
                      type="button"
                      onClick={() => setToDelete(asset)}
                      aria-label={`Delete ${asset.file_name}`}
                      className="rounded border border-border p-1.5 text-subtle hover:border-red-500/50 hover:text-red-400"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete media file?"
        message={`This permanently removes "${toDelete?.file_name}" from Supabase Storage. Any project or profile referencing its URL will lose that image.`}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
        busy={deleting}
      />
    </div>
  )
}
