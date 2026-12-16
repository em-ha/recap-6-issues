# Plan: issue 35, Keep the Style Guide Up to Date

## Context

The style guide from issue 34 has hand-written "Uses" and "Used in" text in `src/styleguide/entries.ts`, so it falls behind when the code changes. Nothing notices a new component without an entry, or a raw value typed into `src/styles.css`.

## Goal

As a product designer I want the style guide to follow changes in the code, so that I can trust it without updating it by hand.

## Acceptance criteria and tests

In this order. All test files are new, in `src/styleguide/`.

1. **"Uses" on each component entry lists the components and tokens found in the code and stylesheet.**
   - `usage.test.ts`: `lists the components, library elements and tokens a component uses` (small made-up sources and CSS)
   - `entries.test.tsx`: `shows the generated uses on each component entry`
2. **"Used in" lists the components that import it.**
   - `usage.test.ts`: `lists the files that import a component`
   - `entries.test.tsx`: `shows the generated used in on each component entry`
3. **A test fails, naming the component, when a component in `src/components` has no entry.**
   - `entries.test.tsx`: `every component has a style guide entry`. It renders the Atoms, Molecules and Organisms pages and compares the entries shown with the files found by `import.meta.glob`, so an entry that is on no page also counts as missing. Fails with the list of names.
4. **A test fails, naming the value, when the stylesheet has a raw colour, spacing, font or radius value outside the token definitions.**
   - `rawValues.test.ts`: `reports raw colour, spacing, font and radius values` (made-up CSS)
   - `rawValues.test.ts`: `allows tokens, component sizes and border widths` (made-up CSS)
   - `rawValues.test.ts`: `the stylesheet has no raw values outside the token definitions`. Passes at once because `styles.css` is already clean. Check once by adding a raw value by hand, seeing it named, and removing it.
5. **`CLAUDE.md` tells agents to update the entry and its states when they add or change a component, and to ask before adding a token.**
   - No test: it is an instruction. Verify by reading the diff.

## How the lists are generated

- A new pure module, `usage.ts`, reads source text. `generated.ts` feeds it `src/components/*.tsx` (without tests) and `App.tsx` through `import.meta.glob` with `?raw`, and `styles.css` as `Tokens.tsx` already does.
- **Uses:** imported components (by entry name), then `Link`/`NavLink` as "link" and `lucide-react` imports as for example "heart icon", then tokens. The first two keep the existing test `shows what each component uses…` passing unchanged.
- **Tokens:** from CSS rules whose selector starts with one of the component's class names (`.art-piece img`), or with an element it renders (`nav a`, needed for Navigation, which has no class).
- **Used in:** components that import it, plus "App". Without App, four entries would be empty. The style guide's own imports do not count. An empty list shows "None".

## Files

- `src/styleguide/usage.ts` (new): reads imports, class names, elements and tokens.
- `src/styleguide/generated.ts` (new): the lists for the real files.
- `src/styleguide/rawValues.ts` (new): finds raw values outside `:root`, using a short list of allowed keywords per property.
- `src/styleguide/entries.ts`: component entries get a `component` file name; all `uses` and `usedIn` text is removed.
- `src/styleguide/Item.tsx`: shows the generated lists, only for component entries.
- `src/styleguide/usage.test.ts`, `entries.test.tsx`, `rawValues.test.ts` (new): the tests above.
- `CLAUDE.md`: the rule, under Conventions.

### Changes to existing tests

None.

## Decisions

- The five markup-only entries (Artwork image, Color swatch, Input and button, Headings/text/link, Single comment) lose "Uses" and "Used in" and keep their notes (your choice).
- Allowed outside `:root`: component sizes, border and outline widths, `outline-offset`, `0`, `auto`, `none`, `inherit`, `transparent`, `currentColor`.
- "The stylesheet" is `src/styles.css`. `styleguide.css` is not checked.

## Out of scope

New tokens, restyling, changes to components, `App.tsx` or `styles.css`, generated usage notes or states, the Gaps list, new dependencies.

Limitation: only fixed `className="…"` text and default imports are read, which covers all current components. A class name built in code would not be matched.

## Open questions

None.

## Verification

`npm run test:run`, `npm run check`, `npm run lint`, `npm run format:check`, `npm run coverage`, `npm run build`. By hand in `npm run dev`: read the lists on the Atoms, Molecules and Organisms pages.

## After approval

Only: create `feature/35-keep-the-style-guide-up-to-date` from `main`, save this plan as `docs/plans/35-keep-the-style-guide-up-to-date.md`, commit that file only. Then stop.
