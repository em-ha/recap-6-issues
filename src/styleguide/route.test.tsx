import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { SWRConfig } from "swr";

import App from "../App";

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

function appAt(path: string) {
  render(
    <SWRConfig value={{ provider: () => new Map() }}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </SWRConfig>
  );
}

test("opens the style guide on the tokens page", async () => {
  appAt("/styleguide");

  expect(
    await screen.findByRole("heading", { level: 2, name: "Tokens" })
  ).toBeVisible();
});

test("hides the app title and navigation in the style guide", async () => {
  appAt("/styleguide");
  await screen.findByRole("heading", { level: 2, name: "Tokens" });

  expect(
    screen.queryByRole("heading", { level: 1, name: "Art Gallery" })
  ).not.toBeInTheDocument();
  expect(
    screen.queryByRole("link", { name: "Spotlight" })
  ).not.toBeInTheDocument();
});
