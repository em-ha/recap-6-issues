import { render, screen } from "@testing-library/react";

import ColorPalette from "./ColorPalette";

const colors = ["#37412E", "#8D7332", "#838665"];

test("lists every color in the given order", () => {
  render(<ColorPalette colors={colors} />);

  const items = screen.getAllByRole("listitem");
  expect(items).toHaveLength(colors.length);
  items.forEach((item, index) => {
    expect(item).toHaveAccessibleName(colors[index]);
  });
});

test("fills each entry with its color", () => {
  render(<ColorPalette colors={colors} />);

  const items = screen.getAllByRole("listitem");
  items.forEach((item, index) => {
    expect(item).toHaveStyle({ backgroundColor: colors[index] });
  });
});

test("marks the section as the color palette for its styles", () => {
  render(<ColorPalette colors={["#37412E"]} />);

  expect(screen.getByRole("region", { name: "Color palette" })).toHaveClass(
    "color-palette"
  );
});
