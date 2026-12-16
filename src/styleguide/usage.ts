// reads source text, so the style guide follows the code

/** component file name to the name of its style guide entry */
export type Labels = Record<string, string>;

export function componentName(path: string) {
  return path.slice(path.lastIndexOf("/") + 1).replace(/\.tsx?$/, "");
}

// the file names of all relative imports, however the import is written
function importedFiles(source: string) {
  const imports = [
    ...source.matchAll(/^import (?!type )[^;"]*from "(\.[^"]*)";/gm),
    ...source.matchAll(/\bimport\(\s*"(\.[^"]*)"/g),
  ];

  return [...new Set(imports.map(([, path]) => componentName(path)))];
}

function namedImports(source: string, from: string) {
  return [...source.matchAll(/^import \{([^}]*)\} from "([^"]+)";/gm)]
    .filter(([, , path]) => path === from)
    .flatMap(([, names]) => names.split(",").map((name) => name.trim()))
    .filter(Boolean);
}

function libraryElements(source: string) {
  const hasLink = namedImports(source, "react-router").some(
    (name) => name === "Link" || name === "NavLink"
  );
  const icons = namedImports(source, "lucide-react").map(
    (name) => `${name.toLowerCase()} icon`
  );

  return hasLink ? ["link", ...icons] : icons;
}

// a rule belongs to a component by its class name, or by an element it renders
function selects(selector: string, source: string) {
  const [, dot, name] = /^(\.?)([a-z][\w-]*)/.exec(selector.trim()) ?? [];
  if (!name) return false;
  if (!dot) return new RegExp(`<${name}[\\s/>]`).test(source);

  return [...source.matchAll(/className="([^"]*)"/g)].some(([, classes]) =>
    classes.split(" ").includes(name)
  );
}

/** each rule of a stylesheet as [selectors, declarations] */
export function cssRules(css: string) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .split("}")
    .map((block) => block.split("{").slice(-2))
    .filter((rule) => rule.length === 2);
}

function usedTokens(source: string, css: string) {
  const tokens = cssRules(css)
    .filter(([selectors]) =>
      selectors.split(",").some((selector) => selects(selector, source))
    )
    .flatMap(([, body]) => [...body.matchAll(/var\((--[\w-]+)/g)])
    .map(([, token]) => token);

  return [...new Set(tokens)];
}

export function usesOf(source: string, css: string, labels: Labels) {
  const components = importedFiles(source)
    .filter((name) => name in labels)
    .map((name) => labels[name]);

  return [
    ...components,
    ...libraryElements(source),
    ...usedTokens(source, css),
  ];
}

export function usedInOf(
  component: string,
  sources: Record<string, string>,
  labels: Labels
) {
  return Object.entries(sources)
    .filter(([, source]) => importedFiles(source).includes(component))
    .map(([file]) => labels[file] ?? file);
}
