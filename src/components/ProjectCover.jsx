// Clean typographic + architectural SVG covers used honestly until real
// project screenshots are added to `public/projects/`.

function VariantPattern({ variant }) {
  switch (variant) {
    case "ml-pipeline":
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
          <line x1="56" y1="90" x2="146" y2="90" stroke="#323b35" strokeWidth="1.5" />
          <line x1="214" y1="90" x2="304" y2="90" stroke="#323b35" strokeWidth="1.5" />
          <circle cx="56" cy="90" r="18" fill="#161a17" stroke="#86ab76" strokeOpacity="0.55" />
          <rect x="146" y="64" width="68" height="52" rx="6" fill="#161a17" stroke="#86ab76" />
          <rect x="278" y="68" width="52" height="44" rx="6" fill="#161a17" stroke="#323b35" />
          <text x="180" y="94" textAnchor="middle" fill="#86ab76" fontSize="11" fontFamily="JetBrains Mono, monospace">RF</text>
          <text x="56" y="94" textAnchor="middle" fill="#959f97" fontSize="9.5" fontFamily="JetBrains Mono, monospace">API</text>
          <text x="304" y="94" textAnchor="middle" fill="#959f97" fontSize="9.5" fontFamily="JetBrains Mono, monospace">UI</text>
          {/* subtle precision-recall mini curve */}
          <path d="M 30 150 Q 110 148 160 132 T 330 116" fill="none" stroke="#86ab76" strokeOpacity="0.28" strokeWidth="1.5" />
        </svg>
      )
    case "genai-nodes":
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
          <line x1="90" y1="62" x2="180" y2="90" stroke="#323b35" strokeWidth="1.5" />
          <line x1="90" y1="118" x2="180" y2="90" stroke="#323b35" strokeWidth="1.5" />
          <line x1="180" y1="90" x2="270" y2="62" stroke="#86ab76" strokeOpacity="0.55" strokeWidth="1.5" />
          <line x1="180" y1="90" x2="270" y2="118" stroke="#323b35" strokeWidth="1.5" />
          <circle cx="90" cy="62" r="14" fill="#161a17" stroke="#323b35" />
          <circle cx="90" cy="118" r="14" fill="#161a17" stroke="#323b35" />
          <circle cx="180" cy="90" r="24" fill="#161a17" stroke="#86ab76" />
          <circle cx="270" cy="62" r="14" fill="#161a17" stroke="#86ab76" strokeOpacity="0.6" />
          <circle cx="270" cy="118" r="14" fill="#161a17" stroke="#323b35" />
          <text x="180" y="94" textAnchor="middle" fill="#86ab76" fontSize="10" fontFamily="JetBrains Mono, monospace">LLM</text>
        </svg>
      )
    case "code-system":
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
          <rect x="44" y="38" width="272" height="104" rx="6" fill="#111412" stroke="#2c352e" />
          <line x1="44" y1="62" x2="316" y2="62" stroke="#232925" />
          <circle cx="60" cy="50" r="3" fill="#323b35" />
          <circle cx="72" cy="50" r="3" fill="#323b35" />
          <circle cx="84" cy="50" r="3" fill="#86ab76" />
          <rect x="64" y="78" width="90" height="6" rx="2" fill="#86ab76" fillOpacity="0.55" />
          <rect x="64" y="94" width="160" height="6" rx="2" fill="#323b35" />
          <rect x="80" y="110" width="120" height="6" rx="2" fill="#2c352e" />
          <rect x="64" y="124" width="60" height="6" rx="2" fill="#86ab76" fillOpacity="0.35" />
        </svg>
      )
    case "flow-mobile":
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
          <rect x="136" y="20" width="88" height="140" rx="14" fill="#111412" stroke="#323b35" strokeWidth="1.5" />
          <rect x="164" y="29" width="32" height="4" rx="2" fill="#2c352e" />
          <rect x="150" y="48" width="60" height="22" rx="4" fill="#161a17" stroke="#86ab76" strokeOpacity="0.55" />
          <rect x="150" y="78" width="60" height="14" rx="3" fill="#161a17" stroke="#232925" />
          <rect x="150" y="100" width="60" height="14" rx="3" fill="#161a17" stroke="#232925" />
          <rect x="150" y="122" width="40" height="14" rx="3" fill="#161a17" stroke="#232925" />
          <circle cx="96" cy="90" r="10" fill="none" stroke="#86ab76" strokeOpacity="0.35" />
          <line x1="106" y1="90" x2="136" y2="90" stroke="#323b35" strokeDasharray="3 3" />
          <line x1="224" y1="60" x2="262" y2="60" stroke="#323b35" strokeDasharray="3 3" />
          <circle cx="272" cy="60" r="10" fill="none" stroke="#323b35" />
        </svg>
      )
    case "vision-matrix":
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
          <rect x="120" y="34" width="120" height="112" rx="4" fill="#111412" stroke="#2c352e" />
          <path d="M 136 60 L 136 46 L 150 46" fill="none" stroke="#86ab76" strokeWidth="1.5" />
          <path d="M 224 60 L 224 46 L 210 46" fill="none" stroke="#86ab76" strokeWidth="1.5" />
          <path d="M 136 120 L 136 134 L 150 134" fill="none" stroke="#86ab76" strokeWidth="1.5" />
          <path d="M 224 120 L 224 134 L 210 134" fill="none" stroke="#86ab76" strokeWidth="1.5" />
          <rect x="150" y="64" width="60" height="52" rx="2" fill="none" stroke="#323b35" strokeDasharray="3 3" />
          <line x1="120" y1="90" x2="240" y2="90" stroke="#86ab76" strokeOpacity="0.22" />
        </svg>
      )
    default:
      // grid-crm
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
          <rect x="38" y="30" width="284" height="120" rx="6" fill="#111412" stroke="#2c352e" />
          <rect x="52" y="46" width="68" height="88" rx="4" fill="#161a17" stroke="#232925" />
          <rect x="132" y="46" width="176" height="28" rx="4" fill="#161a17" stroke="#86ab76" strokeOpacity="0.45" />
          <rect x="132" y="84" width="84" height="50" rx="4" fill="#161a17" stroke="#232925" />
          <rect x="224" y="84" width="84" height="50" rx="4" fill="#161a17" stroke="#232925" />
        </svg>
      )
  }
}

export default function ProjectCover({ project }) {
  const realShot = project.screenshots?.[0]
  if (realShot) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-card">
        <img
          src={realShot.src}
          alt={realShot.alt || project.title}
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
      </div>
    )
  }

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-[#0e110f] editorial-grid">
      <div className="h-full w-full p-2 opacity-90 transition-transform duration-500 group-hover:scale-[1.02]">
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
