# AssembleIQ Pickawood Manual Demo

This version converts the uploaded Pickawood wardrobe PDF manual into a data-driven AssembleIQ demo.

## What changed

- Replaced the original generic 2-door wardrobe data with `Pickawood Wardrobe P11-1122`.
- Added 24 guided assembly steps based on the manual flow.
- Added manual page images under `public/manual-pages/` and connected each step to its original PDF page.
- Added source page indicators in the customer step screen.
- Added severity labels to common mistakes.
- Updated dashboard mock data to reflect Pickawood assembly KPIs: failed checks, replacement requests, support-ticket reduction and assembly time.
- Updated the landing screen to show the manual cover instead of the old product render.

## Main files changed

- `lib/assembly-data.ts`
- `lib/dashboard-data.ts`
- `lib/icons.tsx`
- `components/customer/customer-flow.tsx`
- `components/customer/landing-screen.tsx`
- `components/customer/assembly-screen.tsx`
- `components/dashboard/failures-chart.tsx`
- `components/dashboard/sidebar.tsx`
- `public/manual-pages/*.png`

## How to run locally

```bash
pnpm install
pnpm dev
```

Then open the local URL shown in the terminal.

## Note

I could not run the build inside this environment because the package manager needs access to npm registry to install dependencies, and external network access was unavailable. The code has been modified directly in the project files.
