// Clean typographic + architectural SVG covers used honestly until real
// project screenshots are uploaded via /admin Media Library.

function VariantPattern({ variant }) {
  switch (variant) {
    case "ml-pipeline":
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
          <line x1="56" y1="90" x2="146" y2="90" stroke="#32323c" strokeWidth="1.4" />
          <line x1="214" y1="90" x2="304" y2="90" stroke="#32323c" strokeWidth="1.4" />
          <circle cx="56" cy="90" r="18" fill="#111114" stroke="#d6a86e" strokeOpacity="0.55" />
          <rect x="146" y="64" width="68" height="52" rx="6" fill="#111114" stroke="#d6a86e" />
          <rect x="278" y="68" width="52" height="44" rx="6" fill="#111114" stroke="#32323c" />
          <text x="180" y="94" textAnchor="middle" fill="#d6a86e" fontSize="11" fontFamily="JetBrains Mono, monospace">RF</text>
          <text x="56" y="94" textAnchor="middle" fill="#a3a3ad" fontSize="9.5" fontFamily="JetBrains Mono, monospace">API</text>
          <text x="304" y="94" textAnchor="middle" fill="#a3a3ad" fontSize="9.5" fontFamily="JetBrains Mono, monospace">UI</text>
          <path d="M 30 150 Q 110 148 160 132 T 330 116" fill="none" stroke="#b59672" strokeOpacity="0.32" strokeWidth="1.4" />
        </svg>
      )
    case "genai-nodes":
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
          <line x1="90" y1="62" x2="180" y2="90" stroke="#32323c" strokeWidth="1.4" />
          <line x1="90" y1="118" x2="180" y2="90" stroke="#32323c" strokeWidth="1.4" />
          <line x1="180" y1="90" x2="270" y2="62" stroke="#d6a86e" strokeOpacity="0.55" strokeWidth="1.4" />
          <line x1="180" y1="90" x2="270" y2="118" stroke="#b59672" strokeOpacity="0.4" strokeWidth="1.4" />
          <circle cx="90" cy="62" r="14" fill="#111114" stroke="#32323c" />
          <circle cx="90" cy="118" r="14" fill="#111114" stroke="#32323c" />
          <circle cx="180" cy="90" r="24" fill="#111114" stroke="#d6a86e" />
          <circle cx="270" cy="62" r="14" fill="#111114" stroke="#d6a86e" strokeOpacity="0.6" />
          <circle cx="270" cy="118" r="14" fill="#111114" stroke="#b59672" strokeOpacity="0.5" />
          <text x="180" y="94" textAnchor="middle" fill="#d6a86e" fontSize="10" fontFamily="JetBrains Mono, monospace">LLM</text>
        </svg>
      )
    case "code-system":
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
          <rect x="44" y="38" width="272" height="104" rx="6" fill="#111114" stroke="#282832" />
          <line x1="44" y1="62" x2="316" y2="62" stroke="#23232a" />
          <circle cx="60" cy="50" r="3" fill="#32323c" />
          <circle cx="72" cy="50" r="3" fill="#32323c" />
          <circle cx="84" cy="50" r="3" fill="#d6a86e" />
          <rect x="64" y="78" width="90" height="6" rx="2" fill="#d6a86e" fillOpacity="0.55" />
          <rect x="64" y="94" width="160" height="6" rx="2" fill="#32323c" />
          <rect x="80" y="110" width="120" height="6" rx="2" fill="#282832" />
          <rect x="64" y="124" width="60" height="6" rx="2" fill="#b59672" fillOpacity="0.45" />
        </svg>
      )
    case "flow-mobile":
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
          <rect x="136" y="20" width="88" height="140" rx="14" fill="#111114" stroke="#32323c" strokeWidth="1.4" />
          <rect x="164" y="29" width="32" height="4" rx="2" fill="#282832" />
          <rect x="150" y="48" width="60" height="22" rx="4" fill="#17171c" stroke="#d6a86e" strokeOpacity="0.55" />
          <rect x="150" y="78" width="60" height="14" rx="3" fill="#17171c" stroke="#23232a" />
          <rect x="150" y="100" width="60" height="14" rx="3" fill="#17171c" stroke="#23232a" />
          <rect x="150" y="122" width="40" height="14" rx="3" fill="#17171c" stroke="#23232a" />
          <circle cx="96" cy="90" r="10" fill="none" stroke="#b59672" strokeOpacity="0.38" />
          <line x1="106" y1="90" x2="136" y2="90" stroke="#32323c" strokeDasharray="3 3" />
          <line x1="224" y1="60" x2="262" y2="60" stroke="#32323c" strokeDasharray="3 3" />
          <circle cx="272" cy="60" r="10" fill="none" stroke="#d6a86e" strokeOpacity="0.38" />
        </svg>
      )
    case "data-stream":
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
          <path d="M 24 120 Q 96 60 180 96 T 336 68" fill="none" stroke="#d6a86e" strokeOpacity="0.4" strokeWidth="1.4" />
          <path d="M 24 134 Q 108 100 192 114 T 336 96" fill="none" stroke="#b59672" strokeOpacity="0.3" strokeWidth="1.2" />
          <circle cx="102" cy="88" r="3" fill="#d4d4dc" fillOpacity="0.7" />
          <circle cx="180" cy="96" r="4" fill="#d6a86e" />
          <circle cx="268" cy="84" r="3" fill="#b59672" fillOpacity="0.7" />
          <rect x="134" y="42" width="92" height="24" rx="4" fill="#111114" stroke="#282832" />
          <text x="180" y="58" textAnchor="middle" fill="#a3a3ad" fontSize="9.5" fontFamily="JetBrains Mono, monospace">DRAFT</text>
        </svg>
      )
    case "vision-matrix":
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
          <rect x="120" y="34" width="120" height="112" rx="4" fill="#111114" stroke="#282832" />
          <path d="M 136 60 L 136 46 L 150 46" fill="none" stroke="#d6a86e" strokeWidth="1.4" />
          <path d="M 224 60 L 224 46 L 210 46" fill="none" stroke="#d6a86e" strokeWidth="1.4" />
          <path d="M 136 120 L 136 134 L 150 134" fill="none" stroke="#d6a86e" strokeWidth="1.4" />
          <path d="M 224 120 L 224 134 L 210 134" fill="none" stroke="#d6a86e" strokeWidth="1.4" />
          <rect x="150" y="64" width="60" height="52" rx="2" fill="none" stroke="#32323c" strokeDasharray="3 3" />
          <line x1="120" y1="90" x2="240" y2="90" stroke="#b59672" strokeOpacity="0.24" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
          <rect x="38" y="30" width="284" height="120" rx="6" fill="#111114" stroke="#282832" />
          <rect x="52" y="46" width="68" height="88" rx="4" fill="#17171c" stroke="#23232a" />
          <rect x="132" y="46" width="176" height="28" rx="4" fill="#17171c" stroke="#d6a86e" strokeOpacity="0.45" />
          <rect x="132" y="84" width="84" height="50" rx="4" fill="#17171c" stroke="#23232a" />
          <rect x="224" y="84" width="84" height="50" rx="4" fill="#17171c" stroke="#23232a" />
        </svg>
      )
  }
}

export default function ProjectCover({ project }) {
  const realUrl = project.coverImage || project.screenshots?.[0]?.src
  const altText = project.screenshots?.[0]?.alt || `${project.title} preview`
  if (realUrl) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-card">
        <img
          src={realUrl}
          alt={altText}
          width={project.screenshots?.[0]?.width || 1280}
          height={project.screenshots?.[0]?.height || 720}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
      </div>
    )
  }

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-[#0c0c0f] editorial-grid">
      <div className="h-full w-full p-2 opacity-95 transition-transform duration-500 group-hover:scale-[1.02]">
        <VariantPattern variant={project.coverVariant} />
      </div>
      <div className="absolute top-3 left-4 font-mono text-[10px] tracking-[0.16em] text-subtle">
        {project.index}
      </div>
      <div className="absolute bottom-3 right-4 rounded border border-border bg-background/85 px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-muted">
        {project.coverLabel}
      </div>
    </div>
  )
}
