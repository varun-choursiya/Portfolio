// Clean, restrained ML/systems architecture visual for the Hero section.
// Uses static SVG geometry and crisp labels — no fake terminal or heavy animations.

export default function HeroSystemsDiagram() {
  return (
    <figure
      className="relative overflow-hidden rounded-xl border border-border-strong/80 bg-surface/75 p-6 backdrop-blur-md sm:p-8"
      aria-label="Diagram illustrating an applied machine learning workflow from raw data through evaluation and containerized serving"
    >
      <div className="flex items-center justify-between border-b border-border pb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
          Systems View
        </span>
        <span className="font-mono text-[11px] text-primary">
          data → model → service
        </span>
      </div>

      <svg
        viewBox="0 0 460 320"
        className="mt-4 h-auto w-full"
        role="img"
        aria-label="Applied ML system pipeline diagram"
      >
        <defs>
          <pattern id="hero-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(237,240,236,0.04)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="460" height="320" fill="url(#hero-grid)" rx="6" />

        {/* Connecting paths */}
        <path
          d="M 118 68 L 164 68"
          stroke="#323b35"
          strokeWidth="1.5"
        />
        <polygon points="164,64 172,68 164,72" fill="#86ab76" />

        <path
          d="M 288 68 L 334 68"
          stroke="#323b35"
          strokeWidth="1.5"
        />
        <polygon points="334,64 342,68 334,72" fill="#86ab76" />

        <path
          d="M 396 102 L 396 154 L 236 154 L 236 184"
          fill="none"
          stroke="#323b35"
          strokeWidth="1.5"
        />
        <polygon points="232,184 236,192 240,184" fill="#86ab76" />

        {/* Feedback loop from evaluation back to features */}
        <path
          d="M 164 226 L 68 226 L 68 106"
          fill="none"
          stroke="#86ab76"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <polygon points="64,108 68,100 72,108" fill="#86ab76" fillOpacity="0.7" />

        {/* Serving output branch */}
        <path
          d="M 308 226 L 348 226"
          stroke="#323b35"
          strokeWidth="1.5"
        />
        <polygon points="348,222 356,226 348,230" fill="#86ab76" />

        {/* Node 1: Data & EDA */}
        <rect x="20" y="34" width="98" height="68" rx="6" fill="#161a17" stroke="#2c352e" />
        <text x="32" y="56" fill="#86ab76" fontSize="10" fontFamily="JetBrains Mono, monospace">
          01
        </text>
        <text x="32" y="75" fill="#edf0ec" fontSize="12" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          Data &amp; EDA
        </text>
        <text x="32" y="91" fill="#959f97" fontSize="9.5" fontFamily="Inter, sans-serif">
          SQL · Pandas · NumPy
        </text>

        {/* Node 2: Features & Training */}
        <rect x="172" y="34" width="116" height="68" rx="6" fill="#161a17" stroke="#2c352e" />
        <text x="184" y="56" fill="#86ab76" fontSize="10" fontFamily="JetBrains Mono, monospace">
          02
        </text>
        <text x="184" y="75" fill="#edf0ec" fontSize="12" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          Modeling
        </text>
        <text x="184" y="91" fill="#959f97" fontSize="9.5" fontFamily="Inter, sans-serif">
          Sklearn · TF · LLMs
        </text>

        {/* Node 3: Evaluation */}
        <rect x="342" y="34" width="98" height="68" rx="6" fill="#161a17" stroke="#86ab76" strokeOpacity="0.55" />
        <text x="354" y="56" fill="#86ab76" fontSize="10" fontFamily="JetBrains Mono, monospace">
          03
        </text>
        <text x="354" y="75" fill="#edf0ec" fontSize="12" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          Evaluation
        </text>
        <text x="354" y="91" fill="#959f97" fontSize="9.5" fontFamily="Inter, sans-serif">
          P/R · F1 · ROC-AUC
        </text>

        {/* Node 4: API & Containers */}
        <rect x="164" y="192" width="144" height="68" rx="6" fill="#161a17" stroke="#2c352e" />
        <text x="176" y="214" fill="#86ab76" fontSize="10" fontFamily="JetBrains Mono, monospace">
          04
        </text>
        <text x="176" y="233" fill="#edf0ec" fontSize="12" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          Service Layer
        </text>
        <text x="176" y="249" fill="#959f97" fontSize="9.5" fontFamily="Inter, sans-serif">
          FastAPI · Docker Compose
        </text>

        {/* Node 5: Interface */}
        <rect x="356" y="192" width="84" height="68" rx="6" fill="#161a17" stroke="#2c352e" />
        <text x="368" y="214" fill="#86ab76" fontSize="10" fontFamily="JetBrains Mono, monospace">
          05
        </text>
        <text x="368" y="233" fill="#edf0ec" fontSize="12" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          App UI
        </text>
        <text x="368" y="249" fill="#959f97" fontSize="9.5" fontFamily="Inter, sans-serif">
          React · UI
        </text>

        {/* Feedback label */}
        <rect x="38" y="264" width="110" height="22" rx="4" fill="#111412" stroke="#232925" />
        <text x="48" y="279" fill="#86ab76" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          iterate &amp; document
        </text>

        {/* Subtle signal bars decorative sparkline */}
        <g transform="translate(278, 282)">
          <rect x="0" y="10" width="6" height="8" rx="1" fill="#2c352e" />
          <rect x="12" y="6" width="6" height="12" rx="1" fill="#3b4c39" />
          <rect x="24" y="2" width="6" height="16" rx="1" fill="#86ab76" fillOpacity="0.65" />
          <rect x="36" y="7" width="6" height="11" rx="1" fill="#3b4c39" />
          <rect x="48" y="0" width="6" height="18" rx="1" fill="#86ab76" />
          <text x="64" y="14" fill="#7e8880" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            reproducible
          </text>
        </g>
      </svg>

      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 font-mono text-[11px] text-subtle">
        <span>Focus: practical ML systems &amp; documentation</span>
        <span>varunchoursiya.dev</span>
      </figcaption>
    </figure>
  )
}
