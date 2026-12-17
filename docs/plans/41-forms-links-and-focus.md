# Plan: issue 41, Forms, Links and Focus

## Context

Part of the redesign (spec: `docs/design/louvre-ambient.md`, "Back link", "Comment form", "Comments", "Colour palette", "Focus", "Messages"), released together through `redesign`. Depends on #38 (merged). As asked, the branch `feature/41-forms-links-and-focus` is created from `redesign` (not `main`), and its PR targets `redesign`.

#38 already styled most of the form, comments, palette and focus rules. What is missing: uppercase on "Add comment", swatches are 40px not 36px and not centred, the Back link has no styles and sits below the palette, the date is 12.8px not 12px, and the messages are unstyled `<p>`s. Criteria that are already met get a test that locks them in.

## Goal

As an art enthusiast I want controls that are quiet, clear and consistent, so I can use the gallery comfortably, also with a keyboard.

## Acceptance criteria and tests

In this order. CSS tests go in `src/styles.test.ts` (jsdom does not run CSS, so they read the rules, as for #40).

1. **Comment input: filled, visible edge, 12px corners, label above.** (already met)
   - `styles.test.ts`: `styles the comment input as filled with an edge and 12px corners` (`input` rule: `background: var(--color-line)`, `1px solid var(--color-input-edge)`, `--radius-input` is `12px`).
   - `CommentForm.test.tsx`: `puts the label above the field` (label precedes the input; `.comment-form` is a one-column grid).
2. **"Add comment": amber pill, dark uppercase text, faded when disabled.**
   - `styles.test.ts`: `makes the comment button an amber pill with dark uppercase text` (`.comment-form button`: amber background, `--color-on-highlight`, `--radius-round`, `text-transform: uppercase`).
   - `styles.test.ts`: `fades the disabled comment button to 35%`.
3. **"Back" is a quiet "← Back" link, at least 40px high, read as "Back".**
   - `ArtPieceDetails.test.tsx`: `hides the arrow of the back link from screen readers` (the arrow is `aria-hidden`; the existing `shows a back link` keeps checking the name "Back").
   - `ArtPieceDetails.test.tsx`: `shows the back link before the artwork` (it is at the top, outside the `article`, so the bookmark button keeps the image corner).
   - `styles.test.ts`: `styles the Back link as a quiet 40px link` (`.back-link`: sans, `--font-size-back`, muted, no underline, `min-height: 40px`), and `underlines the Back link in the text colour on hover and focus`.
4. **"Back" still returns to the list the visitor came from.** Existing `App.test.tsx` tests `shows the gallery after clicking Back` and `goes back to the favorites page after clicking Back` stay unchanged and must pass. No new test.
5. **Comments: dividers, date under the text.** (already met)
   - `styles.test.ts`: `separates comments with dividers` (`.comments li` bottom border `--color-line`), `shows the comment date under the text in small muted sans` (`.comments time`: block, sans, `--font-size-date`, muted).
   - `Comments.test.tsx`: only if missing, a test that each date follows its text.
6. **Swatches: 36px circles, centred, thin edge.**
   - `styles.test.ts`: `makes swatches 36px circles with a thin edge` (`.palette li`: 36px, `--radius-round`, `1px solid var(--color-line)`), `centres the palette and its heading` (`.palette` centred, `.color-palette h3` centred; answer from the user: heading and swatches).
7. **Amber focus outline on every link, button and input.** (already met)
   - `styles.test.ts`: `shows a 2px amber outline 3px away on focus` (adds the `3px` offset to the existing check) and `never removes the focus outline` (no `outline: none` or `0` in the stylesheet).
   - `ArtPieceDetails.test.tsx`: `reaches the back link, the field and the button with the keyboard` (Tab order, after typing so the button is enabled).
   - The look of the outline (`:focus-visible`) cannot be checked in jsdom: verify by hand by tabbing through every page.
8. **Messages keep their wording and are centred.**
   - `styles.test.ts`: `centres the messages` (`.message`: `text-align: center`).
   - `App.test.tsx`: `styles the loading, error, empty and not found messages` (the four messages in `App.tsx` and "Art piece not found" have the `message` class). Existing wording tests stay unchanged.
9. **Style guide shows these components and their states.**
   - `StyleGuide.test.tsx`: `shows the Back link and the messages with their states`.
   - `entries.test.tsx`: existing "every component has an entry" and generated-uses checks stay; update a generated fact only if it changes on purpose.

## Tokens (approval of this plan is the approval to add them)

- `--font-size-date: 12px` (spec: date of a comment, sans 12px). `--font-size-small` (0.8rem) stays, still used by the style guide.
- `--font-size-back: 13px` (spec: Back link, sans 13px).

No other tokens. The 36px swatch and 40px Back height are component sizes, which `rawValues.test.ts` allows.

## Files

- `src/styles.css`: the two tokens; `.back-link` (+ hover and focus); uppercase on `.comment-form button`; `.comments time` uses `--font-size-date`; `.palette li` 36px; `.palette` and `.color-palette h3` centred; `.message` centred.
- `src/components/ArtPieceDetails.tsx`: Back link first, outside the `article` (fragment), as `<Link className="back-link" …><span aria-hidden="true">←</span> Back</Link>`; "Art piece not found" gets `className="message"`.
- `src/components/ColorPalette.tsx`: `className="color-palette"` on the section.
- `src/App.tsx`: `className="message"` on "Loading art pieces…", "Could not load the art pieces.", "No favorites yet", "Page not found". "Loading style guide…" (development only) is left alone.
- `src/styleguide/entries.ts`: new entries `backLink` and `message`; updated notes for `formControls` (uppercase, focus), `textAndLink` (focus ring), `palette` (36px, centred), `comment` (dividers).
- `src/styleguide/levels/Atoms.tsx`: Back link item, and messages item with states loading, could not load, empty, not found.
- `src/styleguide/levels/Gaps.tsx`: remove "The Back link has no styles" and "Loading and error messages … no styles"; fix the size example (`2.5rem` becomes `36px`).
- `src/styleguide/Tokens.tsx`: samples for the two new font-size tokens.
- Tests: `src/styles.test.ts`, `src/components/CommentForm.test.tsx`, `ArtPieceDetails.test.tsx`, `App.test.tsx`, `src/styleguide/StyleGuide.test.tsx`; `Comments.test.tsx` only if needed.
- `docs/plans/41-forms-links-and-focus.md`: this plan, saved after approval.

Changes to existing tests, with the reason:

- `StyleGuide.test.tsx`: the token count goes up by 2 (22 to 33 or the current count plus 2), because of the 2 new tokens, as in #40.
- Nothing else. No existing test is loosened.

## Out of scope

- Section heading type ("Comments", "Color palette": sans, uppercase, 0.18em), painting titles, artist names, bookmark, header, page padding.
- "No comments yet" styling, "Loading style guide…".
- Keeping focus from hiding behind the sticky header.
- New breakpoints, new routes, changes to comment behaviour.

## Open questions

None. Answered: add the two font tokens; centre both the palette heading and the swatches.

## Verification

`npm run check`, `npm run lint`, `npm run format:check`, `npm run test:run`; then by hand in `npm run dev` at 1280px and 390px: details page (Back at the top left, bookmark still on the image corner, Tab through Back, field, button, header links, amber outline everywhere), type and add a comment, disabled button faded, swatches 36px centred, loading/error (block the network)/empty favorites/unknown slug/unknown URL messages centred, `/styleguide`.

## After approval

1. Create `feature/41-forms-links-and-focus` from `redesign` (we are on `redesign`, tree clean). The skill says `main`; this follows the user's instruction.
2. Save this plan as `docs/plans/41-forms-links-and-focus.md`.
3. Commit only that file, then stop.
