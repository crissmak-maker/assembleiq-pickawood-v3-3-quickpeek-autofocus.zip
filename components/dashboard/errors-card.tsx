import { ArrowDown, ArrowUp, Minus } from "lucide-react"
import { topErrors } from "@/lib/dashboard-data"
import { cn } from "@/lib/utils"

export function ErrorsCard() {
  const max = Math.max(...topErrors.map((e) => e.count))
  return (
    <div className="flex flex-col rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-sm font-semibold">Top assembly errors</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">Across all products, last 30 days</p>
        </div>
        <span className="text-xs font-medium text-muted-foreground">1,262 flags</span>
      </div>

      <ul className="mt-4 flex flex-col gap-3.5">
        {topErrors.map((err) => {
          const TrendIcon = err.trend === "up" ? ArrowUp : err.trend === "down" ? ArrowDown : Minus
          return (
            <li key={err.name} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{err.name}</span>
                <div className="flex items-center gap-2">
                  <span className="tabular-nums text-muted-foreground">{err.count}</span>
                  <span
                    className={cn(
                      "flex items-center gap-0.5 text-xs font-medium",
                      err.trend === "up" && "text-destructive",
                      err.trend === "down" && "text-success",
                      err.trend === "flat" && "text-muted-foreground",
                    )}
                  >
                    <TrendIcon className="size-3" aria-hidden />
                    {err.share}%
                  </span>
                </div>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-chart-1"
                  style={{ width: `${(err.count / max) * 100}%` }}
                />
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
