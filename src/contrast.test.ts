import styles from "./styles.css?raw";

type Color = [red: number, green: number, blue: number, alpha: number];

function token(name: string) {
  return new RegExp(`${name}:\\s*([^;]+);`).exec(styles)?.[1].trim() ?? "";
}

function parse(value: string): Color {
  const hex = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/.exec(value);
  if (hex) return [...hex.slice(1).map((h) => parseInt(h, 16)), 1] as Color;

  const [red, green, blue, percent] = value.match(/[\d.]+/g)?.map(Number) ?? [];
  return [red, green, blue, percent / 100];
}

/** the colour as it looks on top of an opaque one */
function over([red, green, blue, alpha]: Color, [r, g, b]: Color): Color {
  return [
    red * alpha + r * (1 - alpha),
    green * alpha + g * (1 - alpha),
    blue * alpha + b * (1 - alpha),
    1,
  ];
}

function luminance([red, green, blue]: Color) {
  const [r, g, b] = [red, green, blue].map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(foreground: Color, background: Color) {
  const [light, dark] = [luminance(foreground), luminance(background)].sort(
    (a, b) => b - a
  );

  return (light + 0.05) / (dark + 0.05);
}

const background = parse(token("--color-background"));
const color = (name: string) => over(parse(token(name)), background);

test("calculates the contrast of black and white", () => {
  expect(contrast([255, 255, 255, 1], [0, 0, 0, 1])).toBeCloseTo(21);
  expect(contrast([9, 9, 9, 1], [9, 9, 9, 1])).toBeCloseTo(1);
});

test("text, muted text and links are readable on the background", () => {
  for (const name of [
    "--color-text",
    "--color-text-muted",
    "--color-highlight",
  ])
    expect(contrast(color(name), background)).toBeGreaterThanOrEqual(4.5);
});

test("dark text is readable on the highlight", () => {
  expect(
    contrast(color("--color-on-highlight"), color("--color-highlight"))
  ).toBeGreaterThanOrEqual(4.5);
});

test("text is readable on the input fill", () => {
  const fill = color("--color-line");

  expect(contrast(color("--color-text"), fill)).toBeGreaterThanOrEqual(4.5);
});
