# Plan: issue 5, Spotlight Page

## Goal

As an art enthusiast I want to see a spotlight art piece on the homepage, so that I get inspirational highlights.

## Acceptance criteria and tests

Tests for the page are in `src/App.test.tsx` (same setup as issue 4: `MemoryRouter`, fresh SWR cache, fake `fetch` with three pieces). Tests for the random function are in `src/getRandomArtPiece.test.ts`. In implementation order:

| #   | Criterion / task                                          | Test file and name                                                                                                                  |
| --- | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Task: function to select a random art piece               | `getRandomArtPiece.test.ts`: `returns the piece at the index given by Math.random` (stub `Math.random`)                             |
| 2   | The spotlight is available on `/`                         | `App.test.tsx`: `shows the spotlight on /`                                                                                          |
| 3   | One art piece is randomly selected                        | `App.test.tsx`: `spotlights the piece chosen by Math.random` (stub `Math.random` to 0.5, expect "Second Piece" image)               |
| 4   | The image of the selected piece is displayed              | `App.test.tsx`: `shows the image of the spotlighted piece`                                                                          |
| 5   | The artist's name is displayed                            | `App.test.tsx`: `shows the artist of the spotlighted piece`                                                                         |
| 6   | Hint: pick only once, not on every re-render              | `App.test.tsx`: `keeps the same spotlight piece when re-rendered` (re-render, `Math.random` called once per mount of the spotlight) |
| 7   | Loading and error states on `/` (consistent with issue 4) | `App.test.tsx`: `shows a loading message on / while fetching`, `shows an error message on / when the request fails`                 |

Also check by hand: `npm run dev`, open `http://localhost:3000/`, reload a few times and see different real images with the artist's name.

## Files

| File                            | Change                                                                                                                                                                               |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/getRandomArtPiece.ts`      | New: `getRandomArtPiece(pieces)` returns `pieces[Math.floor(Math.random() * pieces.length)]`                                                                                         |
| `src/getRandomArtPiece.test.ts` | New: test 1                                                                                                                                                                          |
| `src/components/Spotlight.tsx`  | New: takes `pieces`, picks once with `useState(() => getRandomArtPiece(pieces))`, renders `section.spotlight` with image (alt = title) and artist; renders nothing for an empty list |
| `src/App.tsx`                   | Route `/` shows `Spotlight` (with the same loading/error handling as the gallery) instead of the placeholder; loading/error rendering shared in one helper                           |
| `src/App.test.tsx`              | Add tests 2 to 7                                                                                                                                                                     |

Changes to existing tests: none. The existing gallery tests do not touch `/`. `src/styles.css` already has `.spotlight img`.

## Out of scope

- Navigation, "Page not found" (issue 6), details page, favorites, comments, colors.
- Showing the title in the spotlight (the issue asks for image and artist only).
- New styles and dependencies.

## Open questions

None that block the work. My choices, tell me if you want them different:

- The spotlight reuses the gallery's loading and error texts.
- The image's alt text is the art piece's title.
- A new random piece is picked each time the spotlight mounts (each visit to `/`), but not on re-render.

## Verification

`npm run check`, `npm run lint`, `npm run format:check`, `npm run test:run`, `npm run coverage`, `npm run build` pass, plus the manual browser check.

## After approval

Only: create `feature/5-spotlight-page` from `main`, save this plan as `docs/plans/5-spotlight-page.md`, commit that file only. Then stop.
