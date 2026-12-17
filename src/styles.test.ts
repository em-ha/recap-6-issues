import styles from "./styles.css?raw";
import { cssRules } from "./styleguide/usage";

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

function ruleOf(selector: string) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  return new RegExp(`\\n${escaped} \\{([^}]*)\\}`).exec(styles)?.[1] ?? "";
}

function declaration(rule: string, property: string) {
  return new RegExp(`(?:^|[\\s;])${property}:\\s*([^;]+);`)
    .exec(rule)?.[1]
    .trim();
}

test("shows a saved bookmark in the dark colour on the highlight", () => {
  const rule = ruleOf('.favorite-button[aria-pressed="true"]');

  expect(declaration(rule, "color")).toBe("var(--color-on-highlight)");
  expect(declaration(rule, "background")).toBe("var(--color-highlight)");
});

test("sizes the bookmark button as a 36px circle, 12px from the top right", () => {
  const rule = ruleOf(".favorite-button");

  expect(token("--space-3")).toBe("0.75rem");
  expect(declaration(rule, "width")).toBe("36px");
  expect(declaration(rule, "height")).toBe("36px");
  expect(declaration(rule, "top")).toBe("var(--space-3)");
  expect(declaration(rule, "right")).toBe("var(--space-3)");
  expect(declaration(rule, "border-radius")).toBe("var(--radius-round)");
});

test("keeps the focus outline on buttons", () => {
  const focus = ruleOf(
    "a:focus-visible,\nbutton:focus-visible,\ninput:focus-visible"
  );

  expect(declaration(focus, "outline")).toBe(
    "2px solid var(--color-highlight)"
  );
  expect(ruleOf(".favorite-button")).not.toMatch(/outline/);
});

test("keeps the header on screen while scrolling", () => {
  const rule = ruleOf(".header");

  expect(declaration(rule, "position")).toBe("sticky");
  expect(declaration(rule, "top")).toBe("0");
  expect(declaration(rule, "z-index")).toBeDefined();
});

test("centres the large header", () => {
  const rule = ruleOf(".header");

  expect(declaration(rule, "display")).toBe("flex");
  expect(declaration(rule, "flex-direction")).toBe("column");
  expect(declaration(rule, "align-items")).toBe("center");
});

// the body of one @media block, to read the rules inside it
function mediaOf(query: string) {
  const start = styles.indexOf(`@media (${query}) {`);
  if (start === -1) return "";

  let depth = 0;
  for (let i = styles.indexOf("{", start); i < styles.length; i++) {
    if (styles[i] === "{") depth++;
    if (styles[i] === "}" && --depth === 0)
      return styles.slice(styles.indexOf("{", start) + 1, i);
  }
  return "";
}

function ruleIn(css: string, selector: string) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  return new RegExp(`(?:^|\\s)${escaped} \\{([^}]*)\\}`).exec(css)?.[1] ?? "";
}

test("puts the compact masthead left and the navigation right above 700px", () => {
  const rule = ruleOf(".header.compact");

  expect(declaration(rule, "flex-direction")).toBe("row");
  expect(declaration(rule, "justify-content")).toBe("space-between");
});

test("keeps the compact header centred on a phone", () => {
  const rule = ruleIn(mediaOf("max-width: 700px"), ".header.compact");

  expect(declaration(rule, "flex-direction")).toBe("column");
  expect(declaration(rule, "justify-content")).toBe("center");
});

test("underlines the current link in amber", () => {
  const rule = ruleOf("nav a.active");

  expect(declaration(rule, "text-decoration")).toBe("underline");
  expect(declaration(rule, "text-decoration-color")).toBe(
    "var(--color-highlight)"
  );
  expect(declaration(rule, "text-decoration-thickness")).toBe("2px");
});

test("changes the header over 0.25s", () => {
  expect(token("--duration-header")).toBe("0.25s");
  expect(declaration(ruleOf(".header"), "transition")).toContain(
    "var(--duration-header)"
  );
});

test("removes the header transition when reduce motion is on", () => {
  const media = mediaOf("prefers-reduced-motion: reduce");
  const selectors = cssRules(media)
    .filter(([, body]) => declaration(body, "transition") === "none")
    .flatMap(([selector]) => selector.split(",").map((s) => s.trim()));

  expect(selectors).toContain(".header");
  expect(selectors).toContain(".header h1");
});
