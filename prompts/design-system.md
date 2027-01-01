# Implement the Vertex design system

## Goal

Put the Figma design system into code: tokens, type, glass, motion, icons and every component on the Figma Components and Mobile pages, in light and dark. No product pages, data, auth, search or analytics.

## Skills read

- `figma-design-to-code`, `figma-use` (read-only inspection; Figma is not modified)
- No Sanity skill applies.

## Inspected

- `design/design-system.md`, `AGENTS.md`
- `app/layout.tsx`, `app/globals.css`, `app/page.tsx`, `next.config.ts`, `package.json`, `tsconfig.json`, `eslint.config.mjs`. The project is an untouched Create Next App: Next 16.5.3, React 19.3.1, Tailwind 4.3.3 through the Turbopack loader, `cacheComponents` on.
- Next docs: CSS, fonts, server and client boundary, preventing flash before hydration
- Figma: all four variable collections, text and effect styles, the Foundations text, the component inventory, and the search, lesson and outline patterns
- `@liqui-design/glass` 0.8.0: README, types and CSS (unpacked outside the repo)

## Decisions

1. **Location.** Stay at the repo root. The `web` and `studio` workspace split in AGENTS.md section 5 is a separate task.
2. **Dependencies.**
   - `@liqui-design/glass`, the library design-system.md names
   - `@base-ui/react`, its companion, for accessible tabs, menu, dialog, drawer, toast and accordion
   - `lucide-react`, because the Figma icons are Lucide outlines
   - No class-variance-authority, shadcn or theme package. A small `cn` helper joins classes.
3. **Glass wrapper.** Only one file imports the library: `components/ui/glass.tsx`, with weights `clear`, `regular` and `thick` using the frost, refraction and bezel values in design-system.md. Liquid React's own components are not copied in, since their styling differs from Figma.
4. **Tokens.**
   - Primitives and semantic colors become CSS variables with the names in Figma's code syntax.
   - Only semantic colors are exposed as Tailwind utilities, for example `bg-surface`, `text-secondary`, `border-subtle`.
   - Radius, control heights and the 11 text styles become theme values.
   - Spacing uses Tailwind's 4px scale, which already contains every Figma step. `--space-*` is not duplicated.
   - `--lq-*` variables map to Vertex tokens, with `--lq-accent` set to `var(--accent-default)` in both themes.
5. **Dark mode.** Keyed on `data-theme` on `<html>`, as the library requires. An inline script sets it before first paint from the system preference and follows later system changes. There is no theme toggle, because Figma does not define one.
6. **Reading order.** Figma colors, sizes and copy win over library defaults. Anything Figma leaves open is listed in the final report.
7. **Preview page.** `/design-system` shows every component and state for checking against Figma. It returns 404 in production builds.
8. **Home page.** The starter content in `app/page.tsx` is replaced with a minimal placeholder using the system. The real home page waits for its reference image.

## Files

- `package.json`, `package-lock.json`
- `app/globals.css`, `app/layout.tsx` (theme script, metadata), `app/page.tsx`
- `app/design-system/`: the preview page
- `lib/cn.ts`
- `components/ui/`: glass, button, icon button, search field, text field, tabs, filter chip, badge, avatar, progress bar, completion mark, cover art, backdrop, logo, menu, dialog, sheet, toast, empty state
- `components/layout/`: nav bar, mobile top bar, mobile tab bar
- `components/course/`: course card, lesson row, module header, course sidebar, outline sheet, resource row, outcome card, instructor card, pro tip
- `components/search/`: video result card, lesson result card, sort menu, sort sheet
- Unused starter SVGs in `public/` are left alone

## Requirements

- Read each component's exact values with `get_design_context` before writing it.
- Cover every Figma variant: default, hover, pressed, focused, disabled, error, selected, current.
- Content surfaces are opaque. Glass is only for floating chrome, never nested.
- Blue is the only accent. Status colors always come with an icon or text.
- Focus is a 2px blue ring with a 2px gap on every control.
- Motion follows the Foundations table: press 0.97 in 100ms, hover 150ms, and springs for menu, dialog, tab pill and sheet.
- `prefers-reduced-motion` uses cross-fades. `prefers-reduced-transparency` makes glass opaque and removes blur.
- Icon buttons require `aria-label` in their types and have a hit area of at least 44px.
- Mobile follows the desktop to mobile table at 390px, with safe-area padding under the tab bar and sheets. Tablet has no design, so desktop components flex down to the mobile layout.
- Components take data through props and hold no product data. Sample content lives only in the preview page.
- Use Server Components by default, and `"use client"` only where there is interaction.

## Security

- No secrets, network calls or user data.
- The inline theme script is a constant string with no interpolated input.
- New packages are pinned through the lockfile.

## Acceptance criteria

- Every component on the Figma Components and Mobile pages exists in code and appears on `/design-system`.
- Token values match Figma in both themes, and components use semantic tokens only.
- There is no theme flash or hydration warning on load.
- Menu, dialog, sheet and tabs work by keyboard and return focus when closed.
- There is no horizontal scroll at 390px.
- `/design-system` returns 404 in a production build.

## Checks

- `npx tsc --noEmit`, `npm run lint`, `npm run build`
- Dev server, with browser screenshots in light and dark at 1440px and 390px compared with Figma

## Manual test

1. Run `npm run dev` and open `http://localhost:3000/design-system`.
2. Compare each section with the Figma Components page.
3. Switch the OS between light and dark. The page follows without a reload.
4. Tab through the controls. Each shows the blue focus ring.
5. Open the menu, dialog and sheets, then press Escape. Focus returns to the trigger.
6. Set the viewport to 390px and check the mobile components.
7. Turn on Reduce Motion, then Reduce Transparency, and check each again.
8. Open the page in Safari and check that glass falls back to frosted blur.
9. Run `npm run build && npm start` and confirm `/design-system` returns 404.
