import { useState } from "react"
import { Check, Copy } from "lucide-react"

export default function CodeBlock({ code, language = "text", filename }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="my-6 overflow-hidden rounded-lg border border-border bg-[#0d100e]">
      <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2">
        <div className="flex items-center gap-2 font-mono text-xs text-muted">
          {filename && <span className="text-foreground/90">{filename}</span>}
          {filename && <span className="text-border-strong">/</span>}
          <span className="uppercase tracking-wider text-subtle">{language}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="inline-flex items-center gap-1.5 rounded px-2 py-1 font-mono text-[11px] text-muted transition-colors hover:bg-card hover:text-primary"
        >
          {copied ? <Check size={13} className="text-primary" /> : <Copy size={13} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-foreground/90">
        <code>{code}</code>
      </pre>
    </div>
  )
}
