"use client"

import { useState } from "react"
import {
  Boxes,
  LayoutDashboard,
  TriangleAlert,
  Package,
  LifeBuoy,
  Settings,
  Search,
} from "lucide-react"
import { cn } from "@/lib/utils"

const nav = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Assembly issues", icon: TriangleAlert },
  { label: "Products", icon: Package },
  { label: "Support", icon: LifeBuoy },
  { label: "Settings", icon: Settings },
]

export function Sidebar() {
  const [active, setActive] = useState("Overview")

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-card lg:flex">
      <div className="flex items-center gap-2 border-b border-border px-5 py-4">
        <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Boxes className="size-4.5" aria-hidden />
        </div>
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-semibold tracking-tight">AssembleIQ</span>
          <span className="text-[11px] text-muted-foreground">Manufacturer Console</span>
        </div>
      </div>

      <div className="px-3 py-3">
        <div className="flex items-center gap-2 rounded-lg border border-border bg-secondary/60 px-2.5 py-2 text-xs text-muted-foreground">
          <Search className="size-3.5" aria-hidden />
          Search products, errors…
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 px-3">
        {nav.map((item) => {
          const Icon = item.icon
          const isActive = active === item.label
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => setActive(item.label)}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <Icon className="size-4" aria-hidden />
              {item.label}
            </button>
          )
        })}
      </nav>

      <div className="border-t border-border p-3">
        <div className="flex items-center gap-2.5 rounded-lg px-2 py-1.5">
          <div className="flex size-8 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
            NS
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-medium">AssembleIQ Pilot</span>
            <span className="text-[11px] text-muted-foreground">Operations team</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
