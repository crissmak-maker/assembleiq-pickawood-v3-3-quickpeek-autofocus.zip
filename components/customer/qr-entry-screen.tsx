"use client"

import { useEffect, useState } from "react"
import { QRCodeSVG } from "qrcode.react"
import { ScanLine, ArrowRight, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { product } from "@/lib/assembly-data"

export function QrEntryScreen({ onEnter }: { onEnter: () => void }) {
  // Encode a real, scannable deep link. We resolve the live origin on the
  // client so the printed code always points back to this running app.
  const [url, setUrl] = useState("https://assembleiq.app/go/W220")

  useEffect(() => {
    if (typeof window !== "undefined") {
      setUrl(`${window.location.origin}/?p=${product.model.replace(/\s+/g, "")}`)
    }
  }, [])

  return (
    <div className="flex min-h-full flex-col px-6 pb-6 pt-7 text-center">
      <span className="mx-auto flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3 py-1 text-[11px] font-medium text-muted-foreground">
        <ScanLine className="size-3.5 text-primary" aria-hidden />
        Scanned from your assembly leaflet
      </span>

      <h1 className="mt-5 text-2xl font-semibold tracking-tight text-balance">
        Scan to start building
      </h1>
      <p className="mx-auto mt-2 max-w-[17rem] text-pretty text-sm leading-relaxed text-muted-foreground">
        Point your phone camera at the code on your assembly leaflet to open the guide for this exact model.
      </p>

      {/* Printed-leaflet style card */}
      <div className="relative mx-auto mt-5 w-full max-w-[15rem]">
        <div className="rounded-3xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between text-left">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Assembly guide
              </p>
              <p className="text-sm font-semibold tracking-tight">{product.model}</p>
            </div>
            <ScanLine className="size-5 text-primary" aria-hidden />
          </div>

          <div className="mt-4 flex items-center justify-center rounded-2xl border border-border bg-background p-4">
            <QRCodeSVG
              value={url}
              size={128}
              level="M"
              marginSize={0}
              fgColor="#1c2433"
              bgColor="transparent"
              imageSettings={{
                src:
                  "data:image/svg+xml;utf8," +
                  encodeURIComponent(
                    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" rx="8" fill="%23355cc6"/></svg>',
                  ),
                height: 26,
                width: 26,
                excavate: true,
              }}
            />
          </div>

          <p className="mt-3 truncate text-[11px] font-medium text-muted-foreground">
            assembleiq.app/go/{product.model.replace(/\s+/g, "")}
          </p>
        </div>
      </div>

      <div className="mx-auto mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
        <ShieldCheck className="size-3.5 text-success" aria-hidden />
        Verified guide · matches your box label
      </div>

      <div className="mt-auto pt-6">
        <Button size="lg" className="h-13 w-full text-base" onClick={onEnter}>
          Continue on this device
          <ArrowRight className="size-4" />
        </Button>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          Already scanning on your phone? The guide opens automatically.
        </p>
      </div>
    </div>
  )
}
