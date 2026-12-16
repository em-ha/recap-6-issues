# Plan: issue 34, Style Guide for the Design System

## Context

The design process is moving from Figma into code, and the app has no overview of its design system: values are typed directly into `src/styles.css`, and nothing shows the components, their states or how they connect. Issue 34 adds a development-only style guide, organised with atomic design.

A prototype exists in the local commit `ec66be6` (branch `feature/styleguide`, never pushed). It was not built test-first. It is the reference here: for each criterion the test is written and seen failing first, then the matching code is brought over.

## Goal

As a product designer I want to see the tokens and components of the app and how they are connected, so that I can explore and maintain the design system without Figma.

## Acceptance criteria and tests

In this order. `route.test.tsx` and `StyleGuide.test.tsx` are new files in `src/styleguide/`.

1. **The app looks the same as before** (the tokens in `styles.css`).
   - No test: jsdom does not render styles. Check that replacing every `var(…)` with its value gives the CSS on `main`, and compare the four screens by eye.
2. **In development, `/styleguide` opens on the Tokens page.**
   - `route.test.tsx`: `opens the style guide on the tokens page`
3. **The Tokens page lists every token with its value and a sample.**
   - `StyleGuide.test.tsx`: `lists every token in the stylesheet with its value and a sample`
4. **The style guide does not show the app's title and bottom navigation.**
   - `route.test.tsx`: `hides the app title and navigation in the style guide`
5. **A drawer on the left links to six separate pages.**
   - `StyleGuide.test.tsx`: `opens a page for each link in the drawer`
   - The position on the left: by eye.
6. **The link of the current page is highlighted.**
   - `StyleGuide.test.tsx`: `highlights the link of the current page`
7. **A "Menu" button opens and closes the drawer.**
   - `StyleGuide.test.tsx`: `opens and closes the drawer with the menu button`
8. **Each component entry shows uses, used in and a usage note.**
   - `StyleGuide.test.tsx`: `shows what each component uses, where it is used and a usage note`
9. **Favorite button, art piece preview and comments are shown in their states.**
   - `StyleGuide.test.tsx`: `shows the favorite button off and on`, `shows the preview as favorite and not favorite`, `shows the comments empty and filled`
10. **Templates and pages shows the four screens at phone and desktop width.**
    - `StyleGuide.test.tsx`: `shows the real screens at phone and desktop width`
    - That the frames load and fit side by side: by eye. This was never seen working in the prototype.
11. **The Gaps page lists known inconsistencies.**
    - `StyleGuide.test.tsx`: `lists the known inconsistencies`
12. **The production build does not contain the style guide.**
    - No test: tests run in development mode. Run `npm run build` and search `dist/` for the style guide's text.

**Pause before the pull request:** you review and rewrite the usage notes in `entries.ts` and the list of gaps.

## Files

- `src/styles.css`: a `:root` block of tokens for colours, spacing, font and radii, used by the existing rules.
- `src/App.tsx`: lazy, development-only `/styleguide/*` route, rendered without the app's title and `Navigation`.
- `vite.config.ts`: let tests read `styles.css` as text (`test.css.include`).
- `src/styleguide/` (new):
  - `StyleGuide.tsx` (drawer and page routes), `Item.tsx`, `Tokens.tsx`, `entries.ts`, `sample.ts`, `styleguide.css`
  - `levels/`: `TokensPage`, `Atoms`, `Molecules`, `Organisms`, `Screens`, `Gaps`
  - `route.test.tsx`, `StyleGuide.test.tsx`

The real components in `src/components/` are reused unchanged.

### Changes to existing tests

None.

## Out of scope

Generating "Uses" and "Used in", the tests for missing entries and raw values, and the agent rule (all issue 35). A page per component, restyling, fixing the listed gaps, Storybook, new dependencies.

## Open questions

None. Decided with the user: all atomic levels, one page per level, a drawer that opens and closes, and a review of the usage notes before the pull request.

## Verification

`npm run test:run`, `npm run check`, `npm run lint`, `npm run format:check`, `npm run coverage`, `npm run build`. By hand in `npm run dev`: each page, the drawer, a narrow window, the screen frames, hover and focus with mouse and Tab, and that the app itself is unchanged.

## After approval

Only: create `feature/34-style-guide-for-the-design-system` from `main`, save this plan as `docs/plans/34-style-guide-for-the-design-system.md`, commit that file only. Then stop.
