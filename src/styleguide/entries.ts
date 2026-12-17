export type Entry = {
  name: string;
  // file name in src/components, left out for plain markup
  component?: string;
  // a first draft: rewrite with your own design judgement
  note: string;
};

export const entries = {
  favoriteButton: {
    name: "Favorite button",
    component: "FavoriteButton",
    note: "Marks one artwork as a favorite. A quiet bookmark: outlined on a dark circle when not saved, filled and dark on an amber circle when saved. 36px, 12px from the top right of the artwork, so it needs a positioned parent.",
  },
  artworkImage: {
    name: "Artwork image",
    note: "Shown whole on the details page, and whole in lists too: its own proportions, up to 360px high, with a soft shadow and no frame. The image's alt text is the artwork's name.",
  },
  swatch: {
    name: "Color swatch",
    note: "Shows one color of an artwork. Always give it a text label, because color alone says nothing to some people.",
  },
  formControls: {
    name: "Input and button",
    note: "The input is filled, with a pale edge and 12px corners, and its label sits above it. The button is an amber pill with dark uppercase text, faded to 35% when disabled. Disable it while there is nothing to send. Every input and button shows the amber focus outline.",
  },
  textAndLink: {
    name: "Headings, text and link",
    note: "Text is serif and headings keep the browser's sizes. Links use the text color and turn amber on hover. Every link, button and input gets a 2px amber outline, 3px away, when reached with the keyboard.",
  },
  backLink: {
    name: "Back link",
    note: '"← Back", a quiet link at the top left of the details page, at least 40px high. The arrow is hidden from screen readers, so they hear "Back". Underlined and in the text color on hover and focus. It returns to the list the visitor came from. It is markup inside Art piece details, not its own component.',
  },
  message: {
    name: "Message",
    note: "Loading, could not load, no favorites, art piece not found and page not found: the wording stays as it is, as simple centred text. It is markup in App and Art piece details, not its own component.",
  },
  preview: {
    name: "Art piece preview",
    component: "ArtPiecePreview",
    note: "One artwork in a list. The painting is shown whole inside a frame that hugs it, with a soft shadow and a glow in the artwork's first two colors behind it. The bookmark sits on the painting's top right corner, whatever its shape. The title, in italic, and the artist are centred below. The title opens the details page, and so does a click on the painting. The card lifts 6px on hover and the title turns amber, but nothing moves when reduce motion is on.",
  },
  commentForm: {
    name: "Comment form",
    component: "CommentForm",
    note: "Adds a short, single-line comment to one artwork.",
  },
  palette: {
    name: "Color palette",
    component: "ColorPalette",
    note: "Summarises the colors of an artwork: 36px circles with a thin edge, centred under the heading.",
  },
  comment: {
    name: "Single comment",
    note: "The text first, then the date under it in a quieter style, with a divider between comments. It is markup inside Comments, not its own component.",
  },
  grid: {
    name: "Art pieces grid",
    component: "ArtPieces",
    note: "Columns are added as the screen gets wider: at least 280px each, 64px apart, with 96px between rows. Paintings in a row line up at the bottom. One column on screens up to 700px wide. Used on Gallery and Favorites.",
  },
  comments: {
    name: "Comments",
    component: "Comments",
    note: "Newest first. Says so when there are none yet.",
  },
  spotlight: {
    name: "Spotlight",
    component: "Spotlight",
    note: "Shows one random artwork.",
  },
  header: {
    name: "Header",
    component: "Header",
    note: "The masthead and the navigation, at the top of every screen. Stays on screen while scrolling: large and centred at the top, compact after 100px (masthead left and navigation right on screens wider than 700px, both centred on phones), large again within 10px of the top. Changes without animation when reduce motion is on.",
  },
  navigation: {
    name: "Navigation",
    component: "Navigation",
    note: "Sits in the header at the top, under the masthead, and is compact once the page is scrolled. Links are in the muted text color; the current page is in the text color with an amber underline, and Gallery stays current on a details page. See it on the Templates and pages screens.",
  },
  details: {
    name: "Art piece details",
    component: "ArtPieceDetails",
    note: "Everything about one artwork. See it on the Templates and pages screens.",
  },
} satisfies Record<string, Entry>;
