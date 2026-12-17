import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";

import type { ArtPiece } from "../types";
import ArtPiecePreview from "./ArtPiecePreview";

const piece: ArtPiece = {
  slug: "first-piece",
  name: "First Piece",
  artist: "Ada Artist",
  imageSource: "https://example.com/first.jpg",
  year: "1565",
  genre: "Renaissance",
  colors: ["#37412E", "#8D7332", "#9DA59E"],
};

function renderPreview(overrides: Partial<ArtPiece> = {}) {
  render(
    <MemoryRouter>
      <ArtPiecePreview
        piece={{ ...piece, ...overrides }}
        isFavorite={false}
        onToggleFavorite={vi.fn()}
      />
    </MemoryRouter>
  );

  return screen.getByRole("img").parentElement as HTMLElement;
}

test("passes the first two colours of the artwork to the glow", () => {
  const frame = renderPreview();

  expect(frame.style.getPropertyValue("--glow-start")).toBe("#37412E");
  expect(frame.style.getPropertyValue("--glow-end")).toBe("#8D7332");
});

test("uses the one colour twice when there is only one", () => {
  const frame = renderPreview({ colors: ["#37412E"] });

  expect(frame.style.getPropertyValue("--glow-start")).toBe("#37412E");
  expect(frame.style.getPropertyValue("--glow-end")).toBe("#37412E");
});

test("leaves out the glow when there are no colours", () => {
  const frame = renderPreview({ colors: [] });

  expect(frame.style.getPropertyValue("--glow-start")).toBe("");
  expect(frame.style.getPropertyValue("--glow-end")).toBe("");
});

test("shows the title and the artist below the painting", () => {
  const frame = renderPreview();
  const caption = frame.nextElementSibling;

  expect(caption?.tagName).toBe("FIGCAPTION");
  expect(caption).toContainElement(
    screen.getByRole("heading", { level: 2, name: "First Piece" })
  );
  expect(caption).toHaveTextContent("Ada Artist");
});

test("puts the bookmark inside the frame that hugs the painting", () => {
  const frame = renderPreview();
  const button = screen.getByRole("button", {
    name: "Add First Piece to favorites",
  });

  expect(frame).toHaveClass("painting");
  expect(frame).toContainElement(button);
  expect(button.closest("a")).toBeNull();
});

test("opens the details page from the title", () => {
  renderPreview();

  expect(screen.getByRole("link", { name: "First Piece" })).toHaveAttribute(
    "href",
    "/art-pieces/first-piece"
  );
});
