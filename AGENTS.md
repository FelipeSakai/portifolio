# AGENTS.md

## Project
- Name: Felipe Sakai portfolio
- Stack: Next.js App Router + React + TypeScript
- Styling: Tailwind CSS + CSS variables
- Scope: front-end only
- Font: Inter
- Theme: dark premium SaaS / portfolio hybrid

## User Direction
- Follow `public/images/Concept Port.png` as the main visual reference.
- Keep the UI professional, premium, clean, and product-like.
- Avoid gamer/cyberpunk excess, noisy backgrounds, and heavy decorative effects.
- Ask before major design or architectural deviations.

## Current Layout
- Desktop uses 3 columns:
  - Fixed left sidebar
  - Main scrollable content in the center
  - Sticky right panel with status / GitHub overview / recent activity
- Tablet/mobile behavior:
  - Mobile drawer menu exists in `PortfolioShell`
  - Right panel drops below content naturally via layout stacking

## Important Visual Decisions
- Sidebar must stay fixed/sticky and feel stable.
- Hero is the top priority section.
- Featured project is `CineSaaS` and should feel like a full highlight section.
- `Not.png` should not be used in the UI anymore.
- Borders were softened intentionally; avoid bringing back strong white outlines.

## Assets In Use
- Avatar: `public/images/avatar-final.png`
- Concept reference: `public/images/Concept Port.png`
- Featured project preview: `public/images/image.png`

## Assets Not To Use
- `public/images/Not.png`

## Current Routes
- `/`
- `/projects`
- `/skills`
- `/experience`
- `/activity`
- `/contact`

## Key Files
- `components/layout/portfolio-shell.tsx`
- `components/sidebar.tsx`
- `components/hero.tsx`
- `components/avatar.tsx`
- `components/project-card.tsx`
- `components/status-card.tsx`
- `components/overview-card.tsx`
- `components/activity-card.tsx`
- `components/pages/*`
- `data/portfolio.ts`

## GitHub Integration
- Username: `FelipeSakai`
- Source: public GitHub API
- Overview currently uses:
  - public repos
  - commits this month
  - push events this month
  - active repos updated in the last 30 days
- Recent activity currently uses:
  - recent commit messages from active public repos
  - sorted by latest commit date
- Integration logic lives in `components/layout/portfolio-shell.tsx`
- Shared types live in `lib/github-dashboard.ts`

## Important Runtime Note
- Old `next dev` instances caused stale UI during validation.
- If something looks outdated, restart dev server before assuming code is wrong.
- Production verification was done successfully with `next start`.

## Validation Already Done
- `npm run build` passes
- Visual validation was done with Playwright
- Production screenshot confirmed GitHub data is rendering correctly

## Current State Summary
- Sidebar is fixed and styled
- Hero is structured and usable
- Avatar is visible and uses the latest selected asset
- `CineSaaS` featured card uses the provided project image
- Right panel is sticky and connected to live GitHub public data
- Strong white card outlines were reduced

## Known Follow-Up Opportunities
- Further align hero spacing with the concept reference
- Improve avatar crop/scale if a better PNG is provided later
- Refine `CineSaaS` image crop inside the preview area
- Optionally switch Recent Activity to focus only on `cine-sass`
- Optionally refine tablet/mobile layout visually

## Commands
- Dev: `npm run dev`
- Build: `npm run build`
- Production local: `npx next start --hostname 127.0.0.1 --port 3005`

## Notes For Next Session
- Start by checking `AGENTS.md`, then compare current UI against `public/images/Concept Port.png`.
- Do not reintroduce `Not.png` into the layout.
- Preserve the current GitHub integration unless the user asks to scope it to a specific repo.
