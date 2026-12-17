import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";

import { entries, type Entry } from "./entries";
import { generatedUsedIn, generatedUses } from "./generated";
import { Item } from "./Item";
import StyleGuide from "./StyleGuide";
import { componentName } from "./usage";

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

function renderLevel(level: string) {
  return render(
    <MemoryRouter initialEntries={[`/styleguide/${level}`]}>
      <Routes>
        <Route path="/styleguide/*" element={<StyleGuide pieces={pieces} />} />
      </Routes>
    </MemoryRouter>
  );
}

/** the text under "Uses" or "Used in" of one entry */
function list(entry: string, term: string) {
  // some components render a heading with the same name as their entry
  const item = screen
    .getAllByRole("heading", { level: 3, name: entry })
    .map((heading) => heading.parentElement)
    .find((parent) => parent?.classList.contains("styleguide-item"));
  const label = [...(item?.querySelectorAll("dt") ?? [])].find(
    (dt) => dt.textContent === term
  );
  return label?.nextElementSibling?.textContent;
}

const levels = ["atoms", "molecules", "organisms"];

/** checks that every component entry shows what was generated for it */
function expectOnEveryEntry(
  term: string,
  generated: (component: string) => string[]
) {
  for (const level of levels) {
    const { container, unmount } = renderLevel(level);
    for (const item of container.querySelectorAll("[data-component]")) {
      const component = item.getAttribute("data-component") ?? "";
      const name = item.querySelector("h3")?.textContent ?? "";

      expect(list(name, term), name).toBe(
        generated(component).join(", ") || "None"
      );
    }
    unmount();
  }
}

test("shows the generated uses on each component entry", () => {
  expectOnEveryEntry("Uses", generatedUses);

  // a few facts that show the real files are read
  expect(generatedUses("FavoriteButton")).toContain("bookmark icon");
  expect(generatedUses("ArtPieces")).toContain("Art piece preview");
  expect(generatedUses("Navigation")).toContain("--color-highlight");
});

test("shows the generated used in on each component entry", () => {
  expectOnEveryEntry("Used in", generatedUsedIn);

  expect(generatedUsedIn("ArtPiecePreview")).toContain("Art pieces grid");
  expect(generatedUsedIn("Spotlight")).toContain("App");
});

test("every component has a style guide entry", () => {
  const components = Object.keys(
    import.meta.glob(["../components/**/*.tsx", "!../components/**/*.test.tsx"])
  ).map(componentName);

  const shown = new Set<string>();
  for (const level of levels) {
    const { container, unmount } = renderLevel(level);
    for (const item of container.querySelectorAll("[data-component]")) {
      shown.add(item.getAttribute("data-component") ?? "");
    }
    unmount();
  }

  expect(components.filter((component) => !shown.has(component))).toEqual([]);
});

test("every entry names a component that exists", () => {
  const files = Object.keys(import.meta.glob("../components/**/*.tsx")).map(
    componentName
  );
  const named = Object.values<Entry>(entries).flatMap(({ component }) =>
    component ? [component] : []
  );

  expect(named.filter((component) => !files.includes(component))).toEqual([]);
});

test("shows None for empty lists, also when the component is gone", () => {
  render(<Item entry={{ name: "Old", component: "Gone", note: "" }} />);

  expect(list("Old", "Uses")).toBe("None");
  expect(list("Old", "Used in")).toBe("None");
});

test("describes the navigation as part of the header at the top", () => {
  expect(entries.navigation.note).toMatch(/top/);
  expect(entries.navigation.note).toMatch(/compact/);
  expect(entries.navigation.note).toMatch(/Gallery/);
  expect(entries.navigation.note).not.toMatch(/bottom/);
  expect(entries.header.note).toMatch(/compact/);
});

test("describes the shared template with the header at the top", () => {
  renderLevel("pages");

  expect(
    screen.getByText(/header with the navigation at the top/)
  ).toBeVisible();
  expect(screen.queryByText(/bottom navigation/)).not.toBeInTheDocument();
});
