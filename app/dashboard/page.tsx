import { Calendar, ChevronDown, Download } from "lucide-react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { KpiCards } from "@/components/dashboard/kpi-cards"
import { SupportChart } from "@/components/dashboard/support-chart"
import { ErrorsCard } from "@/components/dashboard/errors-card"
import { FailuresChart } from "@/components/dashboard/failures-chart"
import { TimeChart } from "@/components/dashboard/time-chart"
import { ReplacementsCard } from "@/components/dashboard/replacements-card"
import { ProductsTable } from "@/components/dashboard/products-table"
import { SessionsTable } from "@/components/dashboard/sessions-table"
import { ViewSwitcher } from "@/components/view-switcher"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-secondary/30">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border bg-background/80 px-5 py-3.5 backdrop-blur">
          <div className="flex flex-col">
            <h1 className="text-lg font-semibold tracking-tight">Assembly analytics</h1>
            <p className="text-xs text-muted-foreground">
              How customers build your products in the field
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-lg border border-success/30 bg-success/10 px-2.5 py-2 text-xs font-medium text-success md:flex">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-success" />
              </span>
              Live
            </span>
            <button className="hidden items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium text-muted-foreground sm:flex">
              <Calendar className="size-3.5" aria-hidden />
              Last 30 days
              <ChevronDown className="size-3.5" aria-hidden />
            </button>
            <button className="hidden items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium text-muted-foreground md:flex">
              <Download className="size-3.5" aria-hidden />
              Export
            </button>
            <ViewSwitcher />
          </div>
        </header>

        <main className="flex flex-1 flex-col gap-5 p-5">
          <KpiCards />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <SupportChart />
            </div>
            <ErrorsCard />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <FailuresChart />
            <TimeChart />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ProductsTable />
            </div>
            <ReplacementsCard />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ProductsHighlight />
            </div>
            <SessionsTable />
          </div>
        </main>
      </div>
    </div>
  )
}

function ProductsHighlight() {
  const items = [
    {
      title: "Door alignment guidance shipped",
      body: "Step 7 now includes hinge-adjustment animation. Failed checks on this step dropped 22% week-over-week.",
      tag: "Improvement",
    },
    {
      title: "Hardware bag mislabeling",
      body: "Bag B and Bag C are confused in 22% of 'wrong hardware' flags. Consider color-coded bags.",
      tag: "Action needed",
    },
    {
      title: "Missing-part requests up 15%",
      body: "Cam locks (Bag A) are the most reported missing item. Review packing line QA.",
      tag: "Watch",
    },
  ]
  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold">Insights &amp; recommended actions</h3>
      <p className="mt-0.5 text-xs text-muted-foreground">
        Generated from this month&apos;s assembly data
      </p>
      <ul className="mt-4 flex flex-col gap-3">
        {items.map((item) => (
          <li
            key={item.title}
            className="flex flex-col gap-1 rounded-lg border border-border bg-secondary/40 p-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium">{item.title}</span>
              <span className="shrink-0 rounded-md bg-accent px-2 py-0.5 text-[11px] font-medium text-accent-foreground">
                {item.tag}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">{item.body}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
