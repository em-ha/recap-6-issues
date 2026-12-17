import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import FavoriteButton from "./FavoriteButton";

function renderButton(isFavorite: boolean, onToggle = vi.fn()) {
  render(
    <FavoriteButton
      isFavorite={isFavorite}
      onToggle={onToggle}
      pieceName="The Harvesters"
    />
  );
  return onToggle;
}

test("calls onToggle when clicked", async () => {
  const onToggle = renderButton(false);

  await userEvent.click(screen.getByRole("button"));

  expect(onToggle).toHaveBeenCalledTimes(1);
});

test("shows the not-favorite state", () => {
  renderButton(false);

  expect(
    screen.getByRole("button", { name: "Add The Harvesters to favorites" })
  ).toHaveAttribute("aria-pressed", "false");
});

test("shows the favorite state", () => {
  renderButton(true);

  expect(
    screen.getByRole("button", { name: "Remove The Harvesters from favorites" })
  ).toHaveAttribute("aria-pressed", "true");
});

test("fills the bookmark for a favorite", () => {
  renderButton(true);

  const icon = screen.getByRole("button").querySelector("svg");

  expect(icon).toHaveClass("lucide-bookmark");
  expect(icon).toHaveAttribute("fill", "currentColor");
});

test("does not fill the bookmark for a non-favorite", () => {
  renderButton(false);

  const icon = screen.getByRole("button").querySelector("svg");

  expect(icon).toHaveClass("lucide-bookmark");
  expect(icon).toHaveAttribute("fill", "none");
});
