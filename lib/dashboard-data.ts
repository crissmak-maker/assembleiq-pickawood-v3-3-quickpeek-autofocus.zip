export type Kpi = {
  value: string
  delta: number
  deltaLabel: string
  unit?: string
  /** Recent trend, oldest → newest, for the inline sparkline. */
  spark: number[]
}

export const kpis: Record<
  "avgAssemblyTime" | "completionRate" | "supportReduction" | "activeSessions",
  Kpi
> = {
  avgAssemblyTime: {
    value: "108 min",
    delta: -12,
    deltaLabel: "vs. PDF-only baseline",
    spark: [132, 127, 121, 116, 112, 110, 108],
  },
  completionRate: {
    value: "91.8%",
    delta: 6.4,
    deltaLabel: "guided sessions completed",
    spark: [82.1, 84.3, 86.2, 88.8, 89.9, 90.7, 91.8],
  },
  supportReduction: {
    value: "32%",
    delta: 32,
    deltaLabel: "fewer assembly tickets in pilot",
    spark: [0, 5, 9, 15, 21, 27, 32],
  },
  activeSessions: {
    value: "486",
    delta: 18,
    deltaLabel: "Pickawood pilot sessions",
    unit: "",
    spark: [120, 160, 210, 260, 330, 410, 486],
  },
}

// Secondary KPI strip — richer operational metrics.
export const secondaryKpis = [
  { label: "First-try success", value: "74%", delta: 9, sub: "no troubleshooting needed" },
  { label: "Avg. failed checks", value: "1.6", delta: -0.7, sub: "per session", invertGood: true },
  { label: "Replacement requests", value: "61", delta: -11, sub: "this month", invertGood: true },
  { label: "Est. support savings", value: "€8.9k", delta: 22, sub: "pilot estimate" },
  { label: "Guide satisfaction", value: "4.5/5", delta: 0.4, sub: "post-assembly rating" },
]

// Replacement part requests — mirrors the customer-side "missing part" feature.
export type ReplacementRow = {
  part: string
  bag: string
  requests: number
  share: number
  reason: "Missing" | "Damaged"
  trend: "up" | "down" | "flat"
}

export const replacementRequests: ReplacementRow[] = [
  { part: "V05 Wooden dowel", bag: "Small parts", requests: 18, share: 30, reason: "Missing", trend: "down" },
  { part: "V02 Connector housing", bag: "Small parts", requests: 14, share: 23, reason: "Damaged", trend: "flat" },
  { part: "V15 Wood screw", bag: "Screws", requests: 11, share: 18, reason: "Missing", trend: "down" },
  { part: "V13 Hinge", bag: "Fronts", requests: 10, share: 16, reason: "Damaged", trend: "down" },
  { part: "V31 Base height adjuster", bag: "Base", requests: 8, share: 13, reason: "Missing", trend: "up" },
]

export const replacementSummary = {
  total: 61,
  fulfilled: 54,
  avgFulfillment: "2.1 days",
}

export type AssemblyError = {
  name: string
  count: number
  share: number
  trend: "up" | "down" | "flat"
}

export const topErrors: AssemblyError[] = [
  { name: "Back panel inserted too late", count: 96, share: 28, trend: "down" },
  { name: "V02 not tightened fully", count: 81, share: 23, trend: "down" },
  { name: "Doors adjusted before leveling", count: 54, share: 16, trend: "flat" },
  { name: "V31 adapter orientation wrong", count: 42, share: 12, trend: "down" },
  { name: "Hinge plate arrow backwards", count: 37, share: 11, trend: "down" },
  { name: "Drawer R/L coupling swapped", count: 31, share: 9, trend: "up" },
]

// Where customers answer "No" on validation, by assembly step
export const failuresByStep = [
  { step: "V01 side panels", failures: 38 },
  { step: "V02/V05 shelves", failures: 63 },
  { step: "V31 base feet", failures: 42 },
  { step: "Bottom to side", failures: 81 },
  { step: "Back panel", failures: 96 },
  { step: "Level body", failures: 54 },
  { step: "Hinge plates", failures: 37 },
  { step: "Drawer runners", failures: 31 },
]

// Support tickets over time, showing reduction after AssembleIQ launch
export const supportTrend = [
  { month: "Jan", tickets: 360, sessions: 120 },
  { month: "Feb", tickets: 342, sessions: 160 },
  { month: "Mar", tickets: 331, sessions: 210 },
  { month: "Apr", tickets: 288, sessions: 260 },
  { month: "May", tickets: 252, sessions: 330 },
  { month: "Jun", tickets: 230, sessions: 410 },
  { month: "Jul", tickets: 214, sessions: 486 },
]

// Average assembly time trend (minutes)
export const timeTrend = [
  { month: "Jan", minutes: 132 },
  { month: "Feb", minutes: 127 },
  { month: "Mar", minutes: 121 },
  { month: "Apr", minutes: 116 },
  { month: "May", minutes: 112 },
  { month: "Jun", minutes: 110 },
  { month: "Jul", minutes: 108 },
]

export type ProductRow = {
  name: string
  model: string
  sessions: number
  issueRate: number
  avgTime: string
  difficulty: "Easy" | "Medium" | "Hard"
}

export const products: ProductRow[] = [
  { name: "Pickawood Wardrobe", model: "P11-1122", sessions: 486, issueRate: 18, avgTime: "108 min", difficulty: "Hard" },
  { name: "Pickawood Corner Wardrobe", model: "P11-COR", sessions: 174, issueRate: 27, avgTime: "142 min", difficulty: "Hard" },
  { name: "Wardrobe with Drawers", model: "P11-DRW", sessions: 298, issueRate: 22, avgTime: "118 min", difficulty: "Hard" },
  { name: "Sliding Door Wardrobe", model: "P11-SLD", sessions: 210, issueRate: 16, avgTime: "96 min", difficulty: "Medium" },
  { name: "Interior Accessories Kit", model: "P11-INT", sessions: 137, issueRate: 11, avgTime: "34 min", difficulty: "Medium" },
]

export const recentSessions = [
  { id: "AS-1122-90412", product: "Pickawood Wardrobe", region: "DE", status: "Completed", flagged: "—", time: "104 min" },
  { id: "AS-1122-90411", product: "Pickawood Wardrobe", region: "UK", status: "Support", flagged: "Back panel", time: "—" },
  { id: "AS-1122-90409", product: "Wardrobe with Drawers", region: "FR", status: "Completed", flagged: "Drawer runners", time: "121 min" },
  { id: "AS-1122-90408", product: "Pickawood Wardrobe", region: "NL", status: "Support", flagged: "Missing V05", time: "—" },
  { id: "AS-1122-90405", product: "Interior Accessories Kit", region: "DE", status: "Completed", flagged: "—", time: "31 min" },
  { id: "AS-1122-90402", product: "Pickawood Corner Wardrobe", region: "AT", status: "Abandoned", flagged: "Level body", time: "—" },
]
