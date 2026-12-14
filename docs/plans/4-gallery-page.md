# Plan: issue 4, Gallery Page

## Goal

As an art enthusiast I want to see a list of all art pieces, so that I get an overview of each one. This is the first user story: the app is still the empty starter and has no tests.

## Acceptance criteria and tests

All tests are in `src/App.test.tsx`. They render `<App />` in a `MemoryRouter` with a fresh SWR cache for each test, and replace `fetch` with a fake that returns three art pieces, so no test uses the network.

In implementation order:

| #   | Criterion                              | Test name                                       |
| --- | -------------------------------------- | ----------------------------------------------- |
| 1   | The list is available on `/art-pieces` | `shows the art piece list on /art-pieces`       |
| 2   | All art pieces are displayed in a list | `lists all art pieces`                          |
| 3   | Each image is displayed                | `shows the image of each art piece`             |
| 4   | Each title is displayed                | `shows the title of each art piece`             |
| 5   | Each artist's name is displayed        | `shows the artist of each art piece`            |
| 6   | Loading state (task)                   | `shows a loading message while fetching`        |
| 7   | Error state (task)                     | `shows an error message when the request fails` |

Also check by hand: `npm run dev`, open `http://localhost:3000/art-pieces` and see real images, titles and artists. The tests cannot prove that the real API and images load.

## Files

| File                                 | Change                                                                                              |
| ------------------------------------ | --------------------------------------------------------------------------------------------------- |
| `src/App.test.tsx`                   | New: the tests above                                                                                |
| `src/types.ts`                       | New: type `ArtPiece` with only `slug`, `name`, `artist`, `imageSource`                              |
| `src/fetcher.ts`                     | New: `fetcher` returning `ArtPiece[]`, throws when the response is not `ok`                         |
| `src/App.tsx`                        | Fetch with `useSWR`, add routes `/` and `/art-pieces`, show loading and error states on the gallery |
| `src/components/ArtPieces.tsx`       | New: the list (`ul.art-list`)                                                                       |
| `src/components/ArtPiecePreview.tsx` | New: one piece (image, title as `h2`, artist)                                                       |
| `sonar-project.properties`           | Add `src/types.ts` to `sonar.coverage.exclusions` (types only, as in the course exercise)           |

There are no existing tests to change. `src/styles.css` already has the `.art-list` and `.art-piece` styles.

The data is fetched once in `App.tsx` and passed down as props, as the issue's hint suggests, so later pages can use it.

## Out of scope

- Spotlight page (issue 5): `/` keeps the current placeholder text.
- Navigation links and "Page not found" (issue 6).
- Details page and links to it, favorites, comments, colors.
- New styles and new dependencies.

## Open questions

None that block the work. These are my choices; say if you want them different:

- The loading text is "Loading art pieces…" and the error text is "Could not load the art pieces."
- Each image's alt text is the title of the art piece.

## Verification

- `npm run check`, `npm run lint`, `npm run format:check`, `npm run test:run`, `npm run coverage` and `npm run build` pass.
- The manual browser check above.

## After approval

Only these three things: create `feature/4-gallery-page` from `main`, save this plan as `docs/plans/4-gallery-page.md`, and commit that file. Then stop.
