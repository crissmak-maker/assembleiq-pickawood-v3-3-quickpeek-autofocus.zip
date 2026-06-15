import { CustomerFlow } from "@/components/customer/customer-flow"
import { ViewSwitcher } from "@/components/view-switcher"

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-secondary/40">
      <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle_at_1px_1px,var(--color-border)_1px,transparent_0)] [background-size:28px_28px] opacity-60" />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold tracking-tight">AssembleIQ</span>
            <span className="hidden text-xs text-muted-foreground sm:inline">
              Customer assembly assistant
            </span>
          </div>
          <ViewSwitcher />
        </div>

        <div className="flex flex-1 items-center justify-center py-8">
          <div className="flex w-full max-w-[400px] flex-col">
            <div className="relative h-[760px] max-h-[80vh] overflow-hidden rounded-[2.25rem] border-[6px] border-foreground/90 bg-background shadow-2xl">
              <div className="absolute left-1/2 top-0 z-20 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-foreground/90" />
              <CustomerFlow />
            </div>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              Mobile-first experience — scan, build, verify each step.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
