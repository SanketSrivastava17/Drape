import { expect, test } from "vitest";
import { discountPercent, formatPrice } from "@/lib/price";

test("shows paise as rupees with Indian commas", () => {
  expect(formatPrice(249900)).toBe("₹2,499");
  expect(formatPrice(12345600)).toBe("₹1,23,456");
});

test("never overstates a discount", () => {
  expect(discountPercent(200, 300)).toBe(33);
  expect(discountPercent(300, 300)).toBe(0);
});
