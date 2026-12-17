import { render, screen, within } from "@testing-library/react";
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
  expect(rows).toHaveLength(42);
  const highlight = screen.getByRole("row", { name: /--color-highlight/ });
  expect(highlight).toHaveTextContent("#ff9f2e");
  expect(highlight.querySelector("td:last-child span")).toBeInTheDocument();
});

test("lists the new tokens", () => {
  renderStyleGuide();

  for (const name of [
    "--color-background",
    "--color-text",
    "--color-text-muted",
    "--color-highlight",
    "--color-on-highlight",
    "--color-line",
    "--color-input-edge",
    "--font-serif",
    "--font-sans",
    "--radius-input",
    "--radius-round",
  ])
    expect(screen.getByText(name, { selector: "code" })).toBeInTheDocument();
});

test("shows a sample that fits each token", () => {
  renderStyleGuide();

  for (const row of screen.getAllByRole("row").slice(1)) {
    const name = row.querySelector("code")?.textContent;
    const style = row
      .querySelector("td:last-child span")
      ?.getAttribute("style");

    // the line height sample is the fallback, so only its own token may use it
    expect(style?.includes("line-height")).toBe(name === "--line-height");
  }

  const sample = (name: string) =>
    screen
      .getByText(name, { selector: "code" })
      .closest("tr")
      ?.querySelector("td:last-child span")
      ?.getAttribute("style");

  expect(sample("--font-serif")).toContain("font-family");
  expect(sample("--font-sans")).toContain("font-family");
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
    ["atoms", "Favorite button", "Marks one artwork", "bookmark icon"],
    ["molecules", "Art piece preview", "One artwork in a list", "link"],
    ["organisms", "Art pieces grid", "Columns are added", "--space-24"],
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
  expect(screen.queryByText(/The Back link has no styles/)).toBeNull();
  expect(screen.getByText(/On Spotlight, the favorite button/)).toBeVisible();
});

test("shows the Back link and the messages with their states", () => {
  renderStyleGuide("/styleguide/atoms");

  expect(screen.getByRole("link", { name: "Back" })).toHaveClass("back-link");
  for (const text of [
    "Loading art pieces…",
    "Could not load the art pieces.",
    "No favorites yet",
    "Art piece not found",
  ])
    expect(screen.getByText(text)).toHaveClass("message");
});

test("shows the preview with the frame and glow, favorite and not favorite", () => {
  renderStyleGuide("/styleguide/molecules");

  const entry = screen.getByRole("heading", {
    level: 3,
    name: "Art piece preview",
  }).parentElement;
  const frames = within(entry as HTMLElement)
    .getAllByRole("img")
    .map((image) => image.parentElement as HTMLElement);

  expect(entry).toHaveTextContent(/whole/i);
  expect(entry).toHaveTextContent(/glow/i);
  expect(frames).toHaveLength(2);
  for (const frame of frames) {
    expect(frame).toHaveClass("painting");
    expect(frame.style.getPropertyValue("--glow-start")).not.toBe("");
  }
});

test("shows the grid with three paintings", () => {
  const more = ["a", "b", "c", "d"].map((slug) => ({
    ...pieces[0],
    slug,
    name: `Piece ${slug}`,
  }));
  render(
    <MemoryRouter initialEntries={["/styleguide/organisms"]}>
      <Routes>
        <Route path="/styleguide/*" element={<StyleGuide pieces={more} />} />
      </Routes>
    </MemoryRouter>
  );

  const entry = screen.getByRole("heading", {
    level: 3,
    name: "Art pieces grid",
  }).parentElement;

  expect(entry).toHaveTextContent("280px");
  expect(within(entry as HTMLElement).getAllByRole("figure")).toHaveLength(3);
});

test("shows the artwork image whole in a list and on the details page", () => {
  renderStyleGuide("/styleguide/atoms");

  const entry = screen.getByRole("heading", {
    level: 3,
    name: "Artwork image",
  }).parentElement as HTMLElement;
  const frame = within(entry).getAllByRole("img")[0].parentElement;

  expect(entry).not.toHaveTextContent(/cropped/i);
  expect(entry).toHaveTextContent("in a list");
  expect(entry).toHaveTextContent("on the details page");
  expect(frame).toHaveClass("painting");
  expect(frame?.style.getPropertyValue("--glow-start")).not.toBe("");
});
