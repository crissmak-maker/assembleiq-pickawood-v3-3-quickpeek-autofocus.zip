"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { TrendingDown } from "lucide-react"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { supportTrend } from "@/lib/dashboard-data"

const config = {
  tickets: { label: "Support tickets", color: "var(--chart-1)" },
  sessions: { label: "Guided sessions", color: "var(--chart-2)" },
} satisfies ChartConfig

export function SupportChart() {
  return (
    <div className="flex flex-col rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-sm font-semibold">Support requests vs. guided sessions</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Tickets fall as more customers assemble with AssembleIQ
          </p>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-success/10 px-2 py-1 text-xs font-medium text-success">
          <TrendingDown className="size-3.5" aria-hidden />
          37% fewer
        </span>
      </div>

      <ChartContainer config={config} className="mt-4 h-56 w-full">
        <AreaChart data={supportTrend} margin={{ left: 0, right: 8, top: 8 }}>
          <defs>
            <linearGradient id="fillTickets" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-tickets)" stopOpacity={0.25} />
              <stop offset="95%" stopColor="var(--color-tickets)" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="fillSessions" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-sessions)" stopOpacity={0.25} />
              <stop offset="95%" stopColor="var(--color-sessions)" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            className="text-xs"
          />
          <YAxis tickLine={false} axisLine={false} width={44} className="text-xs" />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Area
            dataKey="sessions"
            type="monotone"
            stroke="var(--color-sessions)"
            strokeWidth={2}
            fill="url(#fillSessions)"
          />
          <Area
            dataKey="tickets"
            type="monotone"
            stroke="var(--color-tickets)"
            strokeWidth={2}
            fill="url(#fillTickets)"
          />
        </AreaChart>
      </ChartContainer>

      <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-chart-1" />
          Support tickets
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-chart-2" />
          Guided sessions
        </span>
      </div>
    </div>
  )
}
