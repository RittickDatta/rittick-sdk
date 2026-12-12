import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`Card compositions across six ${mode} styles`, async ({ page }) => {
    await page.goto(`/iframe.html?id=components-card--${mode}&viewMode=story`);
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const cards = gallery.getByRole("region", { name: "Workspace plan" });
    await expect(cards).toHaveCount(6);
    const appearances = await cards.evaluateAll((elements) =>
      elements.map((element) => {
        const css = globalThis.getComputedStyle(element);
        return [css.borderRadius, css.boxShadow, css.backgroundImage, css.backdropFilter].join("|");
      }),
    );
    expect(new Set(appearances).size).toBe(6);
    for (const card of await cards.all()) {
      await expect(card.getByRole("heading", { level: 3 })).toHaveText("Workspace plan");
      await expect(card.getByRole("button", { name: "Manage" })).toBeVisible();
    }
    await expect(gallery).toHaveScreenshot(`card-${mode}.png`, { animations: "disabled" });
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);
    await page.emulateMedia({ forcedColors: "active" });
    await expect(cards.nth(3)).toHaveCSS("backdrop-filter", "none");
  });
}

test("Storybook Card controls update title, description, and optional footer", async ({ page }) => {
  await page.goto("/?path=/story/components-card--light");
  const preview = page.frameLocator("#storybook-preview-iframe");
  await page.locator("#control-title").fill("Billing plan");
  const card = preview.getByRole("region", { name: "Billing plan" }).first();
  await expect(card.getByRole("heading", { level: 3 })).toHaveText("Billing plan");
  await page.locator("#control-description").fill("Annual subscription");
  await expect(card.getByText("Annual subscription")).toBeVisible();
  await page.getByRole("switch", { name: "showFooter", exact: true }).focus();
  await page.keyboard.press("Space");
  await expect(card.getByRole("button", { name: "Manage" })).toHaveCount(0);
  await expect(card.getByText("8 seats in use")).toBeVisible();
});
