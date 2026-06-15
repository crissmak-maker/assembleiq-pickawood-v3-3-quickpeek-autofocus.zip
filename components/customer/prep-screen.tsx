"use client"

import { useState } from "react"
import { Wrench, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import { tools } from "@/lib/assembly-data"

export function PrepScreen({ onContinue }: { onContinue: () => void }) {
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const allReady = checked.size === tools.length

  function toggle(id: string) {
    setChecked((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return (
    <div className="flex flex-col">
      <div className="px-6 pb-2 pt-6">
        <div className="flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          <Wrench className="size-5" aria-hidden />
        </div>
        <h2 className="mt-4 text-xl font-semibold tracking-tight">Before you start</h2>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          Gather these tools and set up your space. Tick each one as you go.
        </p>
      </div>

      <ul className="flex flex-col gap-2 px-6 py-4">
        {tools.map((tool) => {
          const isChecked = checked.has(tool.id)
          return (
            <li key={tool.id}>
              <button
                type="button"
                onClick={() => toggle(tool.id)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors",
                  isChecked ? "border-success/40 bg-success/5" : "border-border bg-card",
                )}
              >
                <Checkbox checked={isChecked} className="mt-0.5 pointer-events-none" tabIndex={-1} />
                <span className="flex flex-col">
                  <span
                    className={cn(
                      "text-sm font-medium",
                      isChecked && "text-muted-foreground line-through",
                    )}
                  >
                    {tool.name}
                  </span>
                  <span className="text-xs text-muted-foreground">{tool.detail}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <div className="mt-auto border-t border-border bg-card px-6 py-5">
        <Button size="lg" className="h-13 w-full text-base" onClick={onContinue}>
          {allReady ? "I'm ready" : "Continue"}
          <ArrowRight className="size-4" />
        </Button>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          {checked.size} of {tools.length} ready
        </p>
      </div>
    </div>
  )
}
