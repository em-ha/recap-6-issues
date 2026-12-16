export type Entry = {
  name: string;
  uses: string;
  usedIn: string;
  // a first draft: rewrite with your own design judgement
  note: string;
};

export const entries = {
  favoriteButton: {
    name: "Favorite button",
    uses: "--color-white, --color-grey-dark, --color-favorite, --color-focus, --radius-round, --space-2, heart icon",
    usedIn: "Art piece preview, spotlight, art piece details",
    note: "Marks one artwork as a favorite. It sits on the top right of the artwork, so it needs a positioned parent.",
  },
  artworkImage: {
    name: "Artwork image",
    uses: "--radius-card (preview only)",
    usedIn: "Art piece preview, spotlight, art piece details",
    note: "Cropped to fill in lists, shown whole on the details page. The image's alt text is the artwork's name.",
  },
  swatch: {
    name: "Color swatch",
    uses: "--radius-round, --color-line-strong",
    usedIn: "Color palette",
    note: "Shows one color of an artwork. Always give it a text label, because color alone says nothing to some people.",
  },
  formControls: {
    name: "Input and button",
    uses: "No tokens: browser defaults",
    usedIn: "Comment form",
    note: "Disable the button while there is nothing to send.",
  },
  textAndLink: {
    name: "Headings, text and link",
    uses: "--font-body, --line-height, --color-ink",
    usedIn: "All screens",
    note: "Headings and links keep the browser's sizes and colors.",
  },
  preview: {
    name: "Art piece preview",
    uses: "Artwork image, favorite button, link, --space-1",
    usedIn: "Art pieces grid",
    note: "One artwork in a list. Image and title open the details page.",
  },
  commentForm: {
    name: "Comment form",
    uses: "Input, button, --space-2",
    usedIn: "Art piece details",
    note: "Adds a short, single-line comment to one artwork.",
  },
  palette: {
    name: "Color palette",
    uses: "Color swatch, --space-2",
    usedIn: "Art piece details",
    note: "Summarises the colors of an artwork.",
  },
  comment: {
    name: "Single comment",
    uses: "--color-grey-mid, --color-line, --font-size-small, --space-2",
    usedIn: "Comments",
    note: "The text first, then the date in a quieter style. It is markup inside Comments, not its own component.",
  },
  grid: {
    name: "Art pieces grid",
    uses: "Art piece preview, --space-6",
    usedIn: "Gallery, favorites",
    note: "Columns are added as the screen gets wider.",
  },
  comments: {
    name: "Comments",
    uses: "Single comment",
    usedIn: "Art piece details",
    note: "Newest first. Says so when there are none yet.",
  },
  spotlight: {
    name: "Spotlight",
    uses: "Artwork image, favorite button",
    usedIn: "Spotlight page",
    note: "Shows one random artwork.",
  },
  navigation: {
    name: "Navigation",
    uses: "--color-ink, --color-grey-light, --color-white, --space-4, --space-6",
    usedIn: "All screens",
    note: "Fixed to the bottom. The current page is white and underlined. See it on the Templates and pages screens.",
  },
  details: {
    name: "Art piece details",
    uses: "Artwork image, favorite button, color palette, comments, comment form, link",
    usedIn: "Details page",
    note: "Everything about one artwork. See it on the Templates and pages screens.",
  },
} satisfies Record<string, Entry>;
