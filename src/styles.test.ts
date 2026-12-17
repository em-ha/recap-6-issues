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

test("styles the comment input as filled with an edge and 12px corners", () => {
  const rule = ruleOf("input");

  expect(declaration(rule, "background")).toBe("var(--color-line)");
  expect(declaration(rule, "border")).toBe("1px solid var(--color-input-edge)");
  expect(declaration(rule, "border-radius")).toBe("var(--radius-input)");
  expect(token("--radius-input")).toBe("12px");
});

test("makes the comment button an amber pill with dark uppercase text", () => {
  const rule = ruleOf(".comment-form button");

  expect(declaration(rule, "background")).toBe("var(--color-highlight)");
  expect(declaration(rule, "color")).toBe("var(--color-on-highlight)");
  expect(declaration(rule, "border-radius")).toBe("var(--radius-round)");
  expect(declaration(rule, "text-transform")).toBe("uppercase");
});

test("fades the disabled comment button to 35%", () => {
  expect(declaration(ruleOf(".comment-form button:disabled"), "opacity")).toBe(
    "0.35"
  );
});

test("styles the Back link as a quiet 40px link", () => {
  const rule = ruleOf(".back-link");

  expect(token("--font-size-back")).toBe("13px");
  expect(declaration(rule, "font-family")).toBe("var(--font-sans)");
  expect(declaration(rule, "font-size")).toBe("var(--font-size-back)");
  expect(declaration(rule, "color")).toBe("var(--color-text-muted)");
  expect(declaration(rule, "text-decoration")).toBe("none");
  expect(declaration(rule, "min-height")).toBe("40px");
});

test("underlines the Back link in the text colour on hover and focus", () => {
  const rule = ruleOf(".back-link:hover,\n.back-link:focus-visible");

  expect(declaration(rule, "color")).toBe("var(--color-text)");
  expect(declaration(rule, "text-decoration")).toBe("underline");
});

test("separates comments with dividers", () => {
  expect(declaration(ruleOf(".comments li"), "border-bottom")).toBe(
    "1px solid var(--color-line)"
  );
});

test("shows the comment date under the text in small muted sans", () => {
  const rule = ruleOf(".comments time");

  expect(token("--font-size-date")).toBe("12px");
  expect(declaration(rule, "display")).toBe("block");
  expect(declaration(rule, "font-family")).toBe("var(--font-sans)");
  expect(declaration(rule, "font-size")).toBe("var(--font-size-date)");
  expect(declaration(rule, "color")).toBe("var(--color-text-muted)");
});

test("makes swatches 36px circles with a thin edge", () => {
  const rule = ruleOf(".palette li");

  expect(declaration(rule, "width")).toBe("36px");
  expect(declaration(rule, "height")).toBe("36px");
  expect(declaration(rule, "border-radius")).toBe("var(--radius-round)");
  expect(declaration(rule, "border")).toBe("1px solid var(--color-line)");
});

test("centres the palette and its heading", () => {
  expect(declaration(ruleOf(".palette"), "justify-content")).toBe("center");
  expect(declaration(ruleOf(".color-palette h3"), "text-align")).toBe("center");
});

test("shows a 2px amber outline 3px away on focus", () => {
  const focus = ruleOf(
    "a:focus-visible,\nbutton:focus-visible,\ninput:focus-visible"
  );

  expect(declaration(focus, "outline")).toBe(
    "2px solid var(--color-highlight)"
  );
  expect(declaration(focus, "outline-offset")).toBe("3px");
});

test("never removes the focus outline", () => {
  expect(styles).not.toMatch(/outline(-style|-width)?:\s*(none|0(px)?\s*[;}])/);
});

test("centres the messages", () => {
  expect(declaration(ruleOf(".message"), "text-align")).toBe("center");
});

test("shows list paintings whole, up to 360px high", () => {
  const rule = ruleOf(".painting img");

  expect(declaration(rule, "width")).toBe("auto");
  expect(declaration(rule, "height")).toBe("auto");
  expect(declaration(rule, "max-width")).toBe("100%");
  expect(declaration(rule, "max-height")).toBe("360px");
  expect(rule).not.toMatch(/object-fit:\s*cover/);
  expect(rule).not.toMatch(/border-radius/);
});

test("defines the glow and shadow tokens of the spec", () => {
  expect(token("--glow-opacity")).toBe("0.3");
  expect(token("--blur-glow")).toBe("60px");
  expect(token("--shadow-painting")).toBe("0 30px 70px -20px rgb(0 0 0 / 80%)");
});

test("gives the painting a soft shadow and no frame or outline", () => {
  const rule = ruleOf(".painting img");

  expect(declaration(rule, "box-shadow")).toBe("var(--shadow-painting)");
  expect(rule).not.toMatch(/border|outline/);
});

test("adds a blurred glow behind the painting", () => {
  const rule = ruleOf(".painting::before");

  expect(declaration(rule, "background-image")).toBe(
    "linear-gradient(135deg, var(--glow-start), var(--glow-end))"
  );
  expect(declaration(rule, "filter")).toBe("blur(var(--blur-glow))");
  expect(declaration(rule, "opacity")).toBe("var(--glow-opacity)");
  expect(declaration(rule, "z-index")).toBe("-1");
});

test("lays the list out in columns of at least 280px", () => {
  expect(declaration(ruleOf(".art-list"), "grid-template-columns")).toBe(
    "repeat(auto-fill, minmax(280px, 1fr))"
  );
});

test("spaces rows 96px and columns 64px apart", () => {
  const rule = ruleOf(".art-list");

  expect(token("--space-24")).toBe("6rem");
  expect(token("--space-16")).toBe("4rem");
  expect(declaration(rule, "row-gap")).toBe("var(--space-24)");
  expect(declaration(rule, "column-gap")).toBe("var(--space-16)");
});

test("aligns the rows at the bottom", () => {
  expect(declaration(ruleOf(".art-list"), "align-items")).toBe("end");
});

test("shows one column on a phone", () => {
  const rule = ruleIn(mediaOf("max-width: 700px"), ".art-list");

  expect(declaration(rule, "grid-template-columns")).toBe("1fr");
});

test("centres the title in serif italic, 24px", () => {
  const rule = ruleOf(".art-piece h2");

  expect(token("--font-size-title-list")).toBe("24px");
  expect(declaration(rule, "font-size")).toBe("var(--font-size-title-list)");
  expect(declaration(rule, "font-style")).toBe("italic");
  expect(declaration(rule, "font-weight")).toBe("inherit");
  expect(declaration(ruleOf(".art-piece figcaption"), "text-align")).toBe(
    "center"
  );
});

test("centres the artist in small uppercase muted sans", () => {
  const rule = ruleOf(".art-piece p");

  expect(token("--font-size-artist")).toBe("13px");
  expect(token("--letter-spacing-artist")).toBe("0.18em");
  expect(declaration(rule, "font-family")).toBe("var(--font-sans)");
  expect(declaration(rule, "font-size")).toBe("var(--font-size-artist)");
  expect(declaration(rule, "letter-spacing")).toBe(
    "var(--letter-spacing-artist)"
  );
  expect(declaration(rule, "text-transform")).toBe("uppercase");
  expect(declaration(rule, "color")).toBe("var(--color-text-muted)");
});

test("makes the frame hug the painting", () => {
  const rule = ruleOf(".painting");

  expect(declaration(rule, "position")).toBe("relative");
  expect(declaration(rule, "width")).toBe("fit-content");
  expect(declaration(rule, "max-width")).toBe("100%");
  expect(declaration(rule, "margin")).toBe("0 auto");
});

test("lifts a painting 6px over 0.4s on hover", () => {
  expect(token("--duration-lift")).toBe("0.4s");
  expect(declaration(ruleOf(".art-piece"), "transition")).toBe(
    "transform var(--duration-lift) ease"
  );
  expect(declaration(ruleOf(".art-piece:hover"), "transform")).toBe(
    "translateY(-6px)"
  );
});

test("keeps paintings still when reduce motion is on", () => {
  const media = mediaOf("prefers-reduced-motion: reduce");
  const rule = ruleIn(media, ".art-piece,\n  .art-piece:hover");

  expect(declaration(rule, "transition")).toBe("none");
  expect(declaration(rule, "transform")).toBe("none");
});

test("turns the title amber on hover", () => {
  expect(declaration(ruleOf(".art-piece-link"), "color")).toBe(
    "var(--color-text)"
  );
  expect(declaration(ruleOf(".art-piece-link:hover"), "color")).toBe(
    "var(--color-highlight)"
  );
});

test("makes the whole card clickable and keeps the bookmark above it", () => {
  const stretch = ruleOf(".art-piece-link::after");

  expect(declaration(stretch, "position")).toBe("absolute");
  expect(declaration(stretch, "inset")).toBe("0");
  expect(declaration(ruleOf(".painting .favorite-button"), "z-index")).toBe(
    "1"
  );
  // a stacking context on the frame would put the bookmark under the overlay
  expect(declaration(ruleOf(".art-piece"), "isolation")).toBe("isolate");
  expect(ruleOf(".painting")).not.toMatch(/isolation|z-index|transform/);
});
