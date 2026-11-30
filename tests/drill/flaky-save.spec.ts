import { test, expect } from "@playwright/test";
import { join } from "path";
import { pathToFileURL } from "url";

test("save button displays confirmation", async ({ page }) => {
  const filePath = join(__dirname, "index.html");

  await page.goto(pathToFileURL(filePath).href);

  await page.locator("#save").click();

  const statusMessage = page.locator("#status");

  // Wait until the confirmation message appears
  await expect(statusMessage).toHaveText("Saved");
});
