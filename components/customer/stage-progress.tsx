"use client"

import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { STAGES, type Stage } from "@/lib/assembly-data"

export function StageProgress({
  currentStage,
  completedStages,
}: {
  currentStage: Stage
  completedStages: Set<Stage>
}) {
  const currentIndex = STAGES.indexOf(currentStage)

  return (
    <div className="flex items-center gap-2">
      {STAGES.map((stage, i) => {
        const done = completedStages.has(stage)
        const active = i === currentIndex
        return (
          <div key={stage} className="flex flex-1 flex-col gap-1.5">
            <div
              className={cn(
                "h-1.5 rounded-full transition-colors",
                done && "bg-success",
                active && !done && "bg-primary",
                !done && !active && "bg-border",
              )}
            />
            <div className="flex items-center gap-1">
              {done && <Check className="size-3 text-success" aria-hidden />}
              <span
                className={cn(
                  "text-[11px] font-medium leading-none",
                  active ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {stage}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
