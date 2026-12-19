import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`Alert preserves tones and reflows in six ${mode} styles`, async ({ page }) => {
    await page.goto(`/iframe.html?id=components-alert--${mode}&viewMode=story`);
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const info = gallery.locator('[data-rittick-alert="info"]');
    const success = gallery.locator('[data-rittick-alert="success"]');
    const warning = gallery.locator('[data-rittick-alert="warning"]');
    const danger = gallery.locator('[data-rittick-alert="danger"]');
    for (const alerts of [info, success, warning, danger]) {
      await expect(alerts).toHaveCount(6);
      await expect(alerts.first()).toHaveCSS("border-inline-start-width", "4px");
    }
    expect(
      await info.evaluateAll(
        (items) =>
          new Set(items.map((item) => item.getAttribute("data-rittick-visual-style"))).size,
      ),
    ).toBe(6);
    expect(
      await gallery.evaluate(
        (element) =>
          new Set(
            [...element.querySelectorAll("[data-rittick-alert]")].map(
              (item) => globalThis.getComputedStyle(item).borderInlineStartColor,
            ),
          ).size,
      ),
    ).toBe(4);
    await page.setViewportSize({ width: 320, height: 800 });
    await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
    await expect(danger.last()).toBeVisible();
    await expect(danger.last()).toHaveCSS("border-inline-start-style", "solid");
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);
  });
}
