import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`flex alignment and responsive grid tracks across six ${mode} styles`, async ({ page }) => {
    await page.goto(`/iframe.html?id=components-flex-and-grid--${mode}&viewMode=story`);
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const panels = gallery.getByRole("article");
    await expect(panels).toHaveCount(6);

    for (const panel of await panels.all()) {
      const flex = panel.locator("header");
      const grid = panel.getByRole("region", { name: "Project metrics" });
      await expect(flex).toHaveCSS("display", "flex");
      await expect(flex).toHaveCSS("justify-content", "space-between");
      await expect(grid).toHaveCSS("display", "grid");
      await expect(grid).toHaveCSS("gap", "8px");
      expect(
        await grid.evaluate(
          (element) => globalThis.getComputedStyle(element).gridTemplateColumns.split(" ").length,
        ),
      ).toBe(2);
    }

    await expect(gallery).toHaveScreenshot(`flex-and-grid-${mode}.png`, { animations: "disabled" });
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);
    for (const grid of await gallery.getByRole("region", { name: "Project metrics" }).all()) {
      expect(
        await grid.evaluate(
          (element) => globalThis.getComputedStyle(element).gridTemplateColumns.split(" ").length,
        ),
      ).toBe(1);
    }
  });
}
