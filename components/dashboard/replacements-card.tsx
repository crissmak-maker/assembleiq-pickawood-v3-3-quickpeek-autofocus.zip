import { ArrowDown, ArrowUp, Minus, PackageX } from "lucide-react"
import { replacementRequests, replacementSummary } from "@/lib/dashboard-data"
import { cn } from "@/lib/utils"

export function ReplacementsCard() {
  const max = Math.max(...replacementRequests.map((r) => r.requests))
  const fulfillPct = Math.round((replacementSummary.fulfilled / replacementSummary.total) * 100)

  return (
    <div className="flex flex-col rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="flex items-center gap-1.5 text-sm font-semibold">
            <PackageX className="size-4 text-muted-foreground" aria-hidden />
            Replacement part requests
          </h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Logged from the in-app inventory check
          </p>
        </div>
        <span className="text-xs font-medium text-muted-foreground">
          {replacementSummary.total} total
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <Stat label="Fulfilled" value={`${fulfillPct}%`} />
        <Stat label="Avg. delivery" value={replacementSummary.avgFulfillment} />
        <Stat label="Open" value={`${replacementSummary.total - replacementSummary.fulfilled}`} />
      </div>

      <ul className="mt-4 flex flex-col gap-3">
        {replacementRequests.map((r) => {
          const TrendIcon = r.trend === "up" ? ArrowUp : r.trend === "down" ? ArrowDown : Minus
          return (
            <li key={r.part} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <span className="font-medium">{r.part}</span>
                  <span className="rounded bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                    {r.bag}
                  </span>
                  <span
                    className={cn(
                      "rounded px-1.5 py-0.5 text-[10px] font-medium",
                      r.reason === "Missing"
                        ? "bg-warning/15 text-warning"
                        : "bg-destructive/10 text-destructive",
                    )}
                  >
                    {r.reason}
                  </span>
                </span>
                <div className="flex items-center gap-2">
                  <span className="tabular-nums text-muted-foreground">{r.requests}</span>
                  <span
                    className={cn(
                      "flex items-center gap-0.5 text-xs font-medium",
                      r.trend === "up" && "text-destructive",
                      r.trend === "down" && "text-success",
                      r.trend === "flat" && "text-muted-foreground",
                    )}
                  >
                    <TrendIcon className="size-3" aria-hidden />
                    {r.share}%
                  </span>
                </div>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-chart-2"
                  style={{ width: `${(r.requests / max) * 100}%` }}
                />
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col rounded-lg border border-border bg-secondary/40 px-3 py-2.5">
      <span className="text-lg font-semibold tabular-nums leading-none">{value}</span>
      <span className="mt-1 text-[11px] text-muted-foreground">{label}</span>
    </div>
  )
}
