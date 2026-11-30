import { test, expect } from "@playwright/test";

test("search returns products containing pliers", async ({ page }) => {
  await page.goto("https://practicesoftwaretesting.com/");

  const searchInput = page.getByRole("textbox", {
    name: "Search",
  });

  await searchInput.fill("pliers");

  await page.getByRole("button", { name: "Search" }).click();

  const productNames = page.locator('[data-test="product-name"]');

  // Wait until the complete displayed result list contains only matching products.
  await expect
    .poll(async () => {
      const names = await productNames.allTextContents();

      return (
        names.length > 0 &&
        names.every((name) => name.toLowerCase().includes("pliers"))
      );
    })
    .toBe(true);

  const names = (await productNames.allTextContents()).map((name) =>
    name.trim(),
  );

  console.log("Products found:", names);

  expect(names.length).toBeGreaterThan(0);

  for (const name of names) {
    expect(name.toLowerCase()).toContain("pliers");
  }
});
