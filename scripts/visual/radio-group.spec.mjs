import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`RadioGroup preserves native single selection in all six ${mode} styles`, async ({
    page,
  }) => {
    await page.goto(`/iframe.html?id=components-radiogroup--${mode}&viewMode=story`);
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const groups = gallery.getByRole("radiogroup", { name: "Delivery method" });
    await expect(groups).toHaveCount(6);

    for (const group of await groups.all()) {
      const standard = group.getByRole("radio", { name: "Standard delivery" });
      await expect(standard).toBeChecked();
      await expect(standard).toHaveCSS("color-scheme", mode);
      await expect(group.getByRole("radio", { name: "Overnight delivery" })).toBeDisabled();
      await expect(group.getByRole("radio", { name: "Express delivery" })).not.toBeChecked();
    }

    await expect(gallery).toHaveScreenshot(`radio-group-${mode}.png`, { animations: "disabled" });
    await page.setViewportSize({ width: 320, height: 800 });
    await page.emulateMedia({ forcedColors: "active" });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);

    const first = groups.first();
    const standard = first.getByRole("radio", { name: "Standard delivery" });
    const express = first.getByRole("radio", { name: "Express delivery" });
    await standard.focus();
    await page.keyboard.press("ArrowDown");
    await expect(express).toBeFocused();
    await expect(express).toBeChecked();
    await expect(express).toHaveCSS("outline-style", "solid");
    await expect(standard).not.toBeChecked();
    const nextGroup = groups.nth(1).getByRole("radio", { name: "Standard delivery" });
    await expect(nextGroup).toBeChecked();
    await page.keyboard.press("Tab");
    await expect(nextGroup).toBeFocused();
  });
}

test("Storybook disables all RadioGroup items through its fieldset", async ({ page }) => {
  await page.goto("/?path=/story/components-radiogroup--light");
  const preview = page.frameLocator("#storybook-preview-iframe");
  const group = preview.getByRole("radiogroup", { name: "Delivery method" }).first();
  await page.getByRole("switch", { name: "disabled", exact: true }).focus();
  await page.keyboard.press("Space");
  await expect(group.getByRole("radio", { name: "Standard delivery" })).toBeDisabled();
  await expect(group.getByRole("radio", { name: "Express delivery" })).toBeDisabled();
});
