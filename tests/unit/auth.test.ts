import { describe, expect, it } from "vitest";
import { safeNextPath } from "../../src/features/auth/safe-next";
import { loginSchema, signupSchema } from "../../src/features/auth/schemas";

describe("safeNextPath", () => {
  it("keeps addresses inside the site", () => {
    expect(safeNextPath("/products?department=men")).toBe("/products?department=men");
  });

  it("refuses anything that leads to another site", () => {
    for (const bad of [
      "https://evil.example",
      "//evil.example",
      "/\\evil.example",
      "/\t/evil.example",
      "/..//evil.example",
      "javascript:alert(1)",
      "products",
      undefined,
      ["/a", "/b"],
    ]) {
      expect(safeNextPath(bad), String(bad)).toBe("/account");
    }
  });
});

describe("sign-up and login rules", () => {
  it("tidies the email and name", () => {
    const result = signupSchema.parse({
      fullName: "  Asha Rao ",
      email: " Asha@Example.COM ",
      password: "long enough",
    });
    expect(result).toMatchObject({ fullName: "Asha Rao", email: "asha@example.com" });
  });

  it("needs a name, a real email and 8 characters", () => {
    const result = signupSchema.safeParse({ fullName: " ", email: "asha", password: "short" });
    expect(result.error?.issues.map((issue) => issue.path[0])).toEqual([
      "fullName",
      "email",
      "password",
    ]);
  });

  it("does not apply the new-password rule at login", () => {
    expect(loginSchema.safeParse({ email: "a@b.co", password: "x" }).success).toBe(true);
  });
});
