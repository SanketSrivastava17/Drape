import { expect, test } from "@playwright/test";

test.skip(!process.env.SUPABASE_URL, "Needs the Supabase settings in .env.local");

test("a card opens its product, and the photo grows into place", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  // These header links point to pages built in later steps, so "not found" is expected.
  const notBuilt = ["/try-on", "/wishlist", "/login", "/cart", "/orders", "/my-model"];
  page.on("response", (response) => {
    const { pathname } = new URL(response.url());
    if (response.status() >= 400 && !notBuilt.includes(pathname)) errors.push(pathname);
  });
  await page.goto("/products");
  await page.waitForLoadState("networkidle");
  await page.getByRole("link", { name: "Poppy Belted Dress" }).click();
  // While the pages change, the browser should be animating this product's photo.
  await page.waitForFunction(
    () =>
      document
        .getAnimations()
        .some((a) => (a.effect as KeyframeEffect).pseudoElement?.includes("product-poppy-belted-dress")),
    undefined,
    { timeout: 3000 },
  );
  await expect(page).toHaveURL("/products/poppy-belted-dress");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Poppy Belted Dress");
  await expect(page.getByRole("list", { name: "Product photos" }).getByRole("img")).toHaveCount(2);
  await expect(page.getByRole("article")).toHaveCount(4);
  await expect(page.getByRole("article").getByRole("heading").first()).toHaveText("Rose Vine Wrap Dress");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
  await page.waitForTimeout(600);
  await page.screenshot({ path: info.outputPath("page.png") });
  await page.screenshot({ path: info.outputPath("full.png"), fullPage: true });
});

test("choosing a size, and sold-out sizes", async ({ page }) => {
  await page.goto("/products/poppy-belted-dress");
  await expect(page.getByRole("radio", { name: "XS sold out" })).toBeDisabled();
  await expect(page.getByRole("status")).toHaveText("Choose a size");
  await page.getByText("M", { exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("Size M selected");
  // Keyboard users move between sizes with the arrow keys.
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "L", exact: true })).toBeChecked();
  await expect(page.getByRole("status")).toHaveText("Size L selected. Only 3 left.");
  await expect(page.getByRole("button", { name: "Add to bag" })).toBeDisabled();
});

test("the size guide opens and closes", async ({ page }, info) => {
  await page.goto("/products/poppy-belted-dress");
  await page.getByRole("button", { name: "Size guide" }).click();
  const guide = page.getByRole("dialog", { name: "Size guide" });
  await expect(guide.getByRole("row")).toHaveCount(6);
  await expect(guide.getByRole("columnheader")).toHaveText(["Size", "Chest", "Waist", "Hips"]);
  await page.waitForTimeout(400);
  await page.screenshot({ path: info.outputPath("guide.png") });
  await page.keyboard.press("Escape");
  await expect(guide).toBeHidden();
});

test("a free-size saree needs no size guide", async ({ page }) => {
  await page.goto("/products/plum-zari-silk-saree");
  await expect(page.getByRole("radio", { name: "Free size" })).toBeChecked();
  await expect(page.getByRole("button", { name: "Size guide" })).toHaveCount(0);
});

test("the hero opens its product", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "View Marigold Embroidered Kaftan" }).click();
  await expect(page).toHaveURL("/products/marigold-embroidered-kaftan");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Marigold Embroidered Kaftan");
});

test("a made-up product shows the not-found page", async ({ page }) => {
  await page.goto("/products/no-such-thing");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("We can't find that page");
});
