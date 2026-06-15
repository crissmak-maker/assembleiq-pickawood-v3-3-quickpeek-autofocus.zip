"use client"

import { useRef, useState } from "react"
import { Check, X, CircleHelp, Lightbulb, ArrowRight, RotateCcw, Compass, Ban, Maximize2, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { getPartIcon, getPartImage } from "@/lib/icons"
import { partsById, type Step } from "@/lib/assembly-data"

export type StepPhase = "instruction" | "validate" | "troubleshoot"

type QuickPeekState = {
  id: string
  x: number
  y: number
} | null

function shouldShowNeeds(step: Step) {
  return step.parts.some((sp) => sp.id.startsWith("V") || sp.qty > 1) || step.parts.length > 2
}

function cleanPartName(id: string, name?: string) {
  if (!name) return id
  return name.replace(new RegExp(`^${id}\\s+`, "i"), "")
}

function PartQuickPeek({ peek }: { peek: QuickPeekState }) {
  if (!peek) return null

  const Icon = getPartIcon(peek.id)
  const src = getPartImage(peek.id)
  const part = partsById[peek.id]

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center px-5">
      <div className="animate-quick-peek w-full max-w-[18rem] rounded-[2rem] bg-white/95 p-4 text-center shadow-[0_28px_90px_rgba(15,23,42,0.26)] ring-1 ring-black/5 backdrop-blur-2xl">
        <div className="mx-auto flex h-44 w-full items-center justify-center rounded-[1.5rem] bg-white p-4 ring-1 ring-border/80">
          {src ? <img src={src} alt="" className="h-full w-full object-contain premium-diagram" /> : <Icon className="size-24 text-muted-foreground" aria-hidden />}
        </div>
        <div className="mt-4 flex items-center justify-center gap-2">
          <span className="rounded-full bg-foreground px-3 py-1.5 text-sm font-bold tabular-nums text-background">{peek.id}</span>
          {part?.qty && <span className="rounded-full bg-secondary px-3 py-1.5 text-sm font-semibold tabular-nums text-secondary-foreground">×{part.qty}</span>}
        </div>
        <p className="mt-2 text-[17px] font-semibold leading-tight tracking-tight text-balance">{cleanPartName(peek.id, part?.name)}</p>
        {part?.bag && <p className="mt-1 text-xs font-medium text-muted-foreground">{part.bag}</p>}
      </div>
    </div>
  )
}

function PartThumb({ id, size = "md", onPeekStart, onPeekEnd }: { id: string; size?: "sm" | "md" | "lg"; onPeekStart?: (id: string, x: number, y: number) => void; onPeekEnd?: () => void }) {
  const Icon = getPartIcon(id)
  const src = getPartImage(id)
  const part = partsById[id]
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const sizeClass = size === "lg" ? "size-16" : size === "sm" ? "size-12" : "size-13"

  function clearTimer() {
    if (timer.current) clearTimeout(timer.current)
    timer.current = null
  }

  function startPress(clientX: number, clientY: number) {
    if (!onPeekStart) return
    clearTimer()
    timer.current = setTimeout(() => onPeekStart(id, clientX, clientY), 260)
  }

  function endPress() {
    clearTimer()
    onPeekEnd?.()
  }

  const content = src ? (
    <img src={src} alt={part?.name ?? id} className="h-full w-full object-contain p-1.5 premium-diagram" draggable={false} />
  ) : (
    <Icon className="size-5 text-muted-foreground" aria-hidden />
  )

  return (
    <button
      type="button"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture?.(e.pointerId)
        startPress(e.clientX, e.clientY)
      }}
      onPointerUp={endPress}
      onPointerCancel={endPress}
      onPointerLeave={endPress}
      onContextMenu={(e) => e.preventDefault()}
      className={cn(
        "relative flex shrink-0 touch-none select-none items-center justify-center overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-border transition active:scale-[0.96]",
        sizeClass,
      )}
      aria-label={`Hold to preview ${part?.name ?? id}`}
    >
      {content}
    </button>
  )
}

function FullscreenDiagram({ step, onClose }: { step: Step; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 bg-white" role="dialog" aria-modal="true">
      <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between bg-white/85 px-4 py-3 backdrop-blur-xl">
        <p className="max-w-[75%] truncate text-sm font-medium text-foreground/80">{step.title}</p>
        <button type="button" onClick={onClose} className="flex size-10 items-center justify-center rounded-full bg-secondary text-muted-foreground transition active:scale-95" aria-label="Close drawing">
          <X className="size-4" aria-hidden />
        </button>
      </div>
      <div className="h-full overflow-auto overscroll-contain pt-16" style={{ WebkitOverflowScrolling: "touch", touchAction: "pan-x pan-y pinch-zoom" }}>
        <div className="flex min-h-full min-w-full items-center justify-center p-4">
          <img src={step.image || "/placeholder.svg"} alt="Assembly diagram" className="h-auto w-[190vw] max-w-none premium-diagram sm:w-full" draggable={false} />
        </div>
      </div>
    </div>
  )
}

function DiagramViewer({ step }: { step: Step }) {
  const [showHelp, setShowHelp] = useState(false)
  const [inspect, setInspect] = useState(false)
  const hasFocus = step.parts.length > 0

  return (
    <figure className="mt-4 overflow-hidden rounded-[2rem] bg-white shadow-[0_18px_60px_rgba(15,23,42,0.08)] ring-1 ring-black/5">
      <div className="relative bg-white">
        <button
          type="button"
          onClick={() => setShowHelp((v) => !v)}
          className="absolute right-3 top-3 z-20 flex size-10 items-center justify-center rounded-full bg-white/90 text-foreground shadow-[0_8px_28px_rgba(15,23,42,0.12)] ring-1 ring-black/5 backdrop-blur transition active:scale-95"
          aria-label="Open help for this step"
        >
          <CircleHelp className="size-5" aria-hidden />
          <span className="absolute inset-0 rounded-full ring-4 ring-primary/10" />
        </button>

        <button type="button" onClick={() => setInspect(true)} className="block w-full bg-white text-left" aria-label="Open drawing fullscreen">
          <div className="relative flex h-[64vh] min-h-[455px] items-center justify-center overflow-hidden bg-white p-1.5">
            <img
              key={step.id}
              src={step.image || "/placeholder.svg"}
              alt={`Diagram showing how to ${step.title.toLowerCase()}`}
              className="h-full w-full object-contain premium-diagram animate-step-focus"
              draggable={false}
            />
            {hasFocus && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div key={`focus-${step.id}`} className="animate-focus-ring h-[34%] w-[58%] rounded-[2rem] border-[3px] border-primary/70 bg-primary/10 shadow-[0_0_0_9999px_rgba(255,255,255,0.08)]" />
              </div>
            )}
            <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-foreground/70 shadow-sm ring-1 ring-black/5 backdrop-blur">
              <Maximize2 className="size-3.5" aria-hidden />
              Inspect
            </div>
          </div>
        </button>

        {showHelp && (
          <div className="border-t border-border bg-secondary/35 px-4 py-3">
            <p className="text-sm font-medium text-foreground">Tap the drawing to inspect details. Hold any part code for a quick visual reminder.</p>
          </div>
        )}
      </div>
      {step.orientation && (
        <figcaption className="flex items-start gap-2 border-t border-border bg-accent/35 px-4 py-3">
          <Compass className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          <span className="text-[13px] font-medium leading-snug text-accent-foreground">
            <span className="font-semibold">Orientation: </span>
            {step.orientation}
          </span>
        </figcaption>
      )}
      {inspect && <FullscreenDiagram step={step} onClose={() => setInspect(false)} />}
    </figure>
  )
}

function NeedsCard({ step, onPeekStart, onPeekEnd }: { step: Step; onPeekStart: (id: string, x: number, y: number) => void; onPeekEnd: () => void }) {
  return (
    <div className="mt-4 rounded-[1.5rem] bg-secondary/45 p-3 ring-1 ring-border">
      <p className="px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">What you need</p>
      <ul className="mt-2 grid grid-cols-1 gap-2">
        {step.parts.map((sp) => {
          const part = partsById[sp.id]
          return (
            <li key={sp.id} className="rounded-2xl bg-card p-2.5 shadow-sm ring-1 ring-border/80">
              <div className="flex min-w-0 items-center gap-3">
                <PartThumb id={sp.id} size="sm" onPeekStart={onPeekStart} onPeekEnd={onPeekEnd} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-foreground px-2.5 py-1 text-[11px] font-bold tabular-nums text-background">{sp.id}</span>
                    <span className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-semibold tabular-nums text-secondary-foreground">×{sp.qty}</span>
                  </div>
                  <p className="mt-1 truncate text-xs font-medium text-foreground/75">{cleanPartName(sp.id, part?.name)}</p>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button type="button" className="flex h-10 items-center justify-center gap-1.5 rounded-2xl bg-card text-xs font-semibold text-foreground/75 shadow-sm ring-1 ring-border transition active:scale-[0.98]">
          <AlertTriangle className="size-3.5 text-warning" aria-hidden />
          Missing
        </button>
        <button type="button" className="flex h-10 items-center justify-center gap-1.5 rounded-2xl bg-card text-xs font-semibold text-foreground/75 shadow-sm ring-1 ring-border transition active:scale-[0.98]">
          <AlertTriangle className="size-3.5 text-warning" aria-hidden />
          Damaged
        </button>
      </div>
    </div>
  )
}

export function AssemblyScreen({
  step,
  stepNumber,
  totalSteps,
  phase,
  onDone,
  onAnswer,
  onResolved,
  onReread,
}: {
  step: Step
  stepNumber: number
  totalSteps: number
  phase: StepPhase
  onDone: () => void
  onAnswer: (ok: boolean) => void
  onResolved: () => void
  onReread: () => void
}) {
  const displayNeeds = shouldShowNeeds(step)
  const [peek, setPeek] = useState<QuickPeekState>(null)

  return (
    <div className="flex min-h-full flex-col">
      <div className="flex-1 px-4 pb-4 pt-4">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">{step.stage}</span>
          <span className="text-xs font-medium tabular-nums text-muted-foreground">{stepNumber}/{totalSteps}</span>
        </div>

        <h2 className="mt-3 text-[24px] font-semibold leading-[1.05] tracking-[-0.025em] text-balance">{step.title}</h2>

        {phase === "instruction" && (
          <>
            <DiagramViewer step={step} />

            <div className="mt-4 rounded-[1.5rem] bg-card p-4 shadow-sm ring-1 ring-border/80">
              <p className="text-[15px] leading-relaxed text-foreground/80">{step.instruction}</p>
            </div>

            {displayNeeds && <NeedsCard step={step} onPeekStart={(id, x, y) => setPeek({ id, x, y })} onPeekEnd={() => setPeek(null)} />}

            {step.commonMistake && (
              <div className="mt-4 rounded-[1.5rem] bg-destructive/5 p-3 ring-1 ring-destructive/20">
                <p className="flex items-center gap-1.5 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-destructive">
                  <Ban className="size-3.5" aria-hidden />
                  Avoid this
                </p>
                <div className="mt-2 flex items-center gap-3 rounded-2xl bg-card p-2 ring-1 ring-destructive/10">
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-border">
                    <img src={step.commonMistake.image || "/placeholder.svg"} alt="" className="h-full w-full object-contain p-1 premium-diagram" />
                  </div>
                  <p className="text-[13px] leading-snug text-foreground/80">{step.commonMistake.caption}</p>
                </div>
              </div>
            )}
          </>
        )}

        {phase === "validate" && (
          <div className="mt-4 rounded-[2rem] bg-secondary/35 p-4 text-center ring-1 ring-border">
            <div className="relative mx-auto flex h-[42vh] min-h-[300px] w-full items-center justify-center overflow-hidden rounded-[1.5rem] bg-white p-2 ring-1 ring-border">
              <img src={step.image || "/placeholder.svg"} alt="" className="h-full w-full object-contain premium-diagram" draggable={false} />
            </div>
            <p className="mx-auto mt-4 max-w-[24rem] text-[17px] font-semibold leading-snug tracking-tight text-balance">{step.validation.question}</p>
          </div>
        )}

        {phase === "troubleshoot" && (
          <div className="mt-4">
            <div className="flex items-center gap-2 rounded-2xl bg-warning/10 px-4 py-3 ring-1 ring-warning/25">
              <Lightbulb className="size-4 shrink-0 text-warning" aria-hidden />
              <p className="text-sm font-medium text-foreground/80">Try these checks before taking anything apart.</p>
            </div>
            <ul className="mt-3 flex flex-col gap-2">
              {step.validation.troubleshooting.map((tip, i) => (
                <li key={i} className="flex gap-3 rounded-2xl bg-card p-3.5 text-sm leading-relaxed text-foreground/80 shadow-sm ring-1 ring-border/80">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-[11px] font-semibold text-secondary-foreground">{i + 1}</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="sticky bottom-0 border-t border-border bg-card/95 px-4 py-4 backdrop-blur-xl">
        {phase === "instruction" && (
          <Button size="lg" className="h-13 w-full rounded-2xl text-base" onClick={onDone}>
            <Check className="size-4" />
            Done
          </Button>
        )}

        {phase === "validate" && (
          <div className="grid grid-cols-2 gap-3">
            <Button size="lg" variant="outline" className="h-14 min-w-0 rounded-2xl border-destructive/30 px-2 text-center text-[13px] leading-tight text-destructive hover:bg-destructive/5 hover:text-destructive" onClick={() => onAnswer(false)}>
              <X className="size-4 shrink-0" />
              <span className="min-w-0 whitespace-normal leading-tight">Something wrong</span>
            </Button>
            <Button size="lg" className="h-14 min-w-0 rounded-2xl bg-success px-2 text-center text-[13px] leading-tight text-success-foreground hover:bg-success/90" onClick={() => onAnswer(true)}>
              <Check className="size-4 shrink-0" />
              <span className="min-w-0 whitespace-normal leading-tight">Looks correct</span>
            </Button>
          </div>
        )}

        {phase === "troubleshoot" && (
          <div className="flex flex-col gap-2.5">
            <Button size="lg" className="h-13 w-full rounded-2xl text-base" onClick={onResolved}>
              It&apos;s fixed — continue
              <ArrowRight className="size-4" />
            </Button>
            <Button size="lg" variant="ghost" className="h-11 w-full rounded-2xl text-sm text-muted-foreground" onClick={onReread}>
              <RotateCcw className="size-4" />
              Show me again
            </Button>
          </div>
        )}
      </div>

      <PartQuickPeek peek={peek} />
    </div>
  )
}
