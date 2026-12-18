import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`Select preserves native choices and validation in six ${mode} styles`, async ({ page }) => {
    await page.goto(`/iframe.html?id=components-select--${mode}&viewMode=story`);
    const select = page.getByRole("combobox", { name: "Delivery" });
    await expect(select).toHaveCount(6);
    for (const control of await select.all()) {
      await expect(control).toHaveCSS("color-scheme", mode);
      await expect(control).toHaveAccessibleDescription("Choose a delivery method.");
      await expect(control.locator('option[value="overnight"]')).toBeDisabled();
    }
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);
    await expect(select.first()).toHaveJSProperty("willValidate", true);
    expect(await select.first().evaluate((control) => control.validity.valueMissing)).toBe(true);
    await select.first().selectOption("express");
    await expect(select.first()).toHaveValue("express");
    expect(await select.first().evaluate((control) => control.validity.valid)).toBe(true);
    await expect(select.nth(1)).toHaveValue("");
  });
}
