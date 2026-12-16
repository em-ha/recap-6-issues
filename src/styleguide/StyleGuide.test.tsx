import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";

import StyleGuide from "./StyleGuide";

const pieces = [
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

function renderStyleGuide(path = "/styleguide") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/styleguide/*" element={<StyleGuide pieces={pieces} />} />
      </Routes>
    </MemoryRouter>
  );
}

test("lists every token in the stylesheet with its value and a sample", () => {
  renderStyleGuide();

  const rows = screen.getAllByRole("row").slice(1);
  expect(rows).toHaveLength(20);
  const favorite = screen.getByRole("row", { name: /--color-favorite/ });
  expect(favorite).toHaveTextContent("#d6336c");
  expect(favorite.querySelector("td:last-child span")).toBeInTheDocument();
});

function pageHeading(name: string) {
  return screen.getByRole("heading", { level: 2, name });
}

test("opens a page for each link in the drawer", async () => {
  const user = userEvent.setup();
  renderStyleGuide();

  for (const name of [
    "Atoms",
    "Molecules",
    "Organisms",
    "Templates and pages",
    "Gaps",
    "Tokens",
  ]) {
    await user.click(screen.getByRole("link", { name }));

    expect(pageHeading(name)).toBeVisible();
  }
});

test("highlights the link of the current page", async () => {
  const user = userEvent.setup();
  renderStyleGuide();

  await user.click(screen.getByRole("link", { name: "Atoms" }));

  expect(screen.getByRole("link", { name: "Atoms" })).toHaveClass("active");
  expect(screen.getByRole("link", { name: "Tokens" })).not.toHaveClass(
    "active"
  );
});

test("opens and closes the drawer with the menu button", async () => {
  const user = userEvent.setup();
  renderStyleGuide();
  const menu = screen.getByRole("button", { name: "Menu" });

  await user.click(menu);

  expect(menu).toHaveAttribute("aria-expanded", "false");
  expect(screen.queryByRole("navigation")).not.toBeInTheDocument();

  await user.click(menu);

  expect(screen.getByRole("navigation")).toBeVisible();
});

test("shows what each component uses, where it is used and a usage note", () => {
  const examples = [
    ["atoms", "Favorite button", "Marks one artwork", "heart icon"],
    ["molecules", "Art piece preview", "One artwork in a list", "link"],
    ["organisms", "Art pieces grid", "Columns are added", "--space-6"],
  ];

  for (const [level, name, note, uses] of examples) {
    const { unmount } = renderStyleGuide(`/styleguide/${level}`);
    const entry = screen.getByRole("heading", { level: 3, name }).parentElement;

    expect(entry).toHaveTextContent(note);
    expect(entry).toHaveTextContent(/Uses/);
    expect(entry).toHaveTextContent(uses);
    expect(entry).toHaveTextContent(/Used in/);
    unmount();
  }
});

test("shows the favorite button off and on", () => {
  renderStyleGuide("/styleguide/atoms");

  expect(
    screen.getByRole("button", { name: "Add Example off to favorites" })
  ).toHaveAttribute("aria-pressed", "false");
  expect(
    screen.getByRole("button", { name: "Remove Example on from favorites" })
  ).toHaveAttribute("aria-pressed", "true");
});

test("shows the preview as favorite and not favorite", () => {
  renderStyleGuide("/styleguide/molecules");

  expect(
    screen.getByRole("button", { name: "Add First Piece to favorites" })
  ).toBeVisible();
  expect(
    screen.getByRole("button", { name: "Remove First Piece from favorites" })
  ).toBeVisible();
});

test("shows the comments empty and filled", () => {
  renderStyleGuide("/styleguide/organisms");

  expect(screen.getByText("No comments yet")).toBeVisible();
  expect(screen.getByText("Lovely light.")).toBeVisible();
});

test("shows the real screens at phone and desktop width", () => {
  renderStyleGuide("/styleguide/pages");

  for (const [name, path] of [
    ["Spotlight", "/"],
    ["Gallery", "/art-pieces"],
    ["Details", "/art-pieces/first-piece"],
    ["Favorites", "/favorites"],
  ]) {
    for (const [device, width] of [
      ["phone", "390"],
      ["desktop", "1280"],
    ]) {
      const frame = screen.getByTitle(`${name}, ${device}`);
      expect(frame).toHaveAttribute("src", path);
      expect(frame).toHaveAttribute("width", width);
    }
  }
});

test("lists the known inconsistencies", () => {
  renderStyleGuide("/styleguide/gaps");

  expect(screen.getAllByRole("listitem").length).toBeGreaterThan(0);
  expect(screen.getByText(/custom focus style/)).toBeVisible();
  expect(screen.getByText(/On Spotlight, the favorite button/)).toBeVisible();
});
