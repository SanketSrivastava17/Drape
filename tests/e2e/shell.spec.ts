import { expect, test } from "@playwright/test";

for (const path of ["/", "/design", "/no-such-page"]) {
  test(`${path} fits the screen and has no errors`, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
    await page.screenshot({ path: info.outputPath("page.png"), fullPage: true });
  });
}

test("mobile menu opens, closes with Escape, and follows links", async ({ page }, info) => {
  test.skip(info.project.name !== "375", "The menu button only shows on phones");
  await page.goto("/design");
  const trigger = page.getByRole("button", { name: "Open menu" });
  await trigger.click();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu).toBeVisible();
  await page.waitForTimeout(400);
  await page.screenshot({ path: info.outputPath("menu.png") });
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await menu.getByRole("link", { name: "Women" }).click();
  await expect(page).toHaveURL(/department=women/);
  await expect(menu).toBeHidden();
});
