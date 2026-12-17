# Plan: issue 40, Header and Top Navigation

## Context

Part of the redesign (spec: `docs/design/louvre-ambient.md`, "Navigation", "Layout" > "Header", "Behaviour"), released together through `redesign`. Depends on #38 (merged). Branch `feature/40-header-and-top-navigation` is created from `redesign` (not `main`); its PR targets `redesign`.

Today `App.tsx` renders `<h1>Art Gallery</h1>` and `<Navigation />` inside `<main>`; `nav` is `position: fixed` at the bottom (`src/styles.css`). `Navigation` already marks the current link with `.active` (amber 2px underline exists), and "Gallery" is NOT yet current on a details page (`NavLink to="/art-pieces"` matches `/art-pieces/:slug` by prefix, so it likely already is; verified by a test below).

## Goal

As an art enthusiast I want the navigation at hand at the top without taking over the screen, so I can move around the gallery while the paintings get the room.

## Acceptance criteria and tests

In this order. New tests go in `src/components/Header.test.tsx` unless noted. Scroll tests set `window.scrollY` and dispatch a `scroll` event.

1. **Navigation at the top, under the masthead, on all screens.** `Header.test.tsx`: `shows the masthead before the navigation` (h1 "Art Gallery" precedes the nav in document order). `App.test.tsx`: existing `shows the navigation once on %s` stays unchanged; new `shows the header above the page content on /art-pieces` (header precedes `main`). Layout on real screens: by hand.
2. **Header stays visible while scrolling.** `styles.test.ts`: `keeps the header on screen while scrolling` (the `.header` rule has `position: sticky`, `top: 0`, a `z-index`). Look: by hand (scroll gallery).
3. **Large and centred at the top.** `Header.test.tsx`: `is large at the top of the page` (no `compact` class at scrollY 0). `styles.test.ts`: `centres the large header` (`.header` is a centred column). Look: by hand.
4. **Compact after 100px, large again within 10px of the top.** `Header.test.tsx`:
   - `stays large at 100px`, `becomes compact after scrolling past 100px`
   - `stays compact at 50px after being compact` (no flicker)
   - `becomes large again at 10px or less`
   - `removes its scroll listener on unmount`.
5. **Compact, wider than 700px: masthead left, navigation right.** `styles.test.ts`: `puts the compact masthead left and the navigation right above 700px` (`.header.compact` rule: row, space-between). By hand at 1280px.
6. **Compact, up to 700px: both centred.** `styles.test.ts`: `keeps the compact header centred on a phone` (a `@media (max-width: 700px)` block centres `.header.compact`). By hand at 390px.
7. **Current link has an amber underline; "Gallery" stays current on a details page.** Existing `Navigation.test.tsx` tests stay unchanged. New `Navigation.test.tsx`: `highlights Gallery on a details page` (`/art-pieces/first-piece`). New `styles.test.ts`: `underlines the current link in amber` (`nav a.active`: 2px, `--color-highlight`).
8. **Reduce motion: changes without animation.** `styles.test.ts`: `removes the header transition when reduce motion is on` (a `@media (prefers-reduced-motion: reduce)` block sets the header transition to `none`); `changes the header over 0.25s` (the `.header` rule has a 0.25s transition). jsdom does not run CSS, so animation itself: by hand with the OS setting.
9. **Style guide shows the updated navigation and usage note.** `StyleGuide.test.tsx` / `entries.test.tsx`: new `describes the navigation as the header at the top` (the Navigation entry note mentions "top" and "compact" and no longer "bottom"). Screens text no longer says "bottom navigation". `entries.test.tsx:72` (`generatedUses("Navigation")` contains `--color-background`) is checked after the new CSS and updated only if the generated list changes on purpose.

## Tokens (approval of this plan is the approval to add them, as in #39)

`rawValues.test.ts` rejects raw font sizes, letter spacing, paddings and colours in rules, so the spec values need tokens named by their job:

| Token                                                                | Value (spec)                           | Job                     |
| -------------------------------------------------------------------- | -------------------------------------- | ----------------------- |
| `--color-header-glass`                                               | `rgb(14 14 17 / 85%)` (background 85%) | header background       |
| `--blur-header` / `--saturation-header`                              | `18px` / `1.4`                         | glass `backdrop-filter` |
| `--font-size-masthead`, `--font-size-masthead-compact`               | 26 to 40px by width, 18px              | masthead                |
| `--font-size-nav`                                                    | `13px`                                 | navigation              |
| `--letter-spacing-masthead`, `--letter-spacing-nav`                  | `0.3em`, `0.12em`                      | masthead, navigation    |
| `--duration-header`                                                  | `0.25s`                                | header change           |
| `--space-2` and `--space-6` exist; add a space token only if needed. |                                        |                         |

The 700px breakpoint and 100px/10px thresholds stay literals (media queries and code are not checked; breakpoints are a known gap in `Gaps.tsx`). Masthead size by screen width uses `clamp(26px, …vw, 40px)` as one token value.

## Files

- `src/components/Header.tsx` (new): `<header>` with `<h1>Art Gallery</h1>` and `<Navigation />`; scroll listener (passive) toggles a `compact` class with the 100px/10px hysteresis; cleans up on unmount.
- `src/components/Header.test.tsx` (new): criteria 1, 3, 4.
- `src/App.tsx`: render `<Header />` before `<main>`; remove `<h1>` and `<Navigation />` from `<main>`. The style guide branch is unchanged (it has its own layout).
- `src/components/Navigation.tsx`: unchanged unless a class is needed for styling.
- `src/styles.css`: add tokens; replace the bottom-fixed `nav` rule with `.header` (sticky, glass, 0.25s transition), `.header.compact`, masthead and nav type, 700px media query, `prefers-reduced-motion` block; `nav a.active` kept. Remove `main`'s 5rem bottom padding that made room for the old bottom nav (to `--space-4`), since the nav no longer overlaps the content.
- `src/styleguide/styleguide.css`: only if the new `.header`/`nav` rules leak into the style guide's `nav` drawer (checked by hand; the file already overrides the global `nav`).
- `src/styleguide/entries.ts`: new Navigation note (header at the top under the masthead, compact on scroll, current link underline, "Gallery" current on details).
- `src/styleguide/levels/Screens.tsx`: "bottom navigation" becomes "header with navigation at the top".
- `src/styleguide/levels/Organisms.tsx`: add a `Header` entry/state only if the entry for Navigation needs a visible example; otherwise unchanged (the screens iframes show it).
- `src/styleguide/levels/Gaps.tsx`: unchanged.
- `src/styles.test.ts`: new tests above; the existing font test for `nav` stays.
- `docs/plans/40-header-and-top-navigation.md`: this plan, saved after approval.

Changes to existing tests, with the reason:

- `styles.test.ts` font test selects `\nnav {`: kept as long as the `nav` rule with `font-family: var(--font-sans)` remains. If the rule is merged into `.header nav`, the selector in the test changes (reason: the rule moved, not a loosened check).
- `StyleGuide.test.tsx`: none expected.

## Out of scope

- Back link restyle, page top padding (80px/32px), masthead links, other redesign components and layouts.
- Focus hidden behind the sticky header (spec: "Not checked").
- A hamburger menu or any new route.
- Making breakpoints or thresholds tokens.

## Open questions

- Add the tokens above? (Plan approval counts as approval, per CLAUDE.md.)
- The masthead stays an `<h1>` inside the header (not a link), as today. Say if it should link to Spotlight.

## Verification

`npm run check`, `npm run lint`, `npm run format:check`, `npm run test:run`; then by hand in `npm run dev` at 1280px and 390px: top of page, scroll past 100px, scroll back to under 10px, details page ("Gallery" underlined), `/styleguide`, and with "reduce motion" on.

## Additions during implementation (approved by the user)

- `src/styleguide/StyleGuide.test.tsx`: the token count changes from 22 to 31, because of the 9 new tokens.
- `src/styleguide/Tokens.tsx`: samples for the new font-size, letter-spacing, blur, saturation and duration tokens.
- `src/styleguide/entries.test.tsx`: the `Navigation` fact changes from `--color-background` to `--color-highlight` (the background moved to the header), as the plan allowed.
- `src/styleguide/entries.ts` and `levels/Organisms.tsx`: a `Header` entry, because the test "every component has a style guide entry" requires one.
- `src/styleguide/styleguide.css`: the drawer sets its own padding, which it used to get from the global `nav` rule.
