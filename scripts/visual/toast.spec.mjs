import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`Toast styles and accessibility in ${mode} mode`, async ({ page, browserName }) => {
    await page.setViewportSize({ width: 1080, height: 850 });
    await page.goto(`/iframe.html?id=components-toast--${mode}&viewMode=story`);
    const toasts = page.locator("[data-rittick-toast]");
    await expect(toasts).toHaveCount(6);
    const { violations } = await new AxeBuilder({ page })
      .include("[data-rittick-toaster]")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations).toEqual([]);
    if (process.platform === "win32" && browserName === "chromium") {
      await expect(page.getByRole("region", { name: "Visual style showcase" })).toHaveScreenshot(
        `toast-${mode}.png`,
      );
    }
  });
}

test("Toast announces without moving focus and supports keyboard dismissal and action", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 600 });
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await page.goto("/iframe.html?id=components-toast--interactive&viewMode=story");
  const save = page.getByRole("button", { name: "Save draft" });
  const region = page.getByRole("region", { name: "Notifications (F8)" });
  await save.focus();
  await page.keyboard.press("Enter");
  await expect(save).toBeFocused();
  await expect(
    page.locator('[aria-live="assertive"]').filter({ hasText: "Draft saved" }),
  ).toBeAttached();
  await expect(region.getByText("Draft saved")).toBeVisible();
  const viewport = page.locator("[data-rittick-toaster]");
  const bounds = await viewport.boundingBox();
  expect(bounds.x).toBeGreaterThanOrEqual(0);
  expect(bounds.x + bounds.width).toBeLessThanOrEqual(320);
  await page.keyboard.press("F8");
  await expect(viewport).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(region.getByRole("listitem")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(region.getByRole("button", { name: "Undo" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(region.getByText("Draft saved")).toBeHidden();
  await save.click();
  await region.getByRole("button", { name: "Undo" }).click();
  await expect(page.getByText("Save undone")).toBeVisible();
  await expect(region.getByText("Draft saved")).toBeHidden();
});
