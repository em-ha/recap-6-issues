import styles from "./styles.css?raw";

function token(name: string) {
  return new RegExp(`${name}:\\s*([^;]+);`).exec(styles)?.[1].trim();
}

test("defines the colour tokens of the spec", () => {
  expect({
    background: token("--color-background"),
    text: token("--color-text"),
    muted: token("--color-text-muted"),
    highlight: token("--color-highlight"),
    onHighlight: token("--color-on-highlight"),
    line: token("--color-line"),
    inputEdge: token("--color-input-edge"),
  }).toEqual({
    background: "#0e0e11",
    text: "#f5f3ef",
    muted: "#e4e1db",
    highlight: "#ff9f2e",
    onHighlight: "#111111",
    line: "rgb(255 255 255 / 14%)",
    inputEdge: "rgb(255 255 255 / 45%)",
  });
});

function fontOf(selector: string) {
  const rule = new RegExp(`\\n${selector} \\{([^}]*)\\}`).exec(styles);

  return /font-family: ([^;]+);/.exec(rule?.[1] ?? "")?.[1].trim();
}

test("uses the serif for the body and the sans for navigation, labels and buttons", () => {
  expect(fontOf("body")).toBe("var(--font-serif)");
  expect(
    ["nav", "label", "button", "input"].map((selector) => fontOf(selector))
  ).toEqual(Array(4).fill("var(--font-sans)"));
});

test("names colour tokens by their job", () => {
  const names = [...styles.matchAll(/(--color-[\w-]+):/g)].map(
    ([, name]) => name
  );

  expect(names.length).toBeGreaterThan(0);
  for (const name of names)
    expect(name).not.toMatch(
      /white|black|grey|gray|red|blue|green|amber|ink|paper|[\da-f]{6}/
    );
});
