import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const css = readFileSync("src/styles/tokens.css", "utf8");

function luminance(token: string) {
  const hex = css.match(new RegExp(`--color-${token}: #([0-9a-f]{6})`))?.[1];
  if (!hex) throw new Error(`Missing colour token: ${token}`);
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// 4.5 is the minimum contrast for normal text in WCAG AA.
test.each([
  ["indigo", "cloth"],
  ["indigo", "marigold"],
  ["indigo", "marigold-light"],
  ["white", "indigo"],
  ["slate", "cloth"],
  ["slate", "white"],
  ["madder", "cloth"],
])("%s and %s are readable together", (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  expect((hi + 0.05) / (lo + 0.05)).toBeGreaterThanOrEqual(4.5);
});
