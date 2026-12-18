import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`Combobox and MultiSelect support selection in six ${mode} styles`, async ({ page }) => {
    await page.goto(`/iframe.html?id=components-combobox-and-multiselect--${mode}&viewMode=story`);
    const combos = page.getByRole("combobox", { name: "Preferred language" });
    const lists = page.getByRole("listbox", { name: "Additional languages" });
    await expect(combos).toHaveCount(6);
    await expect(lists).toHaveCount(6);
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);

    const combo = combos.first();
    await combo.fill("spa");
    await expect(page.getByRole("listbox", { name: "Options" }).getByRole("option")).toHaveText(
      "Spanish",
    );
    await combo.press("ArrowDown");
    await combo.press("Enter");
    await expect(combo).toHaveValue("Spanish");
    await expect(combo).toBeFocused();
    await expect(combo).toHaveCSS("color-scheme", mode);
    await expect(combos.nth(1)).toHaveValue("");

    await lists.first().selectOption(["en", "es"]);
    await expect(lists.first()).toHaveValues(["en", "es"]);
    await expect(lists.first().getByRole("option", { name: "French" })).toBeDisabled();
  });
}
