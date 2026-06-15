import { TriangleAlert } from "lucide-react"
import { products } from "@/lib/dashboard-data"
import { cn } from "@/lib/utils"

const difficultyStyle: Record<string, string> = {
  Easy: "bg-success/10 text-success",
  Medium: "bg-warning/15 text-warning-foreground",
  Hard: "bg-destructive/10 text-destructive",
}

export function ProductsTable() {
  const worst = [...products].sort((a, b) => b.issueRate - a.issueRate)[0]

  return (
    <div className="flex flex-col rounded-xl border border-border bg-card">
      <div className="flex items-start justify-between border-b border-border p-5">
        <div>
          <h3 className="text-sm font-semibold">Products by issue rate</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Share of sessions that hit at least one failed check
          </p>
        </div>
        <span className="flex items-center gap-1.5 rounded-lg bg-destructive/10 px-2.5 py-1.5 text-xs font-medium text-destructive">
          <TriangleAlert className="size-3.5" aria-hidden />
          Most problematic: {worst.name}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th className="px-5 py-2.5 font-medium">Product</th>
              <th className="px-5 py-2.5 font-medium">Sessions</th>
              <th className="px-5 py-2.5 font-medium">Issue rate</th>
              <th className="px-5 py-2.5 font-medium">Avg. time</th>
              <th className="px-5 py-2.5 font-medium">Difficulty</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.model} className="border-b border-border last:border-0">
                <td className="px-5 py-3">
                  <div className="flex flex-col">
                    <span className="font-medium">{p.name}</span>
                    <span className="text-xs text-muted-foreground">{p.model}</span>
                  </div>
                </td>
                <td className="px-5 py-3 tabular-nums text-muted-foreground">
                  {p.sessions.toLocaleString()}
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-16 overflow-hidden rounded-full bg-secondary">
                      <div
                        className={cn(
                          "h-full rounded-full",
                          p.issueRate >= 20 ? "bg-destructive" : "bg-chart-1",
                        )}
                        style={{ width: `${Math.min(p.issueRate * 3, 100)}%` }}
                      />
                    </div>
                    <span className="tabular-nums">{p.issueRate}%</span>
                  </div>
                </td>
                <td className="px-5 py-3 tabular-nums text-muted-foreground">{p.avgTime}</td>
                <td className="px-5 py-3">
                  <span
                    className={cn(
                      "rounded-md px-2 py-0.5 text-xs font-medium",
                      difficultyStyle[p.difficulty],
                    )}
                  >
                    {p.difficulty}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
