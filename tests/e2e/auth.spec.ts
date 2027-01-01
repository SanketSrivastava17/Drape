import { expect, type Page, test } from "@playwright/test";

const { E2E_EMAIL: email, E2E_PASSWORD: password } = process.env;

// Next.js keeps pages you have left in the background, so look only at what shows.
const field = (page: Page, label: string) => page.getByLabel(label).filter({ visible: true });
const press = (page: Page, name: string) => page.getByRole("button", { name }).click();

async function logIn(page: Page, typed = password!) {
  await field(page, "Email").fill(email!);
  await field(page, "Password").fill(typed);
  await press(page, "Log in");
}

test("account pages fit the screen and send strangers to login", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  for (const path of ["/login", "/signup", "/forgot-password"]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(field(page, "Email")).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
    await page.waitForTimeout(600); // let the page cross-fade finish
    await page.screenshot({ path: info.outputPath(`${path.slice(1)}.png`), fullPage: true });
  }

  await page.goto("/account");
  await expect(page).toHaveURL(/\/login\?next=%2Faccount$/);
  await page.goto("/reset-password");
  await expect(page).toHaveURL(/\/forgot-password\?expired=1$/);
  await expect(page.getByText("That link has expired")).toBeVisible();
  await page.goto("/auth/confirm?code=made-up");
  await expect(page).toHaveURL(/\/forgot-password\?expired=1$/);
  expect(errors).toEqual([]);
});

test("the form explains mistakes before anything is sent", async ({ page }) => {
  await page.goto("/signup");
  await press(page, "Create account");
  await expect(page.getByText("Enter your name")).toBeVisible();
  await expect(page.getByText("Enter a valid email address")).toBeVisible();
  await expect(page.getByText("Use at least 8 characters")).toBeVisible();
  await expect(field(page, "Your name")).toBeFocused();
});

test.describe("with the test account", () => {
  test.skip(!email || !password, "Set E2E_EMAIL and E2E_PASSWORD in .env.local");

  test("a wrong password is refused without saying which part was wrong", async ({ page }) => {
    await page.goto("/login");
    await logIn(page, "not-the-password");
    await expect(page.getByText("Email or password is incorrect.")).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
  });

  test("signing up twice with one email is refused", async ({ page }) => {
    await page.goto("/signup");
    await field(page, "Your name").fill("Someone Else");
    await field(page, "Email").fill(email!);
    await field(page, "Password").fill("another-password");
    await press(page, "Create account");
    await expect(page.getByText("An account with this email already exists")).toBeVisible();
  });

  test("log in, stay logged in, save the name, log out", async ({ page, context }, info) => {
    await page.goto("/account");
    await logIn(page);
    await expect(page).toHaveURL(/\/account$/);
    await expect(page.getByText(email!)).toBeVisible();

    const tokens = (await context.cookies()).filter((cookie) => cookie.name.startsWith("sb-"));
    expect(tokens.length).toBeGreaterThan(0);
    expect(tokens.every((cookie) => cookie.httpOnly)).toBe(true);

    await page.reload();
    await expect(field(page, "Your name")).toHaveValue("Test Shopper");
    await press(page, "Save name");
    await expect(page.getByText("Saved.")).toBeVisible();
    await page.waitForTimeout(600); // let the page cross-fade finish
    await page.screenshot({ path: info.outputPath("account.png"), fullPage: true });

    // The header icon is hidden on phones, where the menu has the link instead.
    if (info.project.name !== "375") {
      await expect(page.getByRole("link", { name: "Your account" })).toBeVisible();
    }

    await press(page, "Log out");
    await expect(page).toHaveURL(/\/$/);
    if (info.project.name !== "375") {
      await expect(page.getByRole("banner").getByRole("link", { name: "Log in" })).toBeVisible();
    }
    await page.goto("/account");
    await expect(page).toHaveURL(/\/login\?next=/);
  });

  test("an expired token is renewed without asking for the password", async ({ page, context }) => {
    // The session cookie is Base64 text, split in pieces when it is long.
    const read = async () => {
      const pieces = (await context.cookies())
        .filter((cookie) => cookie.name.includes("-auth-token"))
        .sort((a, b) => a.name.localeCompare(b.name));
      const text = pieces.map((piece) => piece.value).join("").replace("base64-", "");
      return { pieces, session: JSON.parse(Buffer.from(text, "base64url").toString()) };
    };
    await page.goto("/login");
    await logIn(page);
    await expect(page.getByText(email!)).toBeVisible();

    const { pieces, session } = await read();
    const expired = JSON.stringify({ ...session, expires_at: 1 });
    const value = `base64-${Buffer.from(expired).toString("base64url")}`;
    const name = pieces[0].name.replace(/\.\d+$/, "");
    await context.clearCookies();
    await context.addCookies(
      (value.match(/.{1,3180}/g) ?? []).map((part, index, all) => ({
        ...pieces[0],
        name: all.length > 1 ? `${name}.${index}` : name,
        value: part,
      })),
    );

    await page.reload();
    await expect(page.getByText(email!)).toBeVisible();
    const renewed = (await read()).session;
    expect(renewed.expires_at * 1000).toBeGreaterThan(Date.now());
    expect(renewed.refresh_token).not.toBe(session.refresh_token);
  });

  test("a login link cannot send you to another site", async ({ page }) => {
    await page.goto("/login?next=https://example.com");
    await logIn(page);
    await expect(page).toHaveURL(/localhost:\d+\/account$/);
  });

  test("typed passwords are forgotten when you leave the page", async ({ page }) => {
    await page.goto("/login");
    await field(page, "Password").fill("half-typed");
    await page.getByRole("link", { name: "Create an account" }).click();
    await expect(page).toHaveURL(/\/signup/);
    await page.goBack();
    await expect(field(page, "Password")).toHaveValue("");
  });
});
