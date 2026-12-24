// Editorial SVG cover matching the obsidian-zinc + champagne-amber palette.

export default function PublicationCover({ article }) {
  if (article.coverImage) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-card">
        <img
          src={article.coverImage}
          alt={article.coverAlt || article.title}
          loading="lazy"
          decoding="async"
          width="1200"
          height="675"
          className="h-full w-full object-cover"
        />
      </div>
    )
  }

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-[#0c0c0f] editorial-grid">
      <svg
        viewBox="0 0 640 360"
        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.015]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="pub-glow" cx="72%" cy="38%" r="52%">
            <stop offset="0%" stopColor="rgba(214, 168, 110, 0.14)" />
            <stop offset="60%" stopColor="rgba(181, 150, 114, 0.05)" />
            <stop offset="100%" stopColor="rgba(12, 12, 15, 0)" />
          </radialGradient>
        </defs>
        <rect width="640" height="360" fill="url(#pub-glow)" />

        <path
          d="M 0 270 Q 160 190 320 220 T 640 165"
          fill="none"
          stroke="rgba(214, 168, 110, 0.22)"
          strokeWidth="1.2"
        />
        <path
          d="M 0 296 Q 190 230 370 250 T 640 205"
          fill="none"
          stroke="rgba(212, 212, 220, 0.14)"
          strokeWidth="1"
        />

        <g transform="translate(88, 128)">
          <line x1="76" y1="34" x2="128" y2="34" stroke="#32323c" strokeWidth="1.5" />
          <line x1="204" y1="34" x2="256" y2="34" stroke="#32323c" strokeWidth="1.5" />
          <line x1="332" y1="34" x2="384" y2="34" stroke="#d6a86e" strokeOpacity="0.55" strokeWidth="1.5" />

          <rect x="0" y="10" width="76" height="48" rx="6" fill="#111114" stroke="#32323c" />
          <text x="38" y="38" textAnchor="middle" fill="#a3a3ad" fontSize="11" fontFamily="JetBrains Mono, monospace">
            DATA
          </text>

          <rect x="128" y="10" width="76" height="48" rx="6" fill="#111114" stroke="#d6a86e" strokeOpacity="0.7" />
          <text x="166" y="38" textAnchor="middle" fill="#d6a86e" fontSize="11" fontFamily="JetBrains Mono, monospace">
            MODEL
          </text>

          <rect x="256" y="10" width="76" height="48" rx="6" fill="#111114" stroke="#32323c" />
          <text x="294" y="38" textAnchor="middle" fill="#d4d4dc" fontSize="11" fontFamily="JetBrains Mono, monospace">
            API
          </text>

          <rect x="384" y="10" width="80" height="48" rx="6" fill="#111114" stroke="#b59672" strokeOpacity="0.65" />
          <text x="424" y="38" textAnchor="middle" fill="#d6a86e" fontSize="11" fontFamily="JetBrains Mono, monospace">
            DOCKER
          </text>
        </g>

        <circle cx="164" cy="162" r="2.5" fill="#d6a86e" />
        <circle cx="292" cy="162" r="2.5" fill="#d4d4dc" fillOpacity="0.8" />
        <circle cx="420" cy="162" r="2.5" fill="#b59672" />
      </svg>

      <div className="absolute top-4 left-5 flex items-center gap-2">
        <span className="rounded border border-border-strong bg-background/85 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-silver">
          {article.publication || "Publication"}
        </span>
      </div>

      {article.part && (
        <div className="absolute top-4 right-5 rounded border border-primary/40 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-primary">
          Part {article.part}
          {article.totalParts ? ` of ${article.totalParts}` : ""}
        </div>
      )}

      <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-3">
        {article.series ? (
          <div className="truncate font-mono text-[10.5px] tracking-wide text-muted">
            Series: <span className="text-foreground/90">{article.series}</span>
          </div>
        ) : (
          <span />
        )}
        <div className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
          {article.platform || "Article"}
        </div>
      </div>
    </div>
  )
}
