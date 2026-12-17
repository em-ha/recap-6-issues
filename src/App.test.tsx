import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { SWRConfig } from "swr";

import App from "./App";

const artPieces = [
  {
    slug: "first-piece",
    name: "First Piece",
    artist: "Ada Artist",
    imageSource: "https://example.com/first.jpg",
    year: "1565",
    genre: "Renaissance",
    colors: ["#37412E", "#8D7332"],
  },
  {
    slug: "second-piece",
    name: "Second Piece",
    artist: "Ben Brush",
    imageSource: "https://example.com/second.jpg",
    year: "1889",
    genre: "Post-Impressionism",
    colors: ["#838665", "#718F98"],
  },
  {
    slug: "third-piece",
    name: "Third Piece",
    artist: "Cleo Canvas",
    imageSource: "https://example.com/third.jpg",
    year: "1503",
    genre: "Portrait",
    colors: ["#9DA59E", "#222831"],
  },
];

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json(artPieces))
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function appAt(path: string) {
  // a new cache for each test, so no test sees the data of another one
  return (
    <SWRConfig value={{ provider: () => new Map() }}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </SWRConfig>
  );
}

function renderApp(path: string) {
  return render(appAt(path));
}

test("shows the art piece list on /art-pieces", async () => {
  renderApp("/art-pieces");

  expect(await screen.findByRole("list")).toBeInTheDocument();
});

test("lists all art pieces", async () => {
  renderApp("/art-pieces");

  expect(await screen.findAllByRole("listitem")).toHaveLength(3);
});

test("shows the image of each art piece", async () => {
  renderApp("/art-pieces");

  for (const piece of artPieces) {
    expect(
      await screen.findByRole("img", { name: piece.name })
    ).toHaveAttribute("src", piece.imageSource);
  }
});

test("shows the title of each art piece", async () => {
  renderApp("/art-pieces");

  for (const piece of artPieces) {
    expect(
      await screen.findByRole("heading", { level: 2, name: piece.name })
    ).toBeInTheDocument();
  }
});

test("shows the artist of each art piece", async () => {
  renderApp("/art-pieces");

  for (const piece of artPieces) {
    expect(await screen.findByText(piece.artist)).toBeInTheDocument();
  }
});

test("shows a loading message while fetching", () => {
  // a request that never answers
  vi.mocked(fetch).mockReturnValue(new Promise(() => {}));

  renderApp("/art-pieces");

  expect(screen.getByText("Loading art pieces…")).toBeInTheDocument();
});

test("shows an error message when the request fails", async () => {
  vi.mocked(fetch).mockResolvedValue(
    Response.json({ message: "Server error" }, { status: 500 })
  );

  renderApp("/art-pieces");

  expect(
    await screen.findByText("Could not load the art pieces.")
  ).toBeInTheDocument();
});

test("shows the spotlight on /", async () => {
  renderApp("/");

  expect(await screen.findByRole("img")).toBeInTheDocument();
});

test("spotlights the piece chosen by Math.random", async () => {
  vi.spyOn(Math, "random").mockReturnValue(0.5);

  renderApp("/");

  expect(await screen.findByRole("img")).toHaveAttribute(
    "src",
    artPieces[1].imageSource
  );
});

test("shows the image of the spotlighted piece", async () => {
  vi.spyOn(Math, "random").mockReturnValue(0.5);

  renderApp("/");

  expect(
    await screen.findByRole("img", { name: artPieces[1].name })
  ).toHaveAttribute("src", artPieces[1].imageSource);
});

test("shows the artist of the spotlighted piece", async () => {
  vi.spyOn(Math, "random").mockReturnValue(0.5);

  renderApp("/");

  expect(await screen.findByText(artPieces[1].artist)).toBeInTheDocument();
});

test("keeps the same spotlight piece when re-rendered", async () => {
  const random = vi.spyOn(Math, "random").mockReturnValue(0.5);

  const { rerender } = renderApp("/");
  await screen.findByRole("img");
  const callsAfterFirstRender = random.mock.calls.length;
  random.mockReturnValue(0.9);

  rerender(appAt("/"));

  expect(screen.getByRole("img")).toHaveAttribute(
    "src",
    artPieces[1].imageSource
  );
  expect(random.mock.calls.length).toBe(callsAfterFirstRender);
});

test("shows a loading message on / while fetching", () => {
  vi.mocked(fetch).mockReturnValue(new Promise(() => {}));

  renderApp("/");

  expect(screen.getByText("Loading art pieces…")).toBeInTheDocument();
});

test("shows an error message on / when the request fails", async () => {
  vi.mocked(fetch).mockResolvedValue(
    Response.json({ message: "Server error" }, { status: 500 })
  );

  renderApp("/");

  expect(
    await screen.findByText("Could not load the art pieces.")
  ).toBeInTheDocument();
});

test("shows the spotlight after clicking Spotlight", async () => {
  renderApp("/art-pieces");
  await screen.findByRole("list");

  await userEvent.click(screen.getByRole("link", { name: "Spotlight" }));

  expect(await screen.findByRole("img")).toBeInTheDocument();
  expect(screen.queryByRole("list")).not.toBeInTheDocument();
});

test("shows the gallery after clicking Gallery", async () => {
  renderApp("/");
  await screen.findByRole("img");

  await userEvent.click(screen.getByRole("link", { name: "Gallery" }));

  expect(await screen.findByRole("list")).toBeInTheDocument();
});

test("shows Page not found on an unknown URL", async () => {
  await act(async () => {
    renderApp("/nope");
  });

  expect(screen.getByText("Page not found")).toBeInTheDocument();
});

test.each(["/", "/art-pieces", "/nope"])(
  "shows the navigation once on %s",
  async (path) => {
    await act(async () => {
      renderApp(path);
    });

    expect(screen.getAllByRole("navigation")).toHaveLength(1);
  }
);

test("shows the header above the page content on /art-pieces", async () => {
  renderApp("/art-pieces");
  await screen.findByRole("heading", { name: "Second Piece" });

  const header = screen.getByRole("banner");

  expect(within(header).getByRole("navigation")).toBeInTheDocument();
  expect(
    header.compareDocumentPosition(screen.getByRole("main")) &
      Node.DOCUMENT_POSITION_FOLLOWING
  ).toBeTruthy();
});

test("links each art piece to its details page", async () => {
  renderApp("/art-pieces");

  for (const piece of artPieces) {
    expect(
      await screen.findByRole("link", { name: new RegExp(piece.name) })
    ).toHaveAttribute("href", `/art-pieces/${piece.slug}`);
  }
});

test("navigates to the details page after clicking an art piece", async () => {
  renderApp("/art-pieces");

  await userEvent.click(
    await screen.findByRole("link", { name: new RegExp(artPieces[0].name) })
  );

  expect(
    await screen.findByRole("heading", { level: 2, name: artPieces[0].name })
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("heading", { name: artPieces[1].name })
  ).not.toBeInTheDocument();
});

test("shows the details on /art-pieces/second-piece", async () => {
  renderApp("/art-pieces/second-piece");

  expect(
    await screen.findByRole("heading", { level: 2, name: "Second Piece" })
  ).toBeInTheDocument();
});

test("shows the gallery after clicking Back", async () => {
  renderApp("/art-pieces/first-piece");

  await userEvent.click(await screen.findByRole("link", { name: "Back" }));

  expect(
    await screen.findByRole("heading", { name: "Second Piece" })
  ).toBeInTheDocument();
});

test("shows Art piece not found for an unknown slug", async () => {
  renderApp("/art-pieces/unknown");

  expect(await screen.findByText("Art piece not found")).toBeInTheDocument();
  expect(screen.getByRole("navigation")).toBeInTheDocument();
});

test("shows a favorite button on each gallery entry", async () => {
  renderApp("/art-pieces");

  for (const piece of artPieces) {
    expect(
      await screen.findByRole("button", {
        name: `Add ${piece.name} to favorites`,
      })
    ).toBeInTheDocument();
  }
});

test("shows a favorite button on the details page", async () => {
  renderApp("/art-pieces/second-piece");

  expect(
    await screen.findByRole("button", {
      name: "Add Second Piece to favorites",
    })
  ).toBeInTheDocument();
});

test("shows a favorite button on the spotlight", async () => {
  vi.spyOn(Math, "random").mockReturnValue(0.5);

  renderApp("/");

  expect(
    await screen.findByRole("button", {
      name: `Add ${artPieces[1].name} to favorites`,
    })
  ).toBeInTheDocument();
});

test("marks a piece as favorite after clicking its button", async () => {
  renderApp("/art-pieces");

  await userEvent.click(
    await screen.findByRole("button", { name: "Add First Piece to favorites" })
  );

  expect(
    screen.getByRole("button", { name: "Remove First Piece from favorites" })
  ).toHaveAttribute("aria-pressed", "true");
});

test("removes the favorite after clicking the button again", async () => {
  renderApp("/art-pieces");

  await userEvent.click(
    await screen.findByRole("button", { name: "Add First Piece to favorites" })
  );
  await userEvent.click(
    screen.getByRole("button", { name: "Remove First Piece from favorites" })
  );

  expect(
    screen.getByRole("button", { name: "Add First Piece to favorites" })
  ).toHaveAttribute("aria-pressed", "false");
});

function bookmarkOf(button: HTMLElement) {
  return button.querySelector("svg");
}

test("fills the bookmark of a favorite piece in the gallery", async () => {
  renderApp("/art-pieces");

  const button = await screen.findByRole("button", {
    name: "Add First Piece to favorites",
  });
  expect(bookmarkOf(button)).toHaveAttribute("fill", "none");

  await userEvent.click(button);

  expect(bookmarkOf(button)).toHaveAttribute("fill", "currentColor");
});

test("fills the bookmark of a favorite piece on the details page", async () => {
  renderApp("/art-pieces/second-piece");

  const button = await screen.findByRole("button", {
    name: "Add Second Piece to favorites",
  });
  await userEvent.click(button);

  expect(bookmarkOf(button)).toHaveAttribute("fill", "currentColor");
});

test("fills the bookmark of a favorite piece on the spotlight", async () => {
  vi.spyOn(Math, "random").mockReturnValue(0.5);
  renderApp("/");

  const button = await screen.findByRole("button", {
    name: "Add Second Piece to favorites",
  });
  await userEvent.click(button);

  expect(bookmarkOf(button)).toHaveAttribute("fill", "currentColor");
});

test("only changes the clicked piece", async () => {
  renderApp("/art-pieces");

  await userEvent.click(
    await screen.findByRole("button", { name: "Add First Piece to favorites" })
  );

  const other = screen.getByRole("button", {
    name: "Add Second Piece to favorites",
  });
  expect(other).toHaveAttribute("aria-pressed", "false");
  expect(bookmarkOf(other)).toHaveAttribute("fill", "none");
});

test("clicking the favorite button does not open the details page", async () => {
  renderApp("/art-pieces");

  await userEvent.click(
    await screen.findByRole("button", { name: "Add First Piece to favorites" })
  );

  expect(screen.getByRole("list")).toBeInTheDocument();
  expect(screen.queryByRole("article")).not.toBeInTheDocument();
  expect(screen.queryByRole("link", { name: "Back" })).not.toBeInTheDocument();
});

test("keeps the favorite when navigating between pages", async () => {
  renderApp("/art-pieces");

  await userEvent.click(
    await screen.findByRole("button", { name: "Add First Piece to favorites" })
  );
  await userEvent.click(
    screen.getByRole("link", { name: new RegExp(artPieces[0].name) })
  );

  expect(
    await screen.findByRole("button", {
      name: "Remove First Piece from favorites",
    })
  ).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("article")).toBeInTheDocument();
});

async function markFavorite(name: string) {
  await userEvent.click(
    await screen.findByRole("button", { name: `Add ${name} to favorites` })
  );
}

async function openFavorites() {
  await userEvent.click(screen.getByRole("link", { name: "Favorites" }));
}

test("shows the favorites page after clicking Favorites", async () => {
  renderApp("/art-pieces");
  await markFavorite("First Piece");

  await openFavorites();

  expect(screen.getByRole("link", { name: "Favorites" })).toHaveAttribute(
    "aria-current",
    "page"
  );
  expect(
    screen.queryByRole("heading", { name: "Second Piece" })
  ).not.toBeInTheDocument();
  expect(screen.queryByText("Page not found")).not.toBeInTheDocument();
  expect(screen.getByRole("list")).toBeInTheDocument();
});

test("lists only the favorite pieces on /favorites", async () => {
  renderApp("/art-pieces");
  await markFavorite("First Piece");
  await markFavorite("Third Piece");

  await openFavorites();

  expect(screen.getAllByRole("listitem")).toHaveLength(2);
  expect(
    screen.getByRole("heading", { name: "First Piece" })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Third Piece" })
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("heading", { name: "Second Piece" })
  ).not.toBeInTheDocument();
});

test("shows image, title and artist of a favorite", async () => {
  renderApp("/art-pieces");
  await markFavorite("First Piece");

  await openFavorites();

  expect(screen.getAllByRole("listitem")).toHaveLength(1);
  expect(screen.getByRole("img", { name: "First Piece" })).toHaveAttribute(
    "src",
    artPieces[0].imageSource
  );
  expect(
    screen.getByRole("heading", { level: 2, name: "First Piece" })
  ).toBeInTheDocument();
  expect(screen.getByText("Ada Artist")).toBeInTheDocument();
});

test("shows an active favorite button on each favorite", async () => {
  renderApp("/art-pieces");
  await markFavorite("First Piece");
  await markFavorite("Third Piece");

  await openFavorites();

  const buttons = screen.getAllByRole("button");
  expect(buttons).toHaveLength(2);
  for (const button of buttons) {
    expect(button).toHaveAttribute("aria-pressed", "true");
  }
});

test("removes a piece from the favorites page after clicking its button", async () => {
  renderApp("/art-pieces");
  await markFavorite("First Piece");
  await markFavorite("Third Piece");
  await openFavorites();

  await userEvent.click(
    screen.getByRole("button", { name: "Remove First Piece from favorites" })
  );

  expect(screen.getAllByRole("listitem")).toHaveLength(1);
  expect(
    screen.queryByRole("heading", { name: "First Piece" })
  ).not.toBeInTheDocument();
});

test("shows No favorites yet when nothing is marked", async () => {
  renderApp("/favorites");

  expect(await screen.findByText("No favorites yet")).toBeInTheDocument();
  expect(screen.queryByRole("list")).not.toBeInTheDocument();
});

test("shows No favorites yet after removing the last favorite", async () => {
  renderApp("/art-pieces");
  await markFavorite("First Piece");
  await openFavorites();

  await userEvent.click(
    screen.getByRole("button", { name: "Remove First Piece from favorites" })
  );

  expect(screen.getByText("No favorites yet")).toBeInTheDocument();
});

test("goes back to the favorites page after clicking Back", async () => {
  renderApp("/art-pieces");
  await markFavorite("First Piece");
  await openFavorites();
  await userEvent.click(screen.getByRole("link", { name: /First Piece/ }));

  await userEvent.click(screen.getByRole("link", { name: "Back" }));

  expect(screen.getAllByRole("listitem")).toHaveLength(1);
});

test("shows a loading message on /favorites while fetching", () => {
  vi.mocked(fetch).mockReturnValue(new Promise(() => {}));

  renderApp("/favorites");

  expect(screen.getByText("Loading art pieces…")).toBeInTheDocument();
  // an unloaded list must not look like an empty one
  expect(screen.queryByText("No favorites yet")).not.toBeInTheDocument();
});

test("shows an error message on /favorites when the request fails", async () => {
  vi.mocked(fetch).mockResolvedValue(
    Response.json({ message: "Server error" }, { status: 500 })
  );

  renderApp("/favorites");

  expect(
    await screen.findByText("Could not load the art pieces.")
  ).toBeInTheDocument();
  // a failed request must not look like an empty list
  expect(screen.queryByText("No favorites yet")).not.toBeInTheDocument();
});

test("shows a Comments section on the details page", async () => {
  renderApp("/art-pieces/first-piece");

  expect(
    await screen.findByRole("region", { name: "Comments" })
  ).toBeInTheDocument();
});

test("shows the comment form on the details page", async () => {
  renderApp("/art-pieces/first-piece");

  expect(
    await screen.findByRole("textbox", { name: "Comment" })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Add comment" })
  ).toBeInTheDocument();
});

async function addComment(text: string) {
  await userEvent.type(
    await screen.findByRole("textbox", { name: "Comment" }),
    text
  );
  await userEvent.click(screen.getByRole("button", { name: "Add comment" }));
}

function commentSection() {
  return within(screen.getByRole("region", { name: "Comments" }));
}

test("adds a submitted comment to the list", async () => {
  renderApp("/art-pieces/first-piece");

  await addComment("Great light");

  expect(commentSection().getByRole("listitem")).toHaveTextContent(
    "Great light"
  );
  expect(screen.queryByText("No comments yet")).not.toBeInTheDocument();
});

test("lists the newest comment first", async () => {
  renderApp("/art-pieces/first-piece");

  await addComment("First thought");
  await addComment("Second thought");

  const items = commentSection().getAllByRole("listitem");
  expect(items[0]).toHaveTextContent("Second thought");
  expect(items[1]).toHaveTextContent("First thought");
});

test("adds the comment only to that art piece", async () => {
  renderApp("/art-pieces/first-piece");
  await addComment("Great light");

  await userEvent.click(screen.getByRole("link", { name: "Gallery" }));
  await userEvent.click(screen.getByRole("link", { name: /Second Piece/ }));

  expect(screen.getByText("No comments yet")).toBeInTheDocument();
  expect(screen.queryByText("Great light")).not.toBeInTheDocument();
});

test("keeps the comments when a piece is marked as favorite", async () => {
  renderApp("/art-pieces/first-piece");
  await addComment("Great light");

  await markFavorite("First Piece");

  expect(commentSection().getByRole("listitem")).toHaveTextContent(
    "Great light"
  );
  expect(
    screen.getByRole("button", { name: "Remove First Piece from favorites" })
  ).toHaveAttribute("aria-pressed", "true");
});

test("shows the color palette of the art piece on the details page", async () => {
  renderApp("/art-pieces/second-piece");

  const palette = await screen.findByRole("region", { name: "Color palette" });
  const items = within(palette).getAllByRole("listitem");

  expect(items).toHaveLength(2);
  expect(items[0]).toHaveAccessibleName("#838665");
  expect(items[1]).toHaveAccessibleName("#718F98");
});

test("styles the loading, error, empty and not found messages", async () => {
  vi.mocked(fetch).mockReturnValue(new Promise(() => {}));
  const loading = renderApp("/art-pieces");
  expect(screen.getByText("Loading art pieces…")).toHaveClass("message");
  loading.unmount();

  vi.mocked(fetch).mockResolvedValue(
    Response.json({ message: "Server error" }, { status: 500 })
  );
  const failed = renderApp("/art-pieces");
  expect(await screen.findByText("Could not load the art pieces.")).toHaveClass(
    "message"
  );
  failed.unmount();

  vi.mocked(fetch).mockImplementation(async () => Response.json(artPieces));
  const empty = renderApp("/favorites");
  expect(await screen.findByText("No favorites yet")).toHaveClass("message");
  empty.unmount();

  const unknownPiece = renderApp("/art-pieces/nope");
  expect(await screen.findByText("Art piece not found")).toHaveClass("message");
  unknownPiece.unmount();

  await act(async () => {
    renderApp("/nope");
  });
  expect(screen.getByText("Page not found")).toHaveClass("message");
});
