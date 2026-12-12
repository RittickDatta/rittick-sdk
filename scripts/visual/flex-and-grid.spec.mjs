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

test("Storybook controls change Flex direction and Grid columns independently", async ({
  page,
}) => {
  await page.goto("/?path=/story/components-flex-and-grid--light");
  const preview = page.frameLocator("#storybook-preview-iframe");
  const panel = preview.getByRole("article").first();
  const flex = panel.locator("header");
  const grid = panel.getByRole("region", { name: "Project metrics" });

  await expect(flex).toHaveCSS("flex-direction", "row");
  await expect(grid).toHaveCSS("grid-template-columns", /^\S+ \S+$/u);

  await page.locator('input[name="control-direction"][value="column"]').check();
  await expect(flex).toHaveCSS("flex-direction", "column");
  await expect(grid).toHaveCSS("grid-template-columns", /^\S+ \S+$/u);

  const columns = page.getByRole("row").filter({ hasText: "Grid columns" }).getByRole("combobox");
  await columns.selectOption({ label: "one" });
  await expect(grid).toHaveCSS("grid-template-columns", /^\S+$/u);
  await expect(flex).toHaveCSS("flex-direction", "column");
});
