"use client"

import { PartyPopper, Clock, ShieldCheck, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { product } from "@/lib/assembly-data"

export function CompleteScreen({
  elapsedLabel,
  onRestart,
}: {
  elapsedLabel: string
  onRestart: () => void
}) {
  return (
    <div className="flex min-h-full flex-col items-center px-6 pb-6 pt-12 text-center">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-success/15 text-success">
        <PartyPopper className="size-8" aria-hidden />
      </div>
      <h2 className="mt-5 text-2xl font-semibold tracking-tight text-balance">
        Your wardrobe is built
      </h2>
      <p className="mt-2 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
        Nicely done. Give the doors a final test and anchor the unit to the wall before loading it.
      </p>

      <div className="mt-8 grid w-full grid-cols-2 gap-2.5">
        <div className="flex flex-col items-center gap-1 rounded-xl border border-border bg-card px-3 py-4">
          <Clock className="size-4 text-muted-foreground" aria-hidden />
          <span className="text-lg font-semibold leading-none">{elapsedLabel}</span>
          <span className="text-xs text-muted-foreground">Build time</span>
        </div>
        <div className="flex flex-col items-center gap-1 rounded-xl border border-border bg-card px-3 py-4">
          <ShieldCheck className="size-4 text-muted-foreground" aria-hidden />
          <span className="text-lg font-semibold leading-none">{product.steps}/{product.steps}</span>
          <span className="text-xs text-muted-foreground">Steps verified</span>
        </div>
      </div>

      <div className="mt-8 w-full rounded-2xl border border-border bg-secondary/50 p-4 text-left">
        <p className="text-sm font-medium">Anything not quite right?</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          Your feedback on tricky steps is sent to the manufacturer to improve future instructions.
        </p>
      </div>

      <div className="mt-auto w-full pt-8">
        <Button
          size="lg"
          variant="outline"
          className="h-13 w-full text-base"
          onClick={onRestart}
        >
          <RotateCcw className="size-4" />
          Start over
        </Button>
      </div>
    </div>
  )
}
