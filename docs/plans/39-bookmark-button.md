# Plan: issue 39, Bookmark Button

## Context

Part of the redesign (spec: `docs/design/louvre-ambient.md`, "Bookmark button"), released together through `redesign`. Depends on #38 (merged). Branch `feature/39-bookmark-button` is created from `redesign` (not `main`); its PR targets `redesign`.

## Goal

As an art enthusiast I want to save a painting with a discreet bookmark, so that I can collect favourites without the button distracting from the art.

## Acceptance criteria and tests

In this order.

1. **Not a favorite: outlined bookmark.** `FavoriteButton.test.tsx`: `does not fill the bookmark for a non-favorite` (svg `fill="none"`; replaces "does not fill the heart"). Colours (white on black 55%, white edge 40%): by hand.
2. **Favorite: filled, dark bookmark on an amber circle.** `FavoriteButton.test.tsx`: `fills the bookmark for a favorite` (svg `fill="currentColor"`). Also `styles.test.ts`: `shows a saved bookmark in the dark colour on the highlight` (the `[aria-pressed="true"]` rule uses `--color-on-highlight` and `--color-highlight`). Look: by hand.
3. **36px circle, 12px from top right.** `styles.test.ts`: `sizes the bookmark button as a 36px circle, 12px from the top right` (reads the rule: width/height 36px, `--space-3` = 12px for top/right, `--radius-round`). Position on a real painting: by hand in `npm run dev` (gallery, spotlight, details).
4. **Accessible names and pressed state kept.** Existing tests `shows the not-favorite state` and `shows the favorite state` stay unchanged and must pass.
5. **Click adds or removes the favorite.** Existing `calls onToggle when clicked` and the favorites tests in `App.test.tsx` stay unchanged.
6. **Keyboard focus outline.** The global rule from #38 (`button:focus-visible`, 2px amber, 3px offset) already covers it. `styles.test.ts`: `keeps the focus outline on buttons` (the rule exists and the bookmark rule does not set `outline: none`). By hand: Tab to the button. Announcements stay with #31.
7. **Style guide shows both states and an updated usage note.** `StyleGuide.test.tsx`: `Favorite button` entry's note mentions "bookmark" (the existing check at line 133 is updated, see below); existing atoms test shows both states (off, on) already; no change to `Atoms.tsx` needed unless states are missing.

## Tokens (approval of this plan is the approval to add them)

`rawValues.test.ts` rejects raw colours and raw `top`/`right` values, so the spec's values need tokens:

| Token                  | Value                    | Job                                                |
| ---------------------- | ------------------------ | -------------------------------------------------- |
| `--space-3`            | `0.75rem`                | 12px offset of the bookmark from the corner        |
| `--color-overlay`      | `rgb(0 0 0 / 55%)`       | quiet fill of the unsaved bookmark over a painting |
| `--color-overlay-edge` | `rgb(255 255 255 / 40%)` | edge of the unsaved bookmark                       |

The 36px size stays a literal (width/height are not checked and sizes are a known gap in `Gaps.tsx`).

## Files

- `src/components/FavoriteButton.tsx`: `Heart` becomes lucide `Bookmark` (exists in the installed lucide-react); same props, names, `aria-pressed`, fill logic.
- `src/styles.css`: add the three tokens; `.favorite-button` is 36px, `top`/`right` `var(--space-3)`, `--color-overlay` background, 1px `--color-overlay-edge` border, text colour; `[aria-pressed="true"]` keeps dark icon on amber (border matches highlight).
- `src/styleguide/entries.ts`: update the "Favorite button" note (bookmark, 36px, 12px from the corner, outlined vs filled on amber; still needs a positioned parent).
- `src/styleguide/levels/Atoms.tsx`: only if the two states need a darker backdrop to be visible (the unsaved button is translucent); otherwise unchanged.
- `src/styleguide/levels/Gaps.tsx`: unchanged unless a listed gap is closed.
- `src/styles.test.ts`: new tests above.
- `src/components/FavoriteButton.test.tsx`: renamed tests (below).
- `docs/plans/39-bookmark-button.md`: this plan, saved after approval.

Changes to existing tests, with the reason:

- `FavoriteButton.test.tsx`: `fills the heart for a favorite` and `does not fill the heart for a non-favorite` are renamed to "bookmark"; the assertions (fill `currentColor` / `none`) are unchanged.
- `App.test.tsx:347-398`: helper `heartOf` and three test names mention "heart"; renamed to "bookmark" only. Assertions unchanged.
- `StyleGuide.test.tsx:133`: expects the note to contain "heart icon"; changed to the new wording (the note changed on purpose).

## Out of scope

- Focus announcements and other keyboard work (#31).
- Other redesign components, layouts, the Spotlight edge-of-column gap.
- Making the 36px size a token.
- Renaming `FavoriteButton` or its CSS class.

## Open questions

- Add the three tokens above? (Plan approval counts as approval, per CLAUDE.md.)
- #31 touches the same button; this plan assumes #39 goes first, and #31 then only adds what the focus rule does not already cover.

## Verification

`npm run check`, `npm run lint`, `npm run format:check`, `npm run test:run`; then by hand in `npm run dev` (gallery, spotlight, details, `/styleguide`).
