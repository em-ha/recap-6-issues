import app from "../App.tsx?raw";
import styles from "../styles.css?raw";
import { entries, type Entry } from "./entries";
import { componentName, usedInOf, usesOf, type Labels } from "./usage";

const files = import.meta.glob<string>(
  ["../components/**/*.tsx", "!../components/**/*.test.tsx"],
  { query: "?raw", import: "default", eager: true }
);

/** component name to its source text */
export const sources = Object.fromEntries(
  Object.entries(files).map(([path, source]) => [componentName(path), source])
);

const labels: Labels = Object.fromEntries(
  Object.values<Entry>(entries).flatMap(({ component, name }) =>
    component ? [[component, name]] : []
  )
);

export function generatedUses(component: string) {
  // a deleted component is reported by a test, so the page must not crash
  return usesOf(sources[component] ?? "", styles, labels);
}

export function generatedUsedIn(component: string) {
  // App puts the screens together, so it counts as a user too
  return usedInOf(component, { ...sources, App: app }, labels);
}
