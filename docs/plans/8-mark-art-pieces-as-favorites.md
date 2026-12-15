# Plan: issue 8, Mark Art Pieces as Favorites

## Context

Users want to mark art pieces as favorites on the Gallery, Spotlight and Details pages. One reusable button is shown on all three. The favorite status lives in `App` (it renders the `Routes`), keyed by `slug`, and the fetched art pieces are not changed.

## Goal

As an art enthusiast I want to mark art pieces as favorites with one click on any page, and see at a glance which ones are favorites, so I can find them more easily.

## Acceptance criteria and tests

New component test: `src/components/FavoriteButton.test.tsx`. Page-level tests go in `src/App.test.tsx`.

1. Button on each list entry: `App.test.tsx`: `shows a favorite button on each gallery entry` (3 buttons on `/art-pieces`).
2. Button on the details view: `App.test.tsx`: `shows a favorite button on the details page`.
3. Button on the spotlight view: `App.test.tsx`: `shows a favorite button on the spotlight`.
4. Click on a non-favorite saves it and shows it: `FavoriteButton.test.tsx`: `calls onToggle when clicked` and `shows the not-favorite state` (`aria-pressed="false"`, label "Add <name> to favorites"). `App.test.tsx`: `marks a piece as favorite after clicking its button`.
5. Click on a favorite removes it and shows it: `FavoriteButton.test.tsx`: `shows the favorite state` (`aria-pressed="true"`, label "Remove <name> from favorites"). `App.test.tsx`: `removes the favorite after clicking the button again`.
6. Favorites are visually highlighted: `App.test.tsx`: `highlights favorite pieces` (class `favorite` on the entry, details and spotlight container). `FavoriteButton.test.tsx`: `fills the heart for a favorite`. The actual colors cannot be checked in jsdom. I verify those by hand with `npm run dev`.

Also: `App.test.tsx`: `keeps the favorite when navigating between pages` (favorite in Gallery, open Details, still favorite). `App.test.tsx`: `only changes the clicked piece`. `App.test.tsx`: `clicking the favorite button does not open the details page`.

## Files

- `src/types.ts`: add `ArtPieceInfo = { slug: string; isFavorite: boolean }`.
- `src/components/FavoriteButton.tsx` (new): props `isFavorite`, `onToggle`, `pieceName`. A `<button type="button" aria-pressed aria-label>` with a heart icon, filled when favorite.
- `src/components/FavoriteButton.test.tsx` (new): the component tests above.
- `src/App.tsx`: `useState<ArtPieceInfo[]>([])`, a `toggleFavorite(slug)` handler and an `isFavorite(slug)` lookup. Pass both to `Spotlight`, `ArtPieces` and `ArtPieceDetails`.
- `src/components/ArtPieces.tsx`, `ArtPiecePreview.tsx`: pass the props through. The button sits next to the `Link`, not inside it, so a click does not navigate. The `figure` gets class `favorite` when favorite.
- `src/components/Spotlight.tsx`, `ArtPieceDetails.tsx`: render the button, add class `favorite` when favorite.
- `src/styles.css`: button and highlight styles.
- `package.json` and the lockfile: add `lucide-react` for the heart icon (`npm install lucide-react`).

Changes to existing tests:

- `src/components/ArtPieceDetails.test.tsx`: the render passes the new required props (`isFavorite`, `onToggleFavorite`). No assertions change.
- `src/App.test.tsx`: no existing test changes.

## Out of scope

Persisting favorites (they reset on reload, no localStorage), a favorites-only filter or page, changes to the fetched data, counts, and any change to navigation or routing.

## Open questions

None. Decided with the user:

- The heart icon comes from `lucide-react` (added as a dependency).
- Favorites live in `App` state only and reset on reload. No localStorage.

## Verification

`npm run check`, `npm run lint`, `npm run format:check`, `npm run test:run`, `npm run coverage`, `npm run build`, plus a manual check in `npm run dev` of the button and highlight on all three pages.

## After approval

Only: create `feature/8-mark-art-pieces-as-favorites` from `main`, save this plan as `docs/plans/8-mark-art-pieces-as-favorites.md`, commit that file only. Then stop.
