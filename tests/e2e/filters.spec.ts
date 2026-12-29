import { expect, type Page, test } from "@playwright/test";

test.skip(!process.env.SUPABASE_URL, "Needs the Supabase settings in .env.local");

const cards = (page: Page) => page.getByRole("article");
const names = (page: Page) => page.getByRole("article").getByRole("heading").allTextContents();
const prices = async (page: Page) =>
  (await page.locator("article p > span.font-semibold").allTextContents()).map((text) =>
    Number(text.replace(/\D/g, "")),
  );

/** On small screens the filters are inside a panel that has to be opened first. */
async function openFilters(page: Page, width: number) {
  if (width >= 1024) return page.getByRole("complementary", { name: "Filters" });
  await page.getByRole("button", { name: /^Filters/ }).click();
  return page.getByRole("dialog", { name: "Filters" });
}

test("ticking filters changes the address and the products", async ({ page }, info) => {
  const width = page.viewportSize()!.width;
  await page.goto("/products?department=women");
  await expect(cards(page)).toHaveCount(11);
  const panel = await openFilters(page, width);
  await panel.getByLabel("Dresses").check();
  await expect(page).toHaveURL(/category=Dresses/);
  await expect(page.locator('p[role="status"]')).toHaveText("2 products"); // behind the panel on phones
  await panel.getByLabel("Red", { exact: true }).check();
  await expect(page).toHaveURL(/colour=Red/);
  if (width < 1024) {
    await page.waitForTimeout(400);
    await page.screenshot({ path: info.outputPath("panel.png") });
    await panel.getByRole("button", { name: "Show 1 product" }).click();
    await expect(panel).toBeHidden();
  }
  await expect(cards(page)).toHaveCount(1);
  expect(await names(page)).toEqual(["Poppy Belted Dress"]);

  // Reloading keeps the choices, because they live in the address.
  await page.reload();
  await expect(cards(page)).toHaveCount(1);
  await page.screenshot({ path: info.outputPath("filtered.png") });

  await page.getByRole("link", { name: "Remove filter Red" }).click();
  await expect(cards(page)).toHaveCount(2);
  await page.getByRole("link", { name: "Clear all" }).click();
  await expect(cards(page)).toHaveCount(11);
  await expect(page).toHaveURL("/products?department=women");
});

test("sorting by price and discount", async ({ page }) => {
  await page.goto("/products");
  await expect(cards(page)).toHaveCount(20);
  await page.getByLabel("Sort by").selectOption("price-low");
  await expect(page).toHaveURL(/sort=price-low/);
  await expect.poll(async () => (await prices(page))[0]).toBe(699);
  const low = await prices(page);
  expect(low).toEqual([...low].sort((a, b) => a - b));

  await page.getByLabel("Sort by").selectOption("price-high");
  await expect.poll(async () => (await prices(page))[0]).toBe(6999);

  await page.goto("/products?sort=discount");
  const offers = (await page.getByText(/^\d+% off$/).allTextContents()).map((t) => parseInt(t, 10));
  expect(offers).toHaveLength(20);
  expect(offers).toEqual([...offers].sort((a, b) => b - a));
});

test("a size filter only shows products with that size in stock", async ({ page }) => {
  // The red dress is sold out in XS but available in M.
  await page.goto("/products?category=Dresses&colour=Red&size=XS");
  await expect(page.getByRole("heading", { name: "No matches" })).toBeVisible();
  await page.goto("/products?category=Dresses&colour=Red&size=M");
  await expect(cards(page)).toHaveCount(1);
});

test("price range and made-up values", async ({ page }) => {
  await page.goto("/products?price=under-1500");
  await expect.poll(async () => (await prices(page)).length).toBeGreaterThan(0);
  expect((await prices(page)).every((price) => price < 1500)).toBe(true);
  await page.goto("/products?colour=Invisible&price=abc&sort=xyz");
  await expect(cards(page)).toHaveCount(20);
});

test("searching as you type", async ({ page }, info) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Search" }).click();
  const box = page.getByRole("searchbox", { name: "Search products" });
  await expect(box).toBeFocused();
  await box.pressSequentially("red dres", { delay: 60 });
  await expect(page).toHaveURL(/q=red\+dres/);
  await expect(page.getByRole("heading", { name: "Poppy Belted Dress" })).toBeVisible();
  await expect(box).toBeFocused();
  await expect(box).toHaveValue("red dres");
  await page.screenshot({ path: info.outputPath("search.png") });

  await box.fill("zzzz");
  await box.press("Enter");
  await expect(page.getByRole("heading", { name: "No matches" })).toBeVisible();
  await box.fill("");
  await expect(cards(page)).toHaveCount(20);
});
