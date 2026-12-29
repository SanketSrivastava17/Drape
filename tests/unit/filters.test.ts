import { expect, test } from "vitest";
import { filtersHref, keepKnown, sortSizes, toSearchQuery } from "@/features/catalog/filters";
import { parseFilters } from "@/features/catalog/parse-filters";

test("reads one or many values and ignores nonsense", () => {
  const filters = parseFilters({
    colour: ["Red", "Blue", "Red"],
    size: "M",
    price: "free",
    sort: "sideways",
    department: ["men", "women"],
  });
  expect(filters).toMatchObject({ colour: ["Blue", "Red"], size: ["M"], q: "", sort: "newest" });
  expect(filters.price).toBeUndefined();
  expect(filters.department).toBeUndefined();
});

test("writes filters back into the same address", () => {
  const filters = parseFilters({ department: "women", colour: ["Red", "Pink"], sort: "price-low" });
  expect(filtersHref("/products", filters)).toBe(
    "/products?department=women&colour=Pink&colour=Red&sort=price-low",
  );
  expect(filtersHref("/products", parseFilters({}))).toBe("/products");
});

test("drops choices that don't exist", () => {
  const options = { category: ["Jeans"], size: ["M"], colour: ["Red"] };
  const filters = keepKnown(parseFilters({ colour: ["Red", "Invisible"], size: "99" }), options);
  expect(filters.colour).toEqual(["Red"]);
  expect(filters.size).toEqual([]);
});

test("orders sizes the way a shop would", () => {
  expect(sortSizes(["UK 10", "Free size", "L", "32", "UK 9", "XS", "28"])).toEqual([
    "XS", "L", "28", "32", "UK 9", "UK 10", "Free size",
  ]);
});

test("search text cannot inject database search symbols", () => {
  expect(toSearchQuery("red  dress")).toBe("red:* & dress:*");
  expect(toSearchQuery("a|b ! (c):*")).toBe("a:* & b:* & c:*");
  expect(toSearchQuery("!!!")).toBe("");
});
