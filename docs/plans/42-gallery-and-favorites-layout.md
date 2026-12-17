# Plan: issue 42, Gallery and Favorites Layout

## Context

Part of the redesign (spec: `docs/design/louvre-ambient.md`, "Components" > "Painting", "Painting title", and "Layout"), released together through `redesign`. Depends on #38 and #39 (both merged). As asked, the branch `feature/42-gallery-and-favorites-layout` is created from `redesign` (not `main`), and its PR targets `redesign`.

Today `ArtPiecePreview` crops images (`object-fit: cover`, 14rem high, rounded corners), puts the bookmark on the whole figure, wraps image and title in one link, and the grid uses `minmax(14rem, 1fr)` with a `--space-6` gap. Gallery and Favorites both render `ArtPieces`, so one change covers both pages. Spotlight and details keep their own styles (other issues).

## Goal

As an art enthusiast I want every painting shown whole, with room around it, so I feel I am walking through a great collection.

## Acceptance criteria and tests

In this order. jsdom does not run CSS, so CSS criteria are checked by reading the rules in `src/styles.test.ts` (as in #40 and #41). Markup criteria use component tests.

1. **Whole paintings, own proportions, up to 360px high.**
   - `styles.test.ts`: `shows list paintings whole, up to 360px high` (`.painting img`: `width: auto`, `height: auto`, `max-height: 360px`, `max-width: 100%`; no `object-fit: cover`, no `border-radius`).
2. **Soft shadow, glow in the first two colours, no frame.**
   - `ArtPiecePreview.test.tsx` (new): `passes the first two colours of the artwork to the glow` (the frame has `--glow-start` and `--glow-end` set to `colors[0]` and `colors[1]`), `uses the one colour twice when there is only one`, `leaves out the glow when there are no colours`.
   - `styles.test.ts`: `gives the painting a soft shadow and no frame or outline` (`.painting img`: `box-shadow: var(--shadow-painting)`, no `border`, no `outline`), `adds a blurred glow behind the painting` (`.painting::before`: gradient of `--glow-start` to `--glow-end`, `filter: blur(var(--blur-glow))`, `opacity: var(--glow-opacity)`, `z-index: -1`), and `defines the glow and shadow tokens of the spec` (0.3, 60px, `0 30px 70px -20px rgb(0 0 0 / 80%)`).
3. **Columns at least 280px, 96px between rows, 64px between columns, rows aligned at the bottom.**
   - `styles.test.ts`: `lays the list out in columns of at least 280px` (`.art-list`: `repeat(auto-fill, minmax(280px, 1fr))`), `spaces rows 96px and columns 64px apart` (`row-gap: var(--space-24)`, `column-gap: var(--space-16)`, tokens are `6rem` and `4rem`), `aligns the rows at the bottom` (`align-items: end`).
4. **One column up to 700px.**
   - `styles.test.ts`: `shows one column on a phone` (`@media (max-width: 700px)` sets `.art-list` to `grid-template-columns: 1fr`; same media query form as the header).
5. **Title (italic) and artist centred below the painting.**
   - `ArtPiecePreview.test.tsx`: `shows the title and the artist below the painting` (the `figcaption` follows the frame and holds the title heading and the artist).
   - `styles.test.ts`: `centres the title in serif italic, 24px` (`.art-piece h2`), `centres the artist in small uppercase muted sans` (`.art-piece p`: sans, 13px, uppercase, 0.18em, muted).
6. **Bookmark stays on the painting's top right corner, whatever its shape.**
   - `ArtPiecePreview.test.tsx`: `puts the bookmark inside the frame that hugs the painting` (the button and the image share the same `.painting` parent; the button is not inside the link).
   - `styles.test.ts`: `makes the frame hug the painting` (`.painting`: `position: relative`, `width: fit-content`, centred). Existing `sizes the bookmark button as a 36px circle, 12px from the top right` stays unchanged.
   - Real corner position for tall, wide and square images cannot be measured in jsdom: verify by hand (see Verification).
7. **Lifts on hover, except with reduce motion.**
   - `styles.test.ts`: `lifts a painting 6px over 0.4s on hover` (`.art-piece:hover`: `translateY(-6px)`; transition `var(--duration-lift)`), `keeps paintings still when reduce motion is on` (inside `@media (prefers-reduced-motion: reduce)`: `transition: none` and `transform: none` for `.art-piece` and its hover).
8. **Title turns amber on hover.**
   - `styles.test.ts`: `turns the title amber on hover` (`.art-piece-link:hover`: `color: var(--color-highlight)`; the existing `a:hover` already does this, so this locks it in).
   - `ArtPiecePreview.test.tsx`: `opens the details page from the title and keeps where the visitor came from` (link name is the title, `href` is `/art-pieces/<slug>`; `state.from` stays covered by the existing `App.test.tsx` Back tests).
9. **Style guide shows the updated preview and grid.**
   - `StyleGuide.test.tsx`: `shows the preview with the frame and glow, favorite and not favorite` (molecules page), `shows the grid with three paintings` (organisms page).
   - `entries.test.tsx`: existing generated-uses and used-in checks stay; no new test.

## Design decisions (no open question)

- **One link, not two.** The bookmark is a button and cannot sit inside a link, and the frame must hold both image and bookmark. So the link moves to the title (`<h2><Link className="art-piece-link">`), and a `::after` on the link covers the whole card, so the painting is still clickable. The bookmark gets `z-index: 1` to stay on top. The link's accessible name becomes the title only (it was image alt plus title).
- **Frame:** `<div className="painting">` around the image and bookmark, with `--glow-start` and `--glow-end` set inline from `piece.colors` (the same way `ColorPalette` already sets colours inline).
- **Glow:** a `::before` gradient (135deg), `inset: -6%`, blurred, behind the image (as in `design-explorations/wireframes.html`).
- **Rows aligned at the bottom:** `align-items: end` on the grid, as in the wireframe.

## Tokens (approved: all nine)

`--space-16: 4rem`, `--space-24: 6rem`, `--shadow-painting: 0 30px 70px -20px rgb(0 0 0 / 80%)`, `--glow-opacity: 0.3`, `--blur-glow: 60px`, `--duration-lift: 0.4s`, `--font-size-title-list: 24px`, `--font-size-artist: 13px`, `--letter-spacing-artist: 0.18em`.
Plain component values, not tokens: 360px height, 280px column width, 6px lift, 700px breakpoint.

## Files

- `src/styles.css`: the nine tokens; `.art-list` (columns, gaps, bottom alignment, one column on phone); `.art-piece` (hover lift, reduce-motion off); `.painting` (frame, glow `::before`); `.painting img` (whole, shadow); `.art-piece figcaption`, `h2`, `p` (centred, italic title, artist type); `.art-piece-link` (plain title, amber on hover, stretched `::after`); bookmark `z-index` inside `.painting`.
- `src/components/ArtPiecePreview.tsx`: new structure (`figure` > `.painting` [image, bookmark] + `figcaption` [title link, artist]); glow colours as inline custom properties.
- `src/components/ArtPiecePreview.test.tsx`: new (tests in criteria 2, 5, 6, 8).
- `src/styles.test.ts`: new tests for criteria 1 to 8.
- `src/styleguide/entries.ts`: update notes for `artworkImage` (whole in lists, glow, shadow), `preview` (frame, glow, bookmark corner, lift, title link), `grid` (280px columns, gaps, one column on phone).
- `src/styleguide/levels/Molecules.tsx`: preview states stay "not favorite" and "favorite" (now showing frame and glow).
- `src/styleguide/levels/Gaps.tsx`: change "such as 14rem and 36px" to "such as 280px and 36px".
- `src/styleguide/generated.ts`: regenerate with the repo's own script if the "Uses" and "Used in" facts change (never typed by hand).
- `src/styleguide/StyleGuide.test.tsx`: new tests for criterion 9.
- `docs/plans/42-gallery-and-favorites-layout.md`: this plan, saved after approval.

Changes to existing tests, with the reason:

- `StyleGuide.test.tsx` `lists every token...`: row count 33 becomes 42, because of the 9 new tokens (as in #40 and #41).
- `StyleGuide.test.tsx` `shows what each component uses...`: the grid example expects `--space-6`, which the grid no longer uses; it expects `--space-24` instead (generated "Uses" fact changed on purpose).
- Any `App.test.tsx` test that finds the list link by image-plus-title name: only if one breaks because the link name is now the title alone; fix the query, never loosen the assertion. None is expected.

## Out of scope

- Spotlight and details pages (their paintings, glow, bookmark placement), the page width and padding (spec says 1100px; `main` is 60rem today), header, back link, comments.
- Changing the bookmark button's own look.
- Colour-contrast checks over the glow (the spec lists them as calculated).
- New breakpoints other than the 700px one the header already uses.

## Open questions

None. Answered: add all nine tokens.

## Verification

`npm run check`, `npm run lint`, `npm run format:check`, `npm run test:run` (also `rawValues.test.ts`: if it flags `--shadow-painting`, fix by how the value is written, never by loosening the test). Then by hand in `npm run dev` at 1280px and 390px, on `/art-pieces` and the favorites page: tall, wide and square paintings are whole and at most 360px high; glow shows in the painting's colours and no frame; 280px columns, 96px/64px gaps, bottoms aligned; one column at 390px; title italic and centred, artist below; bookmark sits on each image's top right corner and still toggles without opening the details page; clicking the painting or the title opens details and Back returns to the list; hover lifts 6px and turns the title amber; with reduce motion switched on (DevTools rendering) nothing moves; tab order is title link then bookmark with the amber outline; `/styleguide` molecules, organisms, tokens and gaps.

## After approval

1. Create `feature/42-gallery-and-favorites-layout` from `redesign` (we are on `redesign`, tree clean). The skill says `main`; this follows the user's instruction.
2. Save this plan as `docs/plans/42-gallery-and-favorites-layout.md`.
3. Commit only that file, then stop.
