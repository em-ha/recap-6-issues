import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { SWRConfig } from "swr";

import App from "./App";

const artPieces = [
  {
    slug: "first-piece",
    name: "First Piece",
    artist: "Ada Artist",
    imageSource: "https://example.com/first.jpg",
  },
  {
    slug: "second-piece",
    name: "Second Piece",
    artist: "Ben Brush",
    imageSource: "https://example.com/second.jpg",
  },
  {
    slug: "third-piece",
    name: "Third Piece",
    artist: "Cleo Canvas",
    imageSource: "https://example.com/third.jpg",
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
});

function renderApp(path: string) {
  // a new cache for each test, so no test sees the data of another one
  render(
    <SWRConfig value={{ provider: () => new Map() }}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </SWRConfig>
  );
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
