# Plan: issue 6, App Navigation Design

## Goal

As an art enthusiast I want to switch between the Spotlight and Gallery views, so that I can navigate the app easily. Both pages share one layout with a single navigation.

## Acceptance criteria and tests

New tests go in `src/components/Navigation.test.tsx` (component alone, in a `MemoryRouter`) and `src/App.test.tsx` (whole app, same helpers `appAt`/`renderApp` as before). In implementation order:

| #   | Criterion / task                              | Test file and name                                                                                                                                                             |
| --- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | A link "Spotlight" is displayed               | `Navigation.test.tsx`: `shows a link labeled Spotlight` (role link, href `/`)                                                                                                  |
| 2   | A link "Gallery" is displayed                 | `Navigation.test.tsx`: `shows a link labeled Gallery` (role link, href `/art-pieces`)                                                                                          |
| 3   | The link of the current page is highlighted   | `Navigation.test.tsx`: `highlights Spotlight on /`, `highlights Gallery on /art-pieces`, `does not highlight Spotlight on /art-pieces` (class `active`; covers the `end` prop) |
| 4   | Clicking "Spotlight" shows the Spotlight page | `App.test.tsx`: `shows the spotlight after clicking Spotlight` (start on `/art-pieces`, click, expect spotlight image; uses `userEvent`)                                       |
| 5   | Clicking "Gallery" shows the Gallery page     | `App.test.tsx`: `shows the gallery after clicking Gallery` (start on `/`, click, expect list)                                                                                  |
| 6   | Unknown URLs show "Page not found"            | `App.test.tsx`: `shows Page not found on an unknown URL`                                                                                                                       |
| 7   | Task: Navigation rendered once, on all pages  | `App.test.tsx`: `shows the navigation once on every page` (on `/`, `/art-pieces`, `/nope`: exactly one `navigation` landmark)                                                  |

Also check by hand: `npm run dev`, click between the pages, see the active link highlighted, open `http://localhost:3000/nope`.

Note: `@testing-library/user-event` may not be installed. If not, use `fireEvent.click` from React Testing Library instead of adding a dependency (will check at implementation).

## Files

| File                                 | Change                                                                                                                                                    |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/Navigation.tsx`      | New: `<nav>` with two `NavLink`s: "Spotlight" to `/` with `end`, "Gallery" to `/art-pieces`                                                               |
| `src/components/Navigation.test.tsx` | New: tests 1 to 3                                                                                                                                         |
| `src/App.tsx`                        | Render `<Navigation />` once next to `<h1>`, outside `<Routes>`; add `<Route path="*">` with `<p>Page not found</p>` (outside the loading/error handling) |
| `src/App.test.tsx`                   | Add tests 4 to 7                                                                                                                                          |

Changes to existing tests: none. `src/styles.css` already has styles for `nav` and `nav a.active`, so no style changes.

## Out of scope

- Details page, favorites, comments, colors, any further routes.
- Restyling the navigation, new dependencies, redirects.
- Changing loading/error behaviour of the pages.

## Open questions

None that block the work. My choices, tell me if you want them different:

- The "Page not found" route does not fetch, so it shows immediately, with the navigation still visible.
- The navigation shows during loading and error states too, since it is outside the routes.
- The nav gets an `aria-label` only if needed to tell it apart; the single `<nav>` already has the `navigation` role.

## Verification

`npm run check`, `npm run lint`, `npm run format:check`, `npm run test:run`, `npm run coverage`, `npm run build` pass, plus the manual browser check.

## After approval

Only: create `feature/6-app-navigation-design` from `main`, save this plan as `docs/plans/6-app-navigation-design.md`, commit that file only. Then stop.
