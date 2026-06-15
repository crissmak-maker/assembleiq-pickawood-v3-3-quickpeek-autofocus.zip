"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Smartphone, LayoutDashboard } from "lucide-react"
import { cn } from "@/lib/utils"

export function ViewSwitcher() {
  const pathname = usePathname()
  const items = [
    { href: "/", label: "Customer", icon: Smartphone },
    { href: "/dashboard", label: "Manufacturer", icon: LayoutDashboard },
  ]

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-1 shadow-sm">
      {items.map((item) => {
        const active = pathname === item.href
        const Icon = item.icon
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="size-3.5" aria-hidden />
            {item.label}
          </Link>
        )
      })}
    </div>
  )
}
