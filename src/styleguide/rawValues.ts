import { cssRules } from "./usage";

const lineWords =
  /^(none|transparent|currentColor|inset|solid|dashed|dotted|-?[\d.]+(px|rem|em)?)$/;
const colorWords = /^(none|transparent|currentColor)$/;

// the first matching property decides which words may stand next to tokens;
// properties not listed here, such as sizes and widths, are not checked
const checks: [property: RegExp, allowed: RegExp][] = [
  // a custom property outside :root may only pass tokens on
  [/^--/, /^$/],
  [/radius$/, /^$/],
  [/^(margin|padding|inset|top|right|bottom|left)(-|$)|gap$/, /^auto$/],
  [/^(font(-family|-size|-weight)?|line-height|letter-spacing)$/, /^$/],
  [/^(border(-top|-right|-bottom|-left)?|outline|box-shadow)$/, lineWords],
  [/(^|-)color$|^(background|fill|stroke)$/, colorWords],
];

const always = /^(0|inherit|initial|unset|!important)$/;

function isRaw(property: string, value: string) {
  const allowed = checks.find(([pattern]) => pattern.test(property))?.[1];
  if (!allowed) return false;

  return value
    .replace(/var\(--[\w-]+\)/g, "")
    .split(/[\s,]+/)
    .some((word) => word && !always.test(word) && !allowed.test(word));
}

/** lists each raw value outside the token definitions, as "selector: property: value" */
export function findRawValues(css: string) {
  return cssRules(css)
    .filter(([selector]) => selector.trim() !== ":root")
    .flatMap(([selector, body]) =>
      body.split(";").flatMap((declaration) => {
        const [property, value] = declaration.split(":").map((p) => p.trim());

        return value && isRaw(property, value)
          ? [`${selector.trim()}: ${property}: ${value}`]
          : [];
      })
    );
}
