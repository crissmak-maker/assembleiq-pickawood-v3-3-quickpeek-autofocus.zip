import { Clock, CircleCheck, LifeBuoy, Activity, ArrowDownRight, ArrowUpRight } from "lucide-react"
import { kpis, secondaryKpis, type Kpi } from "@/lib/dashboard-data"

const cards: { label: string; icon: typeof Clock; data: Kpi; positiveIsDown: boolean }[] = [
  { label: "Avg. assembly time", icon: Clock, data: kpis.avgAssemblyTime, positiveIsDown: true },
  { label: "Completion rate", icon: CircleCheck, data: kpis.completionRate, positiveIsDown: false },
  { label: "Support requests", icon: LifeBuoy, data: kpis.supportReduction, positiveIsDown: false },
  { label: "Active sessions", icon: Activity, data: kpis.activeSessions, positiveIsDown: false },
]

function Sparkline({ points, good }: { points: number[]; good: boolean }) {
  const w = 96
  const h = 32
  const min = Math.min(...points)
  const max = Math.max(...points)
  const range = max - min || 1
  const coords = points.map((p, i) => {
    const x = (i / (points.length - 1)) * w
    const y = h - ((p - min) / range) * (h - 4) - 2
    return [x, y] as const
  })
  const line = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ")
  const area = `${line} L${w},${h} L0,${h} Z`
  const stroke = good ? "var(--color-success)" : "var(--color-destructive)"
  const id = `spark-${points.join("-").slice(0, 12)}`
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.18" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={coords[coords.length - 1][0]} cy={coords[coords.length - 1][1]} r="2.25" fill={stroke} />
    </svg>
  )
}

export function KpiCards() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon
          const delta = card.data.delta
          const isGood = card.positiveIsDown ? delta < 0 : delta > 0
          const TrendIcon = delta < 0 ? ArrowDownRight : ArrowUpRight
          return (
            <div
              key={card.label}
              className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{card.label}</span>
                <span className="flex size-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                  <Icon className="size-4" aria-hidden />
                </span>
              </div>
              <div className="flex items-end justify-between gap-2">
                <span className="text-3xl font-semibold tracking-tight tabular-nums">
                  {card.data.value}
                </span>
                <Sparkline points={card.data.spark} good={isGood} />
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={
                    "flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-medium " +
                    (isGood
                      ? "bg-success/10 text-success"
                      : "bg-destructive/10 text-destructive")
                  }
                >
                  <TrendIcon className="size-3.5" aria-hidden />
                  {Math.abs(delta)}
                  {card.label === "Active sessions" ? "" : "%"}
                </span>
                <span className="text-xs text-muted-foreground">{card.data.deltaLabel}</span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3 xl:grid-cols-5">
        {secondaryKpis.map((kpi) => {
          const good = kpi.invertGood ? kpi.delta < 0 : kpi.delta > 0
          const TrendIcon = kpi.delta < 0 ? ArrowDownRight : ArrowUpRight
          return (
            <div key={kpi.label} className="flex flex-col gap-1 bg-card p-4">
              <span className="text-xs text-muted-foreground">{kpi.label}</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-semibold tracking-tight tabular-nums">{kpi.value}</span>
                <span
                  className={
                    "flex items-center text-[11px] font-medium " +
                    (good ? "text-success" : "text-destructive")
                  }
                >
                  <TrendIcon className="size-3" aria-hidden />
                  {Math.abs(kpi.delta)}
                </span>
              </div>
              <span className="text-[11px] text-muted-foreground">{kpi.sub}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
