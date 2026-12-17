import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";

import type { ArtPiece } from "../types";
import ArtPieceDetails from "./ArtPieceDetails";

const piece: ArtPiece = {
  slug: "the-harvesters",
  name: "The Harvesters",
  artist: "Pieter Bruegel",
  imageSource: "https://example.com/harvesters.jpg",
  year: "1565",
  genre: "Renaissance",
  colors: ["#37412E", "#8D7332"],
};

function renderDetails() {
  return render(
    <MemoryRouter initialEntries={["/art-pieces/the-harvesters"]}>
      <Routes>
        <Route
          path="/art-pieces/:slug"
          element={
            <ArtPieceDetails
              pieces={[piece]}
              isFavorite={() => false}
              onToggleFavorite={() => {}}
              comments={() => []}
              onAddComment={() => {}}
            />
          }
        />
      </Routes>
    </MemoryRouter>
  );
}

test("shows the image", () => {
  renderDetails();

  expect(screen.getByRole("img", { name: piece.name })).toHaveAttribute(
    "src",
    piece.imageSource
  );
});

test("shows the title", () => {
  renderDetails();

  expect(
    screen.getByRole("heading", { level: 2, name: piece.name })
  ).toBeInTheDocument();
});

test("shows the artist", () => {
  renderDetails();

  expect(screen.getByText(piece.artist)).toBeInTheDocument();
});

test("shows the year", () => {
  renderDetails();

  expect(screen.getByText(piece.year)).toBeInTheDocument();
});

test("shows the genre", () => {
  renderDetails();

  expect(screen.getByText(piece.genre)).toBeInTheDocument();
});

test("shows a back link", () => {
  renderDetails();

  expect(screen.getByRole("link", { name: "Back" })).toHaveAttribute(
    "href",
    "/art-pieces"
  );
});

test("hides the arrow of the back link from screen readers", () => {
  renderDetails();

  const link = screen.getByRole("link", { name: "Back" });
  expect(link).toHaveTextContent("← Back");
  expect(link.querySelector("[aria-hidden='true']")).toHaveTextContent("←");
});

test("shows the back link before the artwork", () => {
  renderDetails();

  const link = screen.getByRole("link", { name: "Back" });
  const article = screen.getByRole("article");

  expect(article).not.toContainElement(link);
  expect(
    link.compareDocumentPosition(article) & Node.DOCUMENT_POSITION_FOLLOWING
  ).toBeTruthy();
});

test("reaches the back link, the field and the button with the keyboard", async () => {
  const user = userEvent.setup();
  renderDetails();

  await user.tab();
  expect(screen.getByRole("link", { name: "Back" })).toHaveFocus();

  await user.tab();
  expect(screen.getByRole("button", { name: /favorites/ })).toHaveFocus();

  await user.tab();
  const field = screen.getByRole("textbox", { name: "Comment" });
  expect(field).toHaveFocus();

  await user.type(field, "Lovely");
  await user.tab();
  expect(screen.getByRole("button", { name: "Add comment" })).toHaveFocus();
});
