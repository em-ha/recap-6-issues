import styles from "../styles.css?raw";
import { findRawValues } from "./rawValues";

test("reports raw colour, spacing, font and radius values", () => {
  const css = `
.card {
  color: #666;
  background-color: rebeccapurple;
  border: 1px solid rgb(0 0 0 / 20%);
  margin: var(--space-1) 8px 0;
  gap: 1rem;
  font-size: 14px;
  font-family: Arial, sans-serif;
  border-radius: 4px;
}
`;

  expect(findRawValues(css)).toEqual([
    ".card: color: #666",
    ".card: background-color: rebeccapurple",
    ".card: border: 1px solid rgb(0 0 0 / 20%)",
    ".card: margin: var(--space-1) 8px 0",
    ".card: gap: 1rem",
    ".card: font-size: 14px",
    ".card: font-family: Arial, sans-serif",
    ".card: border-radius: 4px",
  ]);
});

test("allows tokens, component sizes and border widths", () => {
  const css = `
:root {
  --color-ink: #222;
  --space-1: 0.25rem;
}

/* color: red; */
.card {
  width: 2.5rem;
  max-height: 32rem;
  color: currentColor;
  background: transparent;
  margin: 0 auto;
  padding: var(--space-1) 0;
  border: 1px solid var(--color-ink);
  border-bottom: none;
  border-top: 1px solid transparent;
  border-left: 1px solid currentColor;
  box-shadow: inset 0 0 0 1px var(--color-ink);
  outline: 3px solid var(--color-ink);
  outline-offset: 2px;
  border-radius: var(--radius-card);
  font-family: inherit;
}
`;

  expect(findRawValues(css)).toEqual([]);
});

test("reports raw values in custom properties outside the token definitions", () => {
  const css = `
.card {
  --accent: #f00;
  --inner: var(--space-1);
  color: var(--accent);
}
`;

  expect(findRawValues(css)).toEqual([".card: --accent: #f00"]);
});

test("the stylesheet has no raw values outside the token definitions", () => {
  expect(findRawValues(styles)).toEqual([]);
});
