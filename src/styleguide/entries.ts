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
    note: "Cropped to fill in lists, shown whole on the details page. The image's alt text is the artwork's name.",
  },
  swatch: {
    name: "Color swatch",
    note: "Shows one color of an artwork. Always give it a text label, because color alone says nothing to some people.",
  },
  formControls: {
    name: "Input and button",
    note: "The input is filled, with a pale edge and rounded corners. The button is an amber pill, faded when disabled. Disable it while there is nothing to send.",
  },
  textAndLink: {
    name: "Headings, text and link",
    note: "Text is serif and headings keep the browser's sizes. Links use the text color and turn amber on hover.",
  },
  preview: {
    name: "Art piece preview",
    component: "ArtPiecePreview",
    note: "One artwork in a list. Image and title open the details page.",
  },
  commentForm: {
    name: "Comment form",
    component: "CommentForm",
    note: "Adds a short, single-line comment to one artwork.",
  },
  palette: {
    name: "Color palette",
    component: "ColorPalette",
    note: "Summarises the colors of an artwork.",
  },
  comment: {
    name: "Single comment",
    note: "The text first, then the date in a quieter style. It is markup inside Comments, not its own component.",
  },
  grid: {
    name: "Art pieces grid",
    component: "ArtPieces",
    note: "Columns are added as the screen gets wider.",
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
