# Vertex design system

Figma is the source of truth for values: https://www.figma.com/design/2s1AdNAOthKwJdhusFWfw9/Vertex

Read this before UI work. It covers the rules and where to find things. Read exact values from Figma variables instead of copying them from here.

If you were given a reference image for a page, the image wins. Use this system for anything the image does not show, such as hover, focus, dark mode and mobile.

## Rules

1. **Content is solid, chrome is glass.** Glass is for things that float: nav bar, hero search, lesson sidebar, menus, dialogs, toasts, and controls on top of images. Cards, rows, form fields and reading text are opaque.
2. **Never put glass on glass.** Controls inside a glass surface use flat washes (`bg/hover`, `bg/pressed`).
3. **Blue is the only accent.** Use it for the primary action, progress, completion, selection, links and focus. Everything else is black, white or gray. One primary button per view.
4. **Status colors are for status.** Green, red and amber appear only on icons, messages and invalid borders, always with an icon or text beside them.
5. **Show exact time.** Every video result names the second it starts at. Durations in lists use Geist Mono.

## Where things are

| Figma page | Contents |
| --- | --- |
| [Foundations](https://www.figma.com/design/2s1AdNAOthKwJdhusFWfw9/Vertex?node-id=11-208) | Color, type, space, radius, glass, elevation, motion |
| [Icons](https://www.figma.com/design/2s1AdNAOthKwJdhusFWfw9/Vertex?node-id=6-19) | Lucide outlines, 24px grid, 1.75px stroke |
| [Components](https://www.figma.com/design/2s1AdNAOthKwJdhusFWfw9/Vertex?node-id=7-3) | All components with their states |
| [Mobile](https://www.figma.com/design/2s1AdNAOthKwJdhusFWfw9/Vertex?node-id=17-11) | Mobile-only components, and the desktop ones that are reused |
| Patterns | Example desktop search in [light](https://www.figma.com/design/2s1AdNAOthKwJdhusFWfw9/Vertex?node-id=12-210) and [dark](https://www.figma.com/design/2s1AdNAOthKwJdhusFWfw9/Vertex?node-id=12-406). Example mobile search in [light](https://www.figma.com/design/2s1AdNAOthKwJdhusFWfw9/Vertex?node-id=17-659) and [dark](https://www.figma.com/design/2s1AdNAOthKwJdhusFWfw9/Vertex?node-id=17-774), [lesson page](https://www.figma.com/design/2s1AdNAOthKwJdhusFWfw9/Vertex?node-id=17-817) and [course outline](https://www.figma.com/design/2s1AdNAOthKwJdhusFWfw9/Vertex?node-id=17-876) |

## Tokens

Figma variables are in four collections: Primitives, Color (Light and Dark modes), Dimension and Typography. Each variable carries its CSS name in Figma's code syntax field, for example `bg/surface` is `var(--bg-surface)`.

Use the semantic Color tokens. Do not use Primitives directly.

Blue has separate tokens for fills and text, because one shade does not pass contrast for both:

- `accent/default` for fills, with `text/on-accent` (white) on top.
- `text/accent` for blue text and icons.
- `accent/subtle` for a light blue wash, such as the current lesson.

Courses without a cover image use a plain two-color gradient from the Cover Art component. Do not add shapes or patterns.

Fonts are Geist and Geist Mono, which `app/layout.tsx` already loads.

## Glass

The library is [Liquid React](https://liqui.design) (`@liqui-design/glass`), with Base UI for behavior. Only `components/ui/glass.tsx` imports it, so tune these starting values there.

| Figma style | Use | `frost` | `refraction` | `bezel` |
| --- | --- | --- | --- | --- |
| Glass/Clear, `glass/media` tint | Play button | 0.1 | 45 | 11 |
| Glass/Regular | Nav, hero search, buttons, sidebar | 0.54 | 60 | 12 |
| Glass/Thick | Dialogs, menus, toasts, mobile sheets | 0.85 | 130 | 30 |

- Full refraction over page content works only in Chromium. Safari and Firefox show frosted blur, so check designs there too.
- Glass needs something behind it. Use the Backdrop component in hero areas.
- The library's own accent is a brighter blue that fails contrast with white text. Set `--lq-accent` to `var(--accent-default)` in both themes.
- The mobile tab bar uses the Glass/Regular effect with the `glass/thick` tint, so labels stay readable over scrolling content.
- Dark mode is keyed on `data-theme` on `<html>`. A script in `app/layout.tsx` sets it from the system preference before first paint.

## Accessibility

- `text/secondary` is at least 4.5:1 on canvas, surface, sunken, glass and glass with a hover wash. On a pressed or selected wash over glass, use `text/primary`.
- `text/disabled` does not meet contrast. Use it for disabled controls only.
- Every control shows the 2px blue focus ring with a 2px gap.
- Icon buttons need an `aria-label` and a hit area of at least 44px.
- `prefers-reduced-transparency`: make glass surfaces opaque and remove the blur.
- `prefers-reduced-motion`: replace movement with a short cross-fade.

## Mobile

Designed at 390px wide with 16px side margins. Touch targets are at least 44px.

| Desktop | Mobile |
| --- | --- |
| Nav Bar | Mobile Top Bar, plus Mobile Tab Bar at the bottom |
| Video and Lesson Result Cards | Mobile Video and Lesson Result Cards, stacked with a full-width action |
| Course Sidebar | Mobile Outline Sheet |
| Lesson Row | Mobile Lesson Row, 52px tall |
| Sort menu | Mobile Sort Sheet |
| Hero search, Course Card, Dialog, Pro Tip, Instructor Card, Resource Row | Same component at full content width |

Add the device safe area below the tab bar and sheets. Use Title 2 for page headings. Breakpoints and tablet layouts are not designed yet.

## Changing the system

Change the variable or main component in Figma first, then the code. Update this file only when a rule, location or library decision changes.
