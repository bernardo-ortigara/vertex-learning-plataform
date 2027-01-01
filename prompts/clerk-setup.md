# Set up Clerk authentication

## Goal

Add Clerk to the existing Next.js app, linked to the application already chosen in the Clerk Dashboard. Replace the placeholder learner in the navigation with real sign-in, sign-up and user controls. Browsing stays public.

## Skills read

- `clerk-setup`, `clerk-nextjs-patterns` (both in `.agents/skills`)

## Inspected

- `AGENTS.md`, `package.json`, `next.config.ts`, `.gitignore`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`
- `components/layout/*`, `components/ui/button.tsx`, `components/ui/avatar.tsx`, `design/design-system.md`
- Clerk CLI 4.8.0 `init --help`, and the `@clerk/nextjs` 7.15.3 peer requirements

## Findings

- No auth exists, so nothing needs migrating. No `.env*` files, and no `components.json` (the shadcn step does not apply).
- Next 16.5.3, React 19.3.1 and Node 22.14 meet Clerk's requirements.
- `cacheComponents` is on, so request-time auth UI must sit inside `<Suspense>`.
- The Clerk plugin is not installed in Claude Code and no Clerk MCP server is connected. The CLI is signed out.

## Steps

1. Install the Clerk plugin (skills and MCP server): `npx -y plugins add clerk/skills --yes`. This adds it to every coding agent detected on this machine, not only this project.
2. The user signs in to the CLI: `npx -y clerk@latest auth login`.
3. Run `npx -y clerk@latest init --app <application_id>` and review its diff. It installs `@clerk/nextjs`, writes development keys, and adds the provider, `proxy.ts` and auth pages.
4. Fix or complete whatever `init` leaves against the requirements below.
5. Add the auth controls to the navigation.
6. Run the checks and start the app.

## Decisions and assumptions

1. **Nothing is gated yet.** `proxy.ts` holds a bare `clerkMiddleware()`. Later private pages and handlers call `await auth.protect()` themselves. `createRouteMatcher` is deprecated.
2. **Signed out, desktop:** ghost `Sign in` and `Sign up` buttons beside the bell. Ghost because the system allows one primary button per view, which is the hero's, and glass is never nested.
3. **Signed out, mobile:** `Sign in` only, for width. The sign-in page links to sign-up.
4. **Signed in:** Clerk's `UserButton` in the avatar's place, at the same 36px size.
5. **Sign-in and sign-up are pages** at `/sign-in` and `/sign-up`, using Clerk's prebuilt components. Their colors, radius and font map to Vertex tokens, so dark mode follows.
6. **Navigation takes an `account` slot** instead of `userName`, so `/design-system` can keep its sample avatar and render without Clerk.
7. **Out of scope:** progress, My Learning, Organizations, webhooks, production keys, and changes to the application's sign-in methods.

## Files

- `package.json`, `package-lock.json`: `@clerk/nextjs`
- `proxy.ts`: new
- `app/layout.tsx`: `ClerkProvider` inside `<body>`
- `app/sign-in/[[...sign-in]]/page.tsx`, `app/sign-up/[[...sign-up]]/page.tsx`: new
- `components/layout/account-controls.tsx`: new
- `components/layout/site-header.tsx`, `nav-bar.tsx`, `mobile-top-bar.tsx`: `account` slot
- `app/design-system/page.tsx`: pass the sample avatar through the slot
- `.env.example`: new, names only. `.gitignore`: allow it, and ignore `.clerk/`
- The local environment file written by the CLI: never read, printed or committed

`init` may also add Clerk skill files under the agent skill folders.

## Requirements

- Keep the theme script, fonts, metadata and viewport in `app/layout.tsx` working.
- `<Show>` and the catch-all auth pages sit inside `<Suspense>`. The homepage keeps its static shell.
- The loading fallback reserves space so the nav does not jump.
- Semantic tokens and existing components only.

## Security

- `CLERK_SECRET_KEY` stays on the server. Only `NEXT_PUBLIC_*` values reach the browser.
- Confirm the environment file is ignored by git before finishing.
- Hiding UI with `<Show>` is not access control. Each private resource checks auth on the server.

## Acceptance criteria

- The project is linked to the application above, and no new application is created.
- Signed-out visitors can browse `/` and see the auth controls. Signed-in users see `UserButton`, and can sign out.
- `/design-system` looks unchanged.
- No horizontal scroll at 390px, and no hydration or console errors.

## Checks

- `npx -y clerk@latest doctor`
- `npx tsc --noEmit`, `npm run lint`, `npm run build`
- `npm run dev`, with the home and auth pages checked signed out. No test users are created without asking.

## Manual test

1. Run `npm run dev` and open `http://localhost:3000`.
2. Click Sign up and create an account. You return to the site, and your profile icon appears in the nav.
3. Open the profile icon and sign out. Sign in and Sign up come back.
4. Repeat at 390px and in dark mode.
5. Open `/design-system`. The navigation samples still show the sample avatar.
