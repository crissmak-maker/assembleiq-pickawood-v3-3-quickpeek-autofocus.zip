"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { timeTrend } from "@/lib/dashboard-data"

const config = {
  minutes: { label: "Avg. minutes", color: "var(--chart-1)" },
} satisfies ChartConfig

export function TimeChart() {
  return (
    <div className="flex flex-col rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-sm font-semibold">Average assembly time</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">Median across completed sessions</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-semibold tabular-nums leading-none">52 min</p>
          <p className="mt-1 text-xs font-medium text-success">−19 min since Jan</p>
        </div>
      </div>

      <ChartContainer config={config} className="mt-4 h-44 w-full">
        <LineChart data={timeTrend} margin={{ left: 0, right: 8, top: 8 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            className="text-xs"
          />
          <YAxis tickLine={false} axisLine={false} width={32} domain={[40, 80]} className="text-xs" />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Line
            dataKey="minutes"
            type="monotone"
            stroke="var(--color-minutes)"
            strokeWidth={2.5}
            dot={{ r: 3, fill: "var(--color-minutes)" }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ChartContainer>
    </div>
  )
}
