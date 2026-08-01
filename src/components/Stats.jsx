import { content } from "../data/content.js"

export default function Stats() {
  return (
    <div className="inline-flex flex-wrap items-stretch rounded-xl border border-border bg-surface/60 px-2">
      {content.stats.map((stat, index) => (
        <div
          key={stat.label}
          className={`px-5 py-4 ${
            index !== content.stats.length - 1 ? "border-r border-border" : ""
          }`}
        >
          <p className="text-xl font-bold text-primary">{stat.value}</p>
          <p className="mt-1 text-xs text-muted">{stat.label}</p>
        </div>
      ))}
    </div>
  )
}
