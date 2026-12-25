# Sandbox Web Studio — SBWS

Premium redesign of the Sandbox Web Studio website (Chennai-based digital agency):
custom website development, eCommerce, business automation, SEO and maintenance.

**Live concept:** the whole site floats above a fixed iridescent glass 3D environment
that stays stationary while the interface scrolls.

## Pages
- `/` — Hero, About, Services, 13-step Process, Portfolio slider (18 projects), Industries, Why Sandbox, Engagement models, Maintenance plans (CARE / GROWTH / ENTERPRISE), FAQ, Final CTA
- `/work/:slug` — Case-study pages for all 18 portfolio projects
- `/services/:slug` — Detail pages for the 5 services
- `/journal` + `/journal/:slug` — Blog with the 6 migrated articles (search, category filter, table of contents)
- `/estimator` — Free project cost estimator with indicative INR range
- `/audits` — Free Website SEO Audit + Free Business Automation Audit request forms
- `/contact` — Project inquiry form
- `/privacy`, `/terms` — Legal pages

## Stack
React 19 + TypeScript + Vite, Tailwind CSS 4, Framer Motion, tRPC + Express,
Drizzle ORM + MySQL, wouter routing. Lead forms (inquiries, estimator, audits,
newsletter) persist to the database via tRPC.

## Run locally
```bash
pnpm install
pnpm db:push   # apply Drizzle migrations (needs DATABASE_URL)
pnpm dev       # dev server on port 3000
pnpm build     # production build
```

## Contact
Sandbox Web Studio · Chennai, Tamil Nadu, India
+91 73055 68806 · +91 73056 19548 · sandbox.studio.in@gmail.com
