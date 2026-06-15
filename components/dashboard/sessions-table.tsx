import { recentSessions } from "@/lib/dashboard-data"
import { cn } from "@/lib/utils"

const statusStyle: Record<string, string> = {
  Completed: "bg-success/10 text-success",
  Abandoned: "bg-destructive/10 text-destructive",
  Support: "bg-warning/15 text-warning-foreground",
}

export function SessionsTable() {
  return (
    <div className="flex flex-col rounded-xl border border-border bg-card">
      <div className="border-b border-border p-5">
        <h3 className="text-sm font-semibold">Recent sessions</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">Live feed of customer assemblies</p>
      </div>
      <ul className="flex flex-col">
        {recentSessions.map((s) => (
          <li
            key={s.id}
            className="flex items-center justify-between gap-3 border-b border-border px-5 py-3 last:border-0"
          >
            <div className="flex flex-col">
              <span className="text-sm font-medium">{s.product}</span>
              <span className="text-xs text-muted-foreground">
                {s.id} · {s.region}
                {s.flagged !== "—" && (
                  <span className="text-destructive"> · {s.flagged}</span>
                )}
              </span>
            </div>
            <div className="flex items-center gap-3">
              {s.time !== "—" && (
                <span className="text-xs tabular-nums text-muted-foreground">{s.time}</span>
              )}
              <span
                className={cn(
                  "rounded-md px-2 py-0.5 text-xs font-medium",
                  statusStyle[s.status],
                )}
              >
                {s.status}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
