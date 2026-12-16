# Plan: issue 11, Show Color Palette

## Context

The details page shows an art piece but not its colors. The API already sends them as hex strings (`colors`, see the API section of `README.md`), and the app does not use them yet. Issue 11 adds a color palette to the details page. `src/styles.css` already has a `.palette` style (2.5rem circles).

## Goal

As an art enthusiast I want to see the color palette of an art piece, so that I can find color inspiration.

## Acceptance criteria and tests

In this order.

1. The details page displays a list of all colors of the art piece.
   - `src/components/ColorPalette.test.tsx`: `lists every color in the given order`
   - `src/App.test.tsx`: `shows the color palette of the art piece on the details page`
2. Colors are displayed visually, as circles.
   - `ColorPalette.test.tsx`: `fills each entry with its color`
   - The round shape comes from CSS, which jsdom does not load: check it by hand in `npm run dev`.

"All colors used in the image" means all colors the API lists for the piece. The app does not analyze the image.

## Files

- `src/types.ts`: add `colors: string[]` to `ArtPiece`.
- `src/components/ColorPalette.tsx` (new): prop `colors: string[]`. A `<section>` with the heading "Color palette" (same pattern as `Comments.tsx`), then `<ul className="palette">` with one `<li>` per color: `backgroundColor`, and the hex code as `aria-label` and `title`.
- `src/components/ArtPieceDetails.tsx`: render `<ColorPalette colors={piece.colors} />` below the genre, above the Back link.
- `src/components/ColorPalette.test.tsx` (new).

`src/styles.css` needs no change.

### Changes to existing tests

Test data, one new test, and five narrowed tests (approved during implementation, because the palette is a second list on the details page). The other tests and assertions do not change.

- `src/components/ArtPieceDetails.test.tsx`: add `colors` to the typed `piece`, otherwise the type check fails.
- `src/getRandomArtPiece.test.ts`: add `colors` to the typed `pieces`, for the same reason.
- `src/App.test.tsx`: add `colors` to the `artPieces` fixtures, and add the new test.
- `src/App.test.tsx`: `adds a submitted comment to the list`, `lists the newest comment first` and `keeps the comments when a piece is marked as favorite` search for list items inside the Comments section only. `navigates to the details page after clicking an art piece` checks that another piece is gone instead of that there is no list. `shows the gallery after clicking Back` looks for another piece instead of any list (found in review).

## Out of scope

Visible hex codes, copying colors, palettes outside the details page, extracting colors from the image, `dimensions`, restyling, new dependencies.

## Open questions

None. Decided with the user: circles only, with the hex code as accessible name and tooltip.

## Verification

`npm run check`, `npm run lint`, `npm run format:check`, `npm run test:run`, `npm run coverage`, `npm run build`. By hand in `npm run dev`: open a few art pieces, check that the circles match the image, that hovering shows the hex code and that the console has no warnings. The live API response was not fetched while planning, so this is also the check that it matches the README.

## After approval

Only: create `feature/11-show-color-palette` from `main`, save this plan as `docs/plans/11-show-color-palette.md`, commit that file only. Then stop.
