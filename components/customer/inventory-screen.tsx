"use client"

import { useMemo, useRef, useState } from "react"
import { PackageCheck, ArrowRight, Check, PackageX, Truck, Minus, Plus, X, CircleHelp, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { getPartIcon, getPartImage } from "@/lib/icons"
import { parts } from "@/lib/assembly-data"

type Reason = "missing" | "damaged"
type RequestState = { reason: Reason; qty: number; ticket: string }

function makeTicket() {
  return `RPL-${Math.floor(10000 + Math.random() * 89999)}`
}

function cleanPartName(id: string, name: string) {
  return name.replace(new RegExp(`^${id}\\s+`, "i"), "")
}

function PartVisual({ id, name, onOpen }: { id: string; name: string; onOpen: () => void }) {
  const Icon = getPartIcon(id)
  const src = getPartImage(id)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  function startPress() {
    timer.current = setTimeout(onOpen, 420)
  }

  function endPress() {
    if (timer.current) clearTimeout(timer.current)
    timer.current = null
  }

  return (
    <button
      type="button"
      onClick={onOpen}
      onTouchStart={startPress}
      onTouchEnd={endPress}
      onTouchCancel={endPress}
      onMouseDown={startPress}
      onMouseUp={endPress}
      onMouseLeave={endPress}
      className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-border transition active:scale-[0.97]"
      aria-label={`Open diagram for ${name}`}
    >
      {src ? <img src={src} alt="" className="h-full w-full object-contain p-1.5 premium-diagram" /> : <Icon className="size-5 text-muted-foreground" aria-hidden />}
    </button>
  )
}

function PartDiagramSheet({ part, onClose }: { part: { id: string; name: string; qty: number; bag?: string }; onClose: () => void }) {
  const Icon = getPartIcon(part.id)
  const src = getPartImage(part.id)
  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/40 px-3 pb-3" role="dialog" aria-modal="true">
      <button type="button" className="absolute inset-0" onClick={onClose} aria-label="Close part diagram" />
      <div className="relative w-full overflow-hidden rounded-[2rem] bg-card p-5 shadow-2xl ring-1 ring-black/5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="rounded-full bg-foreground px-2.5 py-1 text-sm font-bold tabular-nums text-background">{part.id}</span>
              <span className="rounded-full bg-secondary px-2.5 py-1 text-sm font-semibold tabular-nums text-secondary-foreground">×{part.qty}</span>
            </div>
            <h3 className="mt-3 text-xl font-semibold leading-tight tracking-tight">{cleanPartName(part.id, part.name)}</h3>
            {part.bag && <p className="mt-1 text-sm text-muted-foreground">Bag: {part.bag}</p>}
          </div>
          <button type="button" onClick={onClose} className="flex size-10 items-center justify-center rounded-full bg-secondary text-muted-foreground transition active:scale-95" aria-label="Close">
            <X className="size-4" aria-hidden />
          </button>
        </div>
        <div className="mt-5 flex h-[38vh] min-h-[240px] items-center justify-center rounded-[1.5rem] bg-white p-5 ring-1 ring-border">
          {src ? <img src={src} alt={part.name} className="h-full w-full object-contain premium-diagram" /> : <Icon className="size-24 text-muted-foreground" aria-hidden />}
        </div>
        
      </div>
    </div>
  )
}

export function InventoryScreen({ onContinue }: { onContinue: () => void }) {
  const [present, setPresent] = useState<Set<string>>(new Set())
  const [requests, setRequests] = useState<Record<string, RequestState>>({})
  const [openReport, setOpenReport] = useState<string | null>(null)
  const [selectedPartId, setSelectedPartId] = useState<string | null>(null)

  const requestIds = Object.keys(requests)
  const resolved = useMemo(() => {
    const set = new Set(present)
    requestIds.forEach((id) => set.add(id))
    return set
  }, [present, requestIds])

  const allResolved = resolved.size === parts.length
  const pct = Math.round((resolved.size / parts.length) * 100)

  function togglePresent(id: string) {
    setPresent((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  function submitRequest(id: string, reason: Reason, qty: number) {
    setRequests((prev) => ({ ...prev, [id]: { reason, qty, ticket: makeTicket() } }))
    setPresent((prev) => {
      const next = new Set(prev)
      next.delete(id)
      return next
    })
    setOpenReport(null)
  }

  function cancelRequest(id: string) {
    setRequests((prev) => {
      const next = { ...prev }
      delete next[id]
      return next
    })
  }

  return (
    <div className="flex flex-col">
      <div className="px-5 pb-3 pt-5">
        <div className="flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          <PackageCheck className="size-5" aria-hidden />
        </div>
        <h2 className="mt-4 text-xl font-semibold tracking-tight">Check your parts</h2>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          Tap each item once you&apos;ve found it. Use the question mark only when something is missing, damaged or unclear.
        </p>
        <div className="mt-4 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
            <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${pct}%` }} />
          </div>
          <span className="text-xs font-medium tabular-nums text-muted-foreground">{resolved.size}/{parts.length}</span>
        </div>
      </div>

      {requestIds.length > 0 && (
        <div className="mx-5 mb-1 rounded-xl border border-primary/30 bg-primary/5 p-3">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-primary">
            <Truck className="size-3.5" aria-hidden />
            {requestIds.length} replacement {requestIds.length === 1 ? "part" : "parts"} on the way
          </p>
          <p className="mt-1 text-[12px] leading-snug text-muted-foreground">We&apos;ve logged your request with the manufacturer.</p>
        </div>
      )}

      <ul className="flex flex-col gap-2 px-5 py-3">
        {parts.map((part) => {
          const isPresent = present.has(part.id)
          const request = requests[part.id]
          const isOpen = openReport === part.id

          return (
            <li
              key={part.id}
              className={cn(
                "overflow-hidden rounded-2xl border transition-colors",
                request ? "border-primary/40 bg-primary/5" : isPresent ? "border-success/40 bg-success/5" : "border-border bg-card",
              )}
            >
              <div className="flex items-start gap-3 p-3.5">
                <button
                  type="button"
                  onClick={() => !request && togglePresent(part.id)}
                  disabled={!!request}
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl border transition-colors",
                    request ? "border-primary/40 bg-primary/10 text-primary" : isPresent ? "border-success bg-success text-success-foreground" : "border-border bg-secondary text-muted-foreground",
                  )}
                  aria-label={request ? "Replacement requested" : isPresent ? "Mark as not found" : "Mark as found"}
                >
                  {request ? <Truck className="size-4" aria-hidden /> : isPresent ? <Check className="size-4" aria-hidden /> : <span className="text-xs font-semibold">✓</span>}
                </button>

                <PartVisual id={part.id} name={part.name} onOpen={() => setSelectedPartId(part.id)} />

                <div className="min-w-0 flex-1 pt-0.5">
                  <div className="flex flex-wrap items-center gap-1.5 pr-1">
                    <span className="rounded-full bg-foreground px-2 py-0.5 text-[11px] font-bold tabular-nums text-background">{part.id}</span>
                    {part.bag && <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-muted-foreground">{part.bag}</span>}
                  </div>
                  <p className={cn("mt-1 text-sm font-medium leading-snug", (isPresent || request) && "text-foreground/70")}>{cleanPartName(part.id, part.name)}</p>
                  {request && (
                    <span className="mt-1 block text-[12px] font-medium text-primary">
                      {request.reason === "missing" ? "Missing" : "Damaged"} ×{request.qty} · {request.ticket}
                    </span>
                  )}
                </div>

                {request ? (
                  <button type="button" onClick={() => cancelRequest(part.id)} className="rounded-md p-1 text-muted-foreground hover:bg-secondary hover:text-foreground" aria-label="Cancel replacement request">
                    <X className="size-4" aria-hidden />
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold tabular-nums text-secondary-foreground">×{part.qty}</span>
                    <button
                      type="button"
                      onClick={() => setOpenReport(isOpen ? null : part.id)}
                      className={cn(
                        "flex size-9 items-center justify-center rounded-full border bg-white text-primary shadow-sm transition active:scale-95",
                        isOpen ? "ring-2 ring-primary/25" : "",
                      )}
                      aria-label="Open part help"
                    >
                      <CircleHelp className="size-4" aria-hidden />
                    </button>
                  </div>
                )}
              </div>

              {isOpen && !request && <ReportPanel maxQty={part.qty} onCancel={() => setOpenReport(null)} onSubmit={(reason, qty) => submitRequest(part.id, reason, qty)} />}
            </li>
          )
        })}
      </ul>

      {selectedPartId && parts.find((p) => p.id === selectedPartId) && (
        <PartDiagramSheet part={parts.find((p) => p.id === selectedPartId)!} onClose={() => setSelectedPartId(null)} />
      )}

      <div className="sticky bottom-0 mt-auto border-t border-border bg-card/95 px-5 py-5 backdrop-blur-xl">
        <Button size="lg" className="h-13 w-full rounded-2xl text-base" disabled={!allResolved} onClick={onContinue}>
          {allResolved ? "Start building" : "Check off every part to continue"}
          {allResolved && <ArrowRight className="size-4" />}
        </Button>
      </div>
    </div>
  )
}

function ReportPanel({ maxQty, onSubmit, onCancel }: { maxQty: number; onSubmit: (reason: Reason, qty: number) => void; onCancel: () => void }) {
  const [reason, setReason] = useState<Reason>("missing")
  const [qty, setQty] = useState(1)

  return (
    <div className="border-t border-border bg-secondary/30 px-3.5 py-3">
      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        <PackageX className="size-3.5" aria-hidden />
        Help with this part
      </p>

      <div className="mt-2.5 grid grid-cols-2 gap-2">
        {(["missing", "damaged"] as Reason[]).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setReason(r)}
            className={cn("rounded-2xl px-3 py-2.5 text-sm font-semibold capitalize transition-colors ring-1", reason === r ? "bg-foreground text-background ring-foreground" : "bg-card text-muted-foreground ring-border")}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="mt-2.5 flex items-center justify-between rounded-2xl bg-card px-3 py-2 ring-1 ring-border">
        <span className="text-sm text-muted-foreground">How many?</span>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex size-7 items-center justify-center rounded-md border border-border text-foreground disabled:opacity-40" disabled={qty <= 1} aria-label="Decrease quantity">
            <Minus className="size-3.5" aria-hidden />
          </button>
          <span className="w-5 text-center text-sm font-semibold tabular-nums">{qty}</span>
          <button type="button" onClick={() => setQty((q) => Math.min(maxQty, q + 1))} className="flex size-7 items-center justify-center rounded-md border border-border text-foreground disabled:opacity-40" disabled={qty >= maxQty} aria-label="Increase quantity">
            <Plus className="size-3.5" aria-hidden />
          </button>
        </div>
      </div>

      <div className="mt-2.5 flex gap-2">
        <Button variant="ghost" className="h-11 flex-1 rounded-2xl text-sm text-muted-foreground" onClick={onCancel}>Cancel</Button>
        <Button className="h-11 flex-1 rounded-2xl text-sm" onClick={() => onSubmit(reason, qty)}>
          Request
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  )
}
