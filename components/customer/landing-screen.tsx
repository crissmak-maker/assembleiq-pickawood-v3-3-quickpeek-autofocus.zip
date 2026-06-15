"use client"

import Image from "next/image"
import { Clock, Gauge, ListChecks, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { product } from "@/lib/assembly-data"

export function LandingScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col">
      <div className="flex flex-col items-center px-6 pb-6 pt-8 text-center">
        <div className="relative mb-6 aspect-square w-48 overflow-hidden rounded-2xl border border-border bg-secondary">
          <Image
            src="/manual-pages/page-01.png"
            alt={`${product.name} product render`}
            fill
            className="object-contain p-2"
            sizes="192px"
            priority
          />
        </div>

        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          {product.model}
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-balance">
          {product.name}
        </h1>
        <p className="mt-2 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
          {product.blurb}
        </p>

        <div className="mt-6 grid w-full grid-cols-3 gap-2">
          <Stat icon={<Clock className="size-4" />} label="Time" value={product.estimatedTime} />
          <Stat icon={<Gauge className="size-4" />} label="Difficulty" value={product.difficulty} />
          <Stat icon={<ListChecks className="size-4" />} label="Steps" value={`${product.steps}`} />
        </div>
      </div>

      <div className="mt-auto border-t border-border bg-card px-6 py-5">
        <Button size="lg" className="h-13 w-full text-base" onClick={onStart}>
          Start assembly
          <ArrowRight className="size-4" />
        </Button>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          PDF manual transformed into guided assembly logic
        </p>
      </div>
    </div>
  )
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-xl border border-border bg-card px-2 py-3">
      <span className="text-muted-foreground" aria-hidden>
        {icon}
      </span>
      <span className="text-sm font-semibold leading-none">{value}</span>
      <span className="text-[11px] text-muted-foreground">{label}</span>
    </div>
  )
}
