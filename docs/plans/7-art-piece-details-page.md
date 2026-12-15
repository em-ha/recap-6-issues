# Plan: issue 7, Art Piece Details Page

## Context

Issue 7 adds a details page at `/art-pieces/:slug`. The `ArtPiece` type has no `year` or `genre` yet. I could not check the API response (the curl was denied). I assume it returns `year` and `genre`, so verify that first.

## Goal

As an art enthusiast I want to open an art piece and see its image, title, artist, year and genre, with a way back to the gallery.

## Acceptance criteria and tests

New component test: `src/components/ArtPieceDetails.test.tsx`. Route and list tests go in `src/App.test.tsx`. The fixtures in `App.test.tsx` get `year` and `genre`.

1. List links to details: `App.test.tsx`: `links each art piece to its details page` (href `/art-pieces/first-piece`). Then `navigates to the details page after clicking an art piece`.
2. Route `/art-pieces/:slug`: `App.test.tsx`: `shows the details on /art-pieces/second-piece`.
3. Image: `ArtPieceDetails.test.tsx`: `shows the image`.
4. Title: `ArtPieceDetails.test.tsx`: `shows the title` (heading level 2).
5. Artist: `ArtPieceDetails.test.tsx`: `shows the artist`.
6. Year: `ArtPieceDetails.test.tsx`: `shows the year`.
7. Genre: `ArtPieceDetails.test.tsx`: `shows the genre`.
8. Back button displayed: `ArtPieceDetails.test.tsx`: `shows a back link`.
9. Back navigates to the list: `App.test.tsx`: `shows the gallery after clicking Back`.
10. Unknown slug: `App.test.tsx`: `shows Art piece not found for an unknown slug`. The page must not crash, and the navigation stays visible.

Also: details route shows the loading and error messages like the other pages (`App.test.tsx`: `shows a loading message on a details page while fetching`). I will check in the browser by hand with `npm run dev`.

## Files

- `src/types.ts`: add `year: string` and `genre: string` to `ArtPiece`.
- `src/components/ArtPieceDetails.tsx` (new): takes `pieces`, reads `slug` with `useParams`, finds the piece, renders `<article className="details">` with image, h2, artist, year, genre and a back `Link` to `/art-pieces`, or `<p>Art piece not found</p>`.
- `src/components/ArtPieceDetails.test.tsx` (new): tests 3 to 8, in a `MemoryRouter` with `Routes`.
- `src/components/ArtPiecePreview.tsx`: wrap the image and title in `<Link to={`/art-pieces/${piece.slug}`}>`.
- `src/App.tsx`: add `<Route path="/art-pieces/:slug">` via `renderWithPieces`, placed before `*`.
- `src/App.test.tsx`: add tests 1, 2, 9 and 10 plus the loading test.

Changes to existing tests: the fixture objects in `App.test.tsx` get `year` and `genre`, because the type now requires them. No assertions change. `.details img` styles already exist in `styles.css`; I will add none unless the back link needs them.

## Out of scope

Favorites, comments, colors and dimensions, restyling, a 404 for non-matching routes beyond the existing one, new dependencies, and fetching a single piece from the API (I reuse the list data).

## Open questions

- Does the API return `year` and `genre`? I will confirm before implementing.
- The back button is a `Link` to `/art-pieces`, not `navigate(-1)`. That way it works after a direct visit to the URL. Tell me if you want browser-history back instead.
- The year type is `string`, because the API appears to return text such as "1565". I will change it if the data shows a number.

## Verification

`npm run check`, `npm run lint`, `npm run format:check`, `npm run test:run`, `npm run coverage`, `npm run build`, plus a manual browser check of click-through, back and an unknown slug.

## After approval

Only: create `feature/7-art-piece-details-page` from `main`, save this plan as `docs/plans/7-art-piece-details-page.md`, commit that file only. Then stop.
