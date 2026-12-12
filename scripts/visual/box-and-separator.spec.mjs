import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`boxes and semantic separators across six ${mode} styles`, async ({ page }) => {
    await page.goto(`/iframe.html?id=components-box-and-separator--${mode}&viewMode=story`);
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const sections = gallery.getByRole("region", { name: "Storage summary" });
    await expect(sections).toHaveCount(6);

    for (const section of await sections.all()) {
      const separator = section.getByRole("separator");
      const decorative = section.locator('hr[aria-hidden="true"]');
      await expect(section).toHaveCSS("padding", "8px");
      await expect(separator).toHaveCSS("border-block-start-width", "1px");
      await expect(decorative).toHaveCSS("border-inline-start-width", "1px");
      expect((await decorative.boundingBox()).height).toBeGreaterThanOrEqual(16);
    }

    await expect(gallery).toHaveScreenshot(`box-and-separator-${mode}.png`, {
      animations: "disabled",
    });
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);
    expect((await sections.first().boundingBox()).x).toBe((await sections.last().boundingBox()).x);
  });
}
