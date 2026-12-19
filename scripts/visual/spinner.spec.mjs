import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`Spinner sizes and motion work in six ${mode} styles`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(`/iframe.html?id=components-spinner--${mode}&viewMode=story`);
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const statuses = gallery.getByRole("status", { name: "Loading results" });
    await expect(statuses).toHaveCount(6);
    expect(
      await statuses.evaluateAll(
        (items) =>
          new Set(items.map((item) => item.getAttribute("data-rittick-visual-style"))).size,
      ),
    ).toBe(6);
    for (const [size, width] of [
      ["sm", "16px"],
      ["md", "24px"],
      ["lg", "32px"],
    ]) {
      const icons = gallery.locator(`[data-rittick-spinner="${size}"]`);
      await expect(icons).toHaveCount(6);
      await expect(icons.first()).toHaveCSS("width", width);
    }
    await expect(statuses.first()).toHaveCSS("animation-duration", "0.8s");

    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(statuses.first()).toHaveCSS("animation-duration", "0s");
    await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
    await expect(statuses.last()).toBeVisible();
    await expect(statuses.last()).toHaveCSS("border-inline-end-color", "rgba(0, 0, 0, 0)");
  });
}
