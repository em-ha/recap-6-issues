import indexHtml from "../index.html?raw";
import fontFaces from "./fonts.css?raw";
import index from "./index.tsx?raw";
import styles from "./styles.css?raw";

const files = Object.keys(import.meta.glob("./fonts/*/*"));

test("has a font file and a licence text for each family", () => {
  for (const family of ["Gelasio", "LibreFranklin"]) {
    const own = files.filter((file) => file.startsWith(`./fonts/${family}/`));

    expect(own.some((file) => file.endsWith(".ttf"))).toBe(true);
    expect(own).toContain(`./fonts/${family}/OFL.txt`);
  }
});

test("loads the fonts from the project, not from Google", () => {
  const urls = [...fontFaces.matchAll(/url\("([^"]*)"\)/g)].map(
    ([, url]) => url
  );

  expect(urls.length).toBeGreaterThan(0);
  expect(urls.every((url) => url.startsWith("./fonts/"))).toBe(true);
  expect(index).toContain('import "./fonts.css";');
  for (const text of [indexHtml, index, fontFaces, styles])
    expect(text).not.toMatch(/googleapis|gstatic/);
});
