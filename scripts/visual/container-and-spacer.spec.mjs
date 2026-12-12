import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`responsive containers and spacers across six ${mode} styles`, async ({ page }) => {
    await page.goto(`/iframe.html?id=components-container-and-spacer--${mode}&viewMode=story`);
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const sections = gallery.getByRole("region", { name: "Subscription details" });
    await expect(sections).toHaveCount(6);
    for (const section of await sections.all()) {
      await expect(section).toHaveCSS("padding-inline-start", "32px");
      await expect(section.locator('[data-rittick-spacer="fixed"]')).toHaveCSS("height", "12px");
      const flexible = section.locator('[data-rittick-spacer="flexible"]');
      await expect(flexible).toHaveAttribute("aria-hidden", "true");
      expect((await flexible.boundingBox()).width).toBeGreaterThan(0);
    }

    await expect(gallery).toHaveScreenshot(`container-and-spacer-${mode}.png`, {
      animations: "disabled",
    });
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);
    await expect(sections.first()).toHaveCSS("padding-inline-start", "16px");
  });
}

test("Container gutters and fixed Spacer size respond to Storybook controls", async ({ page }) => {
  await page.goto("/?path=/story/components-container-and-spacer--light");
  const preview = page.frameLocator("#storybook-preview-iframe");
  const section = preview.getByRole("region", { name: "Subscription details" }).first();
  await expect(section.locator('[data-rittick-spacer="fixed"]')).toHaveCSS("height", "12px");
  await page.getByRole("switch", { name: "gutters", exact: true }).focus();
  await page.keyboard.press("Space");
  await expect(section).toHaveCSS("padding-inline-start", "0px");
  const size = page
    .getByRole("row")
    .filter({ has: page.getByRole("cell", { name: "spacerSize", exact: true }) })
    .getByRole("slider");
  await size.focus();
  await page.keyboard.press("End");
  await expect(section.locator('[data-rittick-spacer="fixed"]')).toHaveCSS("height", "48px");
});
