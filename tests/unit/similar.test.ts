import { expect, test } from "vitest";
import { pickSimilar } from "@/features/catalog/similar";

const item = (slug: string, name: string) => ({ slug, category: { name } });

test("same category comes first and the product itself is left out", () => {
  const all = [item("shirt", "Shirts"), item("red", "Dresses"), item("jeans", "Jeans"), item("rose", "Dresses")];
  const result = pickSimilar(all, item("red", "Dresses"), 2);
  expect(result.map((p) => p.slug)).toEqual(["rose", "shirt"]);
});
