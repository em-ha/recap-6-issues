# Design spec: Louvre-led redesign, Ambient theme

Design reference: `design-explorations/wireframes.html`, direction A with "Gelasio + Franklin", "Ambient" and "Amber". The wireframe is a sketch: this spec says what to build. Its switcher, other directions, other fonts and other themes are not part of the design.

## Intent

A hub for great artists, visited from all over the world. Visitors should feel privileged, as if admiring greatness. The inspiration is the Louvre, with some of MoMA's discipline. The paintings supply the colour; the interface stays quiet. One dark theme.

The screens, addresses, content and behaviour stay as they are today, except where this spec says otherwise.

## Tokens

Name new tokens by their job.

| Job                              | Value                                        |
| -------------------------------- | -------------------------------------------- |
| Background                       | `#0e0e11`                                    |
| Text                             | `#f5f3ef`                                    |
| Muted text                       | `#e4e1db`                                    |
| Highlight (amber)                | `#ff9f2e`                                    |
| Text on the highlight            | `#111111`                                    |
| Divider, input fill, swatch edge | white at 14%                                 |
| Input edge                       | white at 45%                                 |
| Header glass                     | background at 85%, blur 18px, saturation 1.4 |
| Painting glow                    | 30% opacity, blur 60px                       |
| Painting shadow                  | `0 30px 70px -20px` black at 80%             |
| Serif                            | Gelasio 400, regular and italic              |
| Sans                             | Libre Franklin 400 and 500                   |

**Fonts:** download both from fonts.google.com and copy the files into the project, with their licence texts. No font package, and no requests to Google from the site.

**Type:** body 16px, line height 1.5, serif. The sans is for navigation, artist names, section headings, labels, dates, the input and buttons.

| Text                      | Style                                                                          |
| ------------------------- | ------------------------------------------------------------------------------ |
| Masthead                  | serif, uppercase, 26 to 40px by screen width, spacing 0.3em; 18px when compact |
| Navigation                | sans, 13px, uppercase, spacing 0.12em                                          |
| Artist name               | sans, 13px, uppercase, spacing 0.18em, muted                                   |
| Painting title in a list  | serif italic, 24px                                                             |
| Painting title on details | serif italic, 28 to 44px by screen width                                       |
| Year and genre            | serif italic, muted                                                            |
| Section heading           | sans, 13px, uppercase, spacing 0.18em                                          |
| Date of a comment         | sans, 12px, muted                                                              |

**Radii:** 12px for inputs, fully round for buttons, the bookmark and swatches.

## Components

**Painting** (lists, Spotlight, details)

- Never cropped. Its own proportions, with the shadow and no frame or outline.
- Behind it, a soft glow blending the artwork's first two colours.
- Bookmark button in its top right corner.
- In lists, it lifts 6px on hover (0.4s).

**Bookmark button** (replaces the heart)

- 36px circle, 12px from the top and right.
- Not saved: white outlined bookmark on black at 55%, white edge at 40%.
- Saved: filled bookmark in dark `#111111` on an amber circle.
- Same accessible names and pressed state as today's button.

**Navigation**

- Muted links. The current one is in the text colour with a 2px amber underline.
- On a details page, "Gallery" is current, as today.

**Back link**

- "← Back", sans 13px, muted, no border, at least 40px high. The arrow is not read out.
- At the top left of the screen, under the header. Underlined and in the text colour on hover and focus.
- Still a link, going where it goes today.

**Painting title** in a list: a link as today. Amber on hover.

**Comment form**

- Label "Comment" above the input. Input filled, with its edge and 12px radius.
- "Add comment": amber pill, dark uppercase text. Disabled: 35% opacity.

**Comments:** newest first, separated by dividers, date under the text. "No comments yet" when empty.

**Colour palette:** circles of 36px with a thin edge, centred, under the heading "Color palette".

**Focus:** every link, button and input gets a 2px amber outline, 3px away.

**Messages** (loading, could not load, no favorites, art piece not found, page not found): the current wording as simple centred text.

## Layout

"Phone" means 700px wide or less. Everything is centred unless said otherwise.

**Header (all screens).** The navigation moves from the bottom of the screen to the top, under the "Art Gallery" masthead. It stays on screen.

- At the top of the page: large, masthead centred above the navigation, on phone and desktop.
- Scrolled, desktop: one row, masthead left, navigation right.
- Scrolled, phone: stays centred, smaller and tighter.

**Page:** content up to 1100px wide. Top padding 80px on desktop, 32px on phone. Sides 24px and 16px.

| Screen                | Desktop                                                                                                                                                                                             | Phone              |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| Spotlight             | One painting, up to 760px wide and 70% of the screen height; artist below. No title                                                                                                                 | The same, narrower |
| Gallery and Favorites | Columns at least 280px wide, gaps 96px down and 64px across, rows aligned at the bottom, paintings up to 360px high; title then artist below                                                        | One column         |
| Details               | One column up to 860px: painting (up to 70% of the screen height), title, artist, year and genre on one line, colour palette, comments. Comments and palette up to 460px wide, each after a divider | The same, narrower |

## Behaviour

- The header becomes compact after scrolling down 100px and large again within 10px of the top. The two points stop it flickering. It changes over 0.25s.
- With "reduce motion" switched on, the header changes at once and paintings do not move.
- Favouriting, commenting, navigation and the random Spotlight work as today.

## Accessibility

Calculated, worst case where something pale is behind:

| Pair                                                      | Ratio         | Needed |
| --------------------------------------------------------- | ------------- | ------ |
| Text and muted text on the background                     | 17.4 and 14.8 | 4.5    |
| Text and muted text over the strongest glow               | 6.6 and 5.6   | 4.5    |
| Navigation over a white painting behind the header        | 9.8           | 4.5    |
| Dark text on amber                                        | 9.2           | 4.5    |
| Amber focus outline and large hovered title over the glow | 3.6           | 3      |
| Input edge                                                | 4.5           | 3      |
| Bookmark icon on a white painting                         | 4.7           | 3      |

Not checked: keyboard order, a focused item hidden behind the sticky header, zoom to 200% and 400%, screen readers. The design has not been reviewed in a real build, so this is not a claim of AA compliance.

## Placeholder, not deliberate

The wireframe's buttons used as links, its "Favorite …" button names, its date format and the way it draws the bookmark icon.

## Open questions

None.
