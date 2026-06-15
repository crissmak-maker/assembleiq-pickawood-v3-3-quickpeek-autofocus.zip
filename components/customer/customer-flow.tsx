"use client"

import { useMemo, useState } from "react"
import { Boxes } from "lucide-react"
import { StageProgress } from "./stage-progress"
import { QrEntryScreen } from "./qr-entry-screen"
import { LandingScreen } from "./landing-screen"
import { PrepScreen } from "./prep-screen"
import { InventoryScreen } from "./inventory-screen"
import { AssemblyScreen, type StepPhase } from "./assembly-screen"
import { CompleteScreen } from "./complete-screen"
import { STAGES, product, steps, type Stage } from "@/lib/assembly-data"

type Phase = "scan" | "landing" | "prep" | "inventory" | "assembly" | "complete"

export function CustomerFlow() {
  const [phase, setPhase] = useState<Phase>("scan")
  const [stepIndex, setStepIndex] = useState(0)
  const [stepPhase, setStepPhase] = useState<StepPhase>("instruction")
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [elapsed, setElapsed] = useState("—")

  const showProgress = phase === "assembly" || phase === "complete"

  const { currentStage, completedStages } = useMemo(() => {
    if (phase === "complete") {
      return { currentStage: STAGES[STAGES.length - 1] as Stage, completedStages: new Set(STAGES) }
    }
    const stage = steps[stepIndex]?.stage ?? STAGES[0]
    const completed = new Set<Stage>()
    for (const s of STAGES) {
      const stageSteps = steps.filter((st) => st.stage === s)
      const lastIndex = steps.indexOf(stageSteps[stageSteps.length - 1])
      if (lastIndex < stepIndex) completed.add(s)
    }
    return { currentStage: stage, completedStages: completed }
  }, [phase, stepIndex])

  function startAssembly() {
    setStepIndex(0)
    setStepPhase("instruction")
    setStartedAt(Date.now())
    setPhase("assembly")
  }

  function answer(ok: boolean) {
    if (ok) {
      if (stepIndex + 1 >= steps.length) {
        if (startedAt) {
          const mins = Math.max(1, Math.round((Date.now() - startedAt) / 60000))
          setElapsed(`${mins} min`)
        } else {
          setElapsed("52 min")
        }
        setPhase("complete")
      } else {
        setStepIndex((i) => i + 1)
        setStepPhase("instruction")
        scrollTop()
      }
    } else {
      setStepPhase("troubleshoot")
      scrollTop()
    }
  }

  function restart() {
    setPhase("landing")
    setStepIndex(0)
    setStepPhase("instruction")
    setStartedAt(null)
    setElapsed("—")
  }

  function scrollTop() {
    document.getElementById("flow-scroll")?.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="flex h-full flex-col">
      <header className="z-10 shrink-0 border-b border-border bg-card/80 px-6 pb-3 pt-7 backdrop-blur">
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Boxes className="size-4" aria-hidden />
          </div>
          <span className="text-sm font-semibold tracking-tight">AssembleIQ</span>
          <span className="ml-auto text-xs font-medium text-muted-foreground">
            {product.name}
          </span>
        </div>
        {showProgress && (
          <div className="mt-3">
            <StageProgress currentStage={currentStage} completedStages={completedStages} />
          </div>
        )}
      </header>

      <div id="flow-scroll" className="flex flex-1 flex-col overflow-y-auto">
        {phase === "scan" && <QrEntryScreen onEnter={() => setPhase("landing")} />}
        {phase === "landing" && <LandingScreen onStart={() => setPhase("prep")} />}
        {phase === "prep" && <PrepScreen onContinue={() => setPhase("inventory")} />}
        {phase === "inventory" && <InventoryScreen onContinue={startAssembly} />}
        {phase === "assembly" && (
          <AssemblyScreen
            step={steps[stepIndex]}
            stepNumber={stepIndex + 1}
            totalSteps={steps.length}
            phase={stepPhase}
            onDone={() => {
              setStepPhase("validate")
              scrollTop()
            }}
            onAnswer={answer}
            onResolved={() => answer(true)}
            onReread={() => {
              setStepPhase("instruction")
              scrollTop()
            }}
          />
        )}
        {phase === "complete" && <CompleteScreen elapsedLabel={elapsed} onRestart={restart} />}
      </div>
    </div>
  )
}
