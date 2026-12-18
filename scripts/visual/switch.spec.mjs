import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`Switch preserves accessible state across six ${mode} styles`, async ({ page }) => {
    await page.goto(`/iframe.html?id=components-switch--${mode}&viewMode=story`);
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const email = gallery.getByRole("switch", { name: "Email alerts" });
    const push = gallery.getByRole("switch", { name: "Push alerts" });
    await expect(email).toHaveCount(6);
    for (const [index, toggle] of (await email.all()).entries()) {
      await expect(toggle).toBeChecked();
      await expect(push.nth(index)).not.toBeChecked();
      await expect(gallery.getByRole("switch", { name: "SMS alerts" }).nth(index)).toBeDisabled();
    }
    await expect(gallery).toHaveScreenshot(`switch-${mode}.png`, { animations: "disabled" });
    await page.setViewportSize({ width: 320, height: 800 });
    await page.emulateMedia({ forcedColors: "active" });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);
    await email.first().focus();
    await page.keyboard.press("Tab");
    await expect(push.first()).toBeFocused();
    const track = gallery.locator("[data-rittick-switch-track]").nth(1);
    await expect(track).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Space");
    await expect(push.first()).toBeChecked();
    await expect(track).toHaveCSS("justify-content", "end");
    await expect(push.nth(1)).not.toBeChecked();
  });
}
