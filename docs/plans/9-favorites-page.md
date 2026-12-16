# Plan: issue 9, Favorites Page

## Context

Issue 8 added favorites, kept in `App` state. There is no place to see them together. Issue 9 adds a `/favorites` page and a navigation link to it, reusing the gallery list.

## Goal

As an art enthusiast I want to see a list of all my favorite art pieces, so that I have an overview of what I saved.

## Acceptance criteria and tests

In this order. Page tests go in `src/App.test.tsx`.

1. "Favorites" link in the navigation: `components/Navigation.test.tsx`: `shows a link labeled Favorites` (href `/favorites`) and `highlights Favorites on /favorites`.
2. Clicking it shows the page on `/favorites`: `App.test.tsx`: `shows the favorites page after clicking Favorites`.
3. All favorites, and only favorites, as a list: `App.test.tsx`: `lists only the favorite pieces on /favorites` (mark two of three in the gallery, then open Favorites).
4. Image, title and artist: `App.test.tsx`: `shows image, title and artist of a favorite`.
5. Active favorite button: `App.test.tsx`: `shows an active favorite button on each favorite` (`aria-pressed="true"`) and `removes a piece from the favorites page after clicking its button`.

Also, decided with the user:

- Empty state: `shows No favorites yet when nothing is marked` (also after the last one is removed: `shows No favorites yet after removing the last favorite`).
- Back goes to where you came from: `goes back to the favorites page after clicking Back`. A direct visit still goes to the gallery, which the existing tests `shows the gallery after clicking Back` and `shows a back link` cover.

Also: `shows a loading message on /favorites while fetching`.

## Files

- `src/components/Navigation.tsx`: add `<NavLink to="/favorites">Favorites</NavLink>` after Gallery.
- `src/App.tsx`: add `<Route path="/favorites">` through `renderWithPieces`. It filters the pieces with the existing `isFavorite` and renders the existing `ArtPieces`, or `<p>No favorites yet</p>` if there are none.
- `src/components/ArtPiecePreview.tsx`: the details `Link` passes `state={{ from: pathname }}` (from `useLocation`).
- `src/components/ArtPieceDetails.tsx`: the Back `Link` goes to `location.state?.from`, or `/art-pieces` if there is none.
- `src/App.test.tsx`, `src/components/Navigation.test.tsx`: new tests only.

Changes to existing tests: none.

## Out of scope

Persisting favorites (they still reset on reload), sorting, filtering or counting favorites, a new page heading, restyling, and new dependencies. The Spotlight page has no link to the details page and gets none.

## Open questions

None. Decided with the user:

- An empty Favorites page shows "No favorites yet".
- Back on the details page returns to the page you came from.

## Verification

`npm run check`, `npm run lint`, `npm run format:check` (already fails on `.claude/skills/plan-feature/SKILL.md`), `npm run test:run`, `npm run coverage`, `npm run build`. By hand in `npm run dev`: mark pieces, open Favorites, remove one, open details from Favorites and click Back.

## After approval

Only: create `feature/9-favorites-page` from `main`, save this plan as `docs/plans/9-favorites-page.md`, commit that file only. Then stop.
