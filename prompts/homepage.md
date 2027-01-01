# Implement the Vertex homepage

## Goal

Build `/` with the structure of the reference image (`vertex-home.png`) and the look of the existing Vertex design system. The reference's own styling (coral, serif type, cream canvas, square buttons) is not used.

## Skills read

- None apply. This is UI built from existing components, with no Sanity, Clerk, PostHog or Figma work.

## Inspected

- `AGENTS.md`, `design/design-system.md`, `prompts/design-system.md`, the reference image
- `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `app/design-system/page.tsx`, `next.config.ts`
- `components/layout/*`, `components/course/course-card.tsx`, and the button, badge, search field, backdrop, glass, icon, avatar and cover art components
- Next docs: Form, `partialPrefetching`

## Structure, top to bottom

| Reference | Vertex |
| --- | --- |
| Logo, Courses, My Learning, bell, avatar | `NavBar` on desktop, `MobileTopBar` and `MobileTabBar` on mobile |
| "INTELLIGENT LEARNING" label | `Badge`, outline, sentence case |
| "Search your learning in plain English." | `text-display`, `text-title-2` on mobile |
| Two-line supporting text | `text-body`, secondary |
| Explore Courses with arrow | `ButtonLink`, primary, large, to `/courses` |
| Wide search bar with ⌘K | Hero `SearchField` over `Backdrop`, to `/search?q=` |
| All Courses, with View all courses | Title plus accent text link to `/courses` |
| Three course cards | `CourseCard` in a 3, 2, 1 column grid |
| Star and "New courses and lessons added every week." between two rules | The same, with system borders and a Lucide star |
| Coral bars at the foot | `Backdrop`, flipped and faded into the canvas |

## Decisions and assumptions

1. **No search in this nav.** The reference has none, and the hero already holds search. `NavBar.searchAction` becomes optional.
2. **⌘K.** The hero field shows a ⌘K hint while empty and focuses on ⌘K or Ctrl+K. Once there is text, the existing submit button replaces the hint, so Explore Courses is the only primary action at rest. The placeholder is "Ask anything about your learning...".
3. **Course cards.** Keep the system card and its gradient cover in place of the reference's technology logos. Add an optional `level`. Make instructor and price optional, and leave them out here because the reference does not show them.
4. **Content is sample data.** Sanity is not set up, so the three courses in the reference (title, summary, level, duration, module count) live in one file, `lib/sample-courses.ts`, marked for replacement by the Sanity fetch.
5. **Identity is a placeholder.** Clerk is not set up, so the avatar uses a sample name. The bell is presentational.
6. **Links point to planned routes.** `/courses`, `/courses/[slug]`, `/my-learning` and `/search` return 404 until they are built. No stub pages.
7. **Left out.** The hatched side rails and frame lines are styling from the other design system.

## Files

- `app/page.tsx`: the homepage
- `components/layout/site-header.tsx`: new, desktop and mobile navigation together so later pages can reuse it
- `components/layout/nav-bar.tsx`: optional search
- `components/ui/search-field.tsx`: ⌘K hint and shortcut for the hero size
- `components/course/course-card.tsx`: optional level, instructor and price
- `lib/sample-courses.ts`: new

## Requirements

- Semantic tokens and existing components only. No new dependencies.
- Glass only on navigation and hero search, never nested.
- Server Components, apart from the existing client ones.
- One `h1`, a labelled courses section, and a skip-free heading order.
- Mobile keeps 16px margins and leaves room for the tab bar and its safe area.
- Light and dark both work, and reduced motion and transparency keep working.

## Security

- No secrets, tokens, network calls or user data. The search query only goes into the URL.

## Acceptance criteria

- Every section above appears in the reference's order.
- No horizontal scroll at 390px, and nothing hides behind the tab bar.
- ⌘K and Ctrl+K focus the hero search, and submitting opens `/search?q=...`.
- Existing components look unchanged on `/design-system`, apart from the hero search hint.
- No hydration or console errors.

## Checks

- `npx tsc --noEmit`, `npm run lint`, `npm run build`
- Dev server, with screenshots at 1440px, 768px and 390px in light and dark

## Manual test

1. Run `npm run dev` and open `http://localhost:3000`.
2. Compare the section order with the reference.
3. Press ⌘K. The search field takes focus.
4. Type a query. The hint becomes a submit button. Press Enter and check the URL is `/search?q=...` (404 for now).
5. Tab through the page. Every control shows the blue focus ring.
6. Switch the OS between light and dark.
7. Narrow the window to 390px. The top bar and tab bar appear, and the cards stack.
