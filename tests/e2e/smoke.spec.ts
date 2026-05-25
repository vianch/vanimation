import { expect, test } from "@playwright/test";

test.describe("vanimation smoke flow", () => {
  test("load demo → click frames → CSS export hits clipboard", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/");

    await page.getByRole("button", { name: /load demo/i }).click();

    const cells = page.locator("button[data-frame-index]");
    await expect(cells.first()).toBeVisible();
    await cells.nth(0).click();
    await cells.nth(1).click();
    await cells.nth(2).click();
    await cells.nth(3).click();

    await page.getByRole("button", { name: /css snippet/i }).click();

    const clipboardText = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboardText).toContain("@keyframes sprite-");
    expect(clipboardText).toContain("image-rendering: pixelated");
  });
});
