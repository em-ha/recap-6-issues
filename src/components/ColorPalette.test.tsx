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
