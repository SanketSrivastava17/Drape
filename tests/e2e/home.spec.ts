import { expect, test } from "@playwright/test";

test.skip(!process.env.SUPABASE_URL, "Needs the Supabase settings in .env.local");

test("home shows the hero, collections and trending products", async ({ page }, info) => {
  await page.goto("/");
  await expect(page.getByText("Marigold Embroidered Kaftan")).toHaveCount(1);
  await expect(page.locator('a[href^="/collections/"]')).toHaveCount(3);
  await expect(page.getByRole("article")).toHaveCount(7);
  // Scroll through so every photo loads, then check that none is broken.
  for (const image of await page.locator("main img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
  await page.screenshot({ path: info.outputPath("first-view.png") });
  await page.screenshot({ path: info.outputPath("page.png"), fullPage: true });
});

test("a collection opens and shows its products", async ({ page }, info) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Wedding Guest/ }).click();
  await expect(page).toHaveURL("/collections/wedding-guest");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Wedding Guest");
  await expect(page.getByRole("article")).toHaveCount(5);
  await page.waitForTimeout(600);
  await page.screenshot({ path: info.outputPath("page.png") });
});

test("an unknown collection shows the not-found page", async ({ page }) => {
  await page.goto("/collections/no-such-collection");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("We can't find that page");
});
