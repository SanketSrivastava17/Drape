import { expect, test } from "@playwright/test";

test.skip(!process.env.SUPABASE_URL, "Needs the Supabase settings in .env.local");

for (const [query, title, count] of [
  ["", "Everything", 20],
  ["?department=women", "Women", 11],
  ["?department=men", "Men", 9],
  ["?department=nonsense", "Everything", 20],
] as const) {
  test(`/products${query} shows ${count} products`, async ({ page }, info) => {
    await page.goto(`/products${query}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(page.getByRole("article")).toHaveCount(count);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    // The first photo must really load, not just have a frame.
    await expect
      .poll(() => page.getByRole("img", { name: /wearing|man/i }).first().evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
    await page.waitForTimeout(500); // let the fade finish
    await page.screenshot({ path: info.outputPath("page.png") });
  });
}
