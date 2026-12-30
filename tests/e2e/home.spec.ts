import { expect, test } from "@playwright/test";

test("home lists the seeded products with prices", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("JuBri");

  const legging = page
    .getByRole("listitem")
    .filter({ has: page.getByRole("heading", { name: "Legging Exemplo", exact: true }) });
  await expect(legging).toContainText("129,90");

  const soldOut = page.getByRole("listitem").filter({ hasText: "Camiseta Dry Exemplo" });
  await expect(soldOut).toContainText("Esgotado");
});
