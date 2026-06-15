"use client"

import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { failuresByStep } from "@/lib/dashboard-data"

const config = {
  failures: { label: "Failed checks", color: "var(--chart-1)" },
} satisfies ChartConfig

export function FailuresChart() {
  const max = Math.max(...failuresByStep.map((d) => d.failures))
  return (
    <div className="flex flex-col rounded-xl border border-border bg-card p-5">
      <div>
        <h3 className="text-sm font-semibold">Where customers get stuck</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Failed validation checks by assembly step — Pickawood Wardrobe
        </p>
      </div>

      <ChartContainer config={config} className="mt-4 h-56 w-full">
        <BarChart data={failuresByStep} margin={{ left: 0, right: 8, top: 8 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis
            dataKey="step"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            interval={0}
            className="text-[10px]"
          />
          <YAxis tickLine={false} axisLine={false} width={32} className="text-xs" />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="failures" radius={[6, 6, 0, 0]}>
            {failuresByStep.map((entry) => (
              <Cell
                key={entry.step}
                fill={entry.failures >= max * 0.6 ? "var(--destructive)" : "var(--chart-1)"}
              />
            ))}
          </Bar>
        </BarChart>
      </ChartContainer>
      <p className="mt-3 text-xs text-muted-foreground">
        <span className="font-medium text-destructive">Hang doors</span> and{" "}
        <span className="font-medium text-destructive">Hinges</span> drive most failed checks —
        door alignment guidance was added in v2.3.
      </p>
    </div>
  )
}
