import { expect, test } from "@playwright/test";

test("renders home page with task summary", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: /Next\.js \+ Expo \+ Effect \+ Convex/i }),
  ).toBeVisible();
  await expect(page.getByText("Define shared Effect schemas")).toBeVisible();
});
