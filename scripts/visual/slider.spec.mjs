import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`Sliders keep native keyboard bounds across six ${mode} styles`, async ({ page }) => {
    await page.goto(`/iframe.html?id=components-slider-and-rangeslider--${mode}&viewMode=story`);
    const volume = page.getByRole("slider", { name: "Volume" });
    const groups = page.getByRole("group", { name: "Price range" });
    await expect(volume).toHaveCount(6);
    await expect(groups).toHaveCount(6);
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);
    await page.emulateMedia({ forcedColors: "active" });
    const lower = groups.first().getByRole("slider", { name: "From" });
    const upper = groups.first().getByRole("slider", { name: "To" });
    await volume.first().focus();
    await page.keyboard.press("ArrowRight");
    await expect(volume.first()).toHaveValue("6");
    await page.keyboard.press("Tab");
    await expect(lower).toBeFocused();
    await expect(lower).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("End");
    await expect(lower).toHaveValue("8");
    await expect(upper).toHaveValue("8");
    await expect(upper).toHaveAttribute("min", "8");
    await page.keyboard.press("Tab");
    await expect(upper).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect(upper).toHaveValue("9");
    await expect(groups.nth(1).getByRole("slider", { name: "From" })).toHaveValue("2");
  });
}
