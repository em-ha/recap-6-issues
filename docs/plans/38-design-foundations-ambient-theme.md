# Plan: issue 38, Design Foundations for the Ambient Theme

## Context

The redesign (spec: `docs/design/louvre-ambient.md`) is released together through the `redesign` branch. Issue 38 is its first slice: new colour and font tokens, applied to the existing rules. Layouts and components stay as they are. This branch starts from `redesign` (at the time of planning the same commit as `main`, 933f651), and its pull request targets `redesign`.

## Goal

As an art enthusiast I want to see the gallery in a calm, dark setting with refined type, so that the paintings stand out and I feel I am admiring great work.

## Acceptance criteria and tests

In this order.

1. **Colours match the spec** (background, text, muted text, highlight, divider). New `src/styles.test.ts`: `defines the colour tokens of the spec` (reads `styles.css?raw`, checks `#0e0e11`, `#f5f3ef`, `#e4e1db`, `#ff9f2e`, `#111111`, white at 14% and 45%). Applied to rules: by hand in `npm run dev`.
2. **Fonts: Gelasio for headings and body, Libre Franklin for navigation, labels and buttons.** `styles.test.ts`: `uses the serif for the body and the sans for navigation, labels and buttons` (checks the rules for `body`, `nav`, `label`, `button`, `input`). Looks: by hand.
3. **Font files and licences in the project, no requests to Google.** `src/fonts.test.ts`: `has a font file and a licence text for each family` (uses `import.meta.glob` on `src/fonts/*`), and `loads the fonts from the project, not from Google` (no `googleapis` or `gstatic` in `index.html`, `src/**/*.css`; every `@font-face` `url()` is relative). Network: by hand, in the browser's network tab, no request leaves for another host.
4. **Contrast of at least 4.5:1 for text and links.** `src/contrast.test.ts`: `text, muted text and links on the background`, `dark text on the highlight`, `text on the input fill` (contrast computed from the token values, with the alpha colours blended on the background). The spec's "over a glow" and "over a painting" cases need the later components and are not tested here: by hand, with the spec's table.
5. **Token names describe their job; no raw values outside tokens.** The existing test `rawValues.test.ts`: `the stylesheet has no raw values outside the token definitions` covers raw colour, spacing, font and radius values. New `styles.test.ts`: `names colour tokens by their job` (no name has a colour word such as `grey`, `white`, `blue`; no name is the value, such as `--color-0e0e11`).
6. **Style guide lists the new tokens and stays readable.** `styleguide/StyleGuide.test.tsx`: `lists the new tokens` (a row for each name) and `shows a sample for every token` (no token falls back to the line-height sample). Existing tests that name old tokens are updated, see below. Readable on dark: by hand on `/styleguide`.
7. **Design file and spec in the repository.** Commit `design-explorations/wireframes.html` and `docs/design/louvre-ambient.md` (untracked at the time of planning). Not testable: verify with `git ls-files`.

## Tokens (approval of this plan is the approval to add them)

Replaces `--color-ink`, `-paper`, `-white`, `-grey-light`, `-grey-dark`, `-grey-mid`, `-focus`, `-favorite`, `-line-strong`.

| Token                  | Value                                     | Job                                                        |
| ---------------------- | ----------------------------------------- | ---------------------------------------------------------- |
| `--color-background`   | `#0e0e11`                                 | page background                                            |
| `--color-text`         | `#f5f3ef`                                 | text                                                       |
| `--color-text-muted`   | `#e4e1db`                                 | muted text                                                 |
| `--color-highlight`    | `#ff9f2e`                                 | amber: current link, hover, focus, buttons, saved bookmark |
| `--color-on-highlight` | `#111111`                                 | text on the highlight                                      |
| `--color-line`         | `rgb(255 255 255 / 14%)`                  | divider, input fill, swatch edge                           |
| `--color-input-edge`   | `rgb(255 255 255 / 45%)`                  | edge of inputs                                             |
| `--font-serif`         | `"Gelasio", Georgia, serif`               | body, headings, titles                                     |
| `--font-sans`          | `"Libre Franklin", Helvetica, sans-serif` | navigation, labels, buttons, input                         |
| `--radius-input`       | `12px`                                    | inputs                                                     |
| `--radius-round`       | `9999px` (replaces `50%`)                 | buttons, swatches, bookmark                                |

Kept: the `--space-*` tokens, `--font-size-small`, `--line-height` (1.5), `--radius-card` if still used.

## Files

- `src/fonts/`: added by the user, not by me. Gelasio (regular, italic) and Libre Franklin (400, 500) font files, plus the licence text of each family.
- `src/fonts.css`: new. The `@font-face` rules with `font-display: swap`. It is a separate file because `rawValues.test.ts` rejects the raw `font-family` and `font-weight` values an `@font-face` needs, and I do not change that test.
- `src/index.tsx`: import `./fonts.css`.
- `src/styles.css`: replace the tokens above; apply them to the existing rules: `body` (background, text, serif), `nav` (background, muted links, current link in text colour with amber underline, sans), `a` (text colour, amber on hover), a 2px amber outline 3px away on every link, button and input (replaces the favorite button's blue one), `.favorite-button` (dark circle; amber with dark icon when pressed), `.comments`/`.palette` edges, `.comments time` (sans, muted), `label`, `input` (fill, edge, 12px radius, sans), `button` (amber pill, dark text, sans; disabled at 35% opacity), `.art-piece p` (artist: sans, muted). No layout changes.
- `src/styleguide/styleguide.css`: swap the old tokens for the new ones so the style guide is readable on dark (drawer, labels, swatch, edges).
- `src/styleguide/Tokens.tsx`: give the new token kinds (`--font-serif`, `--font-sans`, `--radius-*`) the right sample, so none falls back to the line-height sample.
- `src/styleguide/entries.ts`: update the notes that are now wrong: "Navigation" (colours; still fixed at the bottom), "Headings, text and link" (no longer the browser's sizes and colours), "Favorite button" and "Input and button" (new look).
- `src/styleguide/levels/Gaps.tsx`: remove the gaps this closes (no styles on input, button and Back link; only the favorite button has a focus style; undefined greys; messages without styles stay).
- `src/styleguide/levels/Atoms.tsx`: only if a state is needed for the new look (for example a focused input); otherwise unchanged.
- `src/styles.test.ts`, `src/fonts.test.ts`, `src/contrast.test.ts`: new tests (above).
- `design-explorations/wireframes.html`, `docs/design/louvre-ambient.md`: added as they are.

Changes to existing tests, with the reason:

- `src/styleguide/StyleGuide.test.tsx:34`: looks for the row `--color-favorite`, which no longer exists; it will look for the row `--color-highlight`. The behaviour it tests (a token row exists) is the same.
- `src/styleguide/entries.test.tsx:72`: expects `generatedUses("Navigation")` to contain `--color-ink`; it will expect `--color-background`. Same behaviour, the old token is gone.
- `src/styleguide/usage.test.ts`: uses `--color-ink` only in its own sample CSS string, so it needs no change.

## Out of scope

Layout, the bookmark icon, the header and its scroll behaviour, glass, glow, shadow and type-size tokens (nothing uses them yet; they come with the issues that do), type styles by element beyond fonts and colours (sizes, uppercase, letter-spacing), the rewrite of messages, the back link and the colour palette layout, other pages' structure, a font package, and breakpoints.

## Open questions

None. Decided with the user:

- The user adds the font files and licence texts to `src/fonts/` themselves. I write the CSS and the tests, and the font tests pass once the files are there.
- Only tokens that existing rules use are added now. The glass, glow, shadow and type-size tokens come with the issues that use them.

## Verification

`npm run check`, `npm run lint`, `npm run format:check` (it already fails on `.claude/skills/plan-feature/SKILL.md`), `npm run test:run`, `npm run coverage`, `npm run build`. By hand in `npm run dev`: every page on the dark background, the fonts, the amber focus ring with the keyboard, a disabled "Add comment", `/styleguide` readable, and the network tab shows no request to Google.

## After approval

Only: create `feature/38-design-foundations-ambient-theme` from `redesign`, save this plan as `docs/plans/38-design-foundations-ambient-theme.md`, commit that file only. Then stop.
