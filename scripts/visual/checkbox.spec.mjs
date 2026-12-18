import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`Checkbox and CheckboxGroup preserve native states in all six ${mode} styles`, async ({
    page,
  }) => {
    await page.goto(
      `/iframe.html?id=components-checkbox-and-checkboxgroup--${mode}&viewMode=story`,
    );
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const groups = gallery.getByRole("group", { name: "Notifications" });
    await expect(groups).toHaveCount(6);

    for (const group of await groups.all()) {
      await expect(group.getByRole("checkbox", { name: "Select all" })).toHaveJSProperty(
        "indeterminate",
        true,
      );
      const releases = group.getByRole("checkbox", { name: "Release updates" });
      await expect(releases).toBeChecked();
      await expect(releases).toHaveAttribute("name", "notifications");
      await expect(releases).toHaveCSS("color-scheme", mode);
      await expect(group.getByRole("checkbox", { name: "Maintenance alerts" })).not.toBeChecked();
      await expect(group.getByRole("checkbox", { name: "Billing alerts" })).toBeDisabled();
    }

    await expect(gallery).toHaveScreenshot(`checkbox-${mode}.png`, { animations: "disabled" });
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);

    const group = groups.first();
    const selectAll = group.getByRole("checkbox", { name: "Select all" });
    const releases = group.getByRole("checkbox", { name: "Release updates" });
    const maintenance = group.getByRole("checkbox", { name: "Maintenance alerts" });
    await page.emulateMedia({ forcedColors: "active" });
    await releases.focus();
    await page.keyboard.press("Shift+Tab");
    await expect(selectAll).toBeFocused();
    await expect(selectAll).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Space");
    await expect(selectAll).toBeChecked();
    await expect(selectAll).toHaveJSProperty("indeterminate", false);
    await expect(maintenance).toBeChecked();

    await page.keyboard.press("Tab");
    await expect(releases).toBeFocused();
    await page.keyboard.press("Space");
    await expect(releases).not.toBeChecked();
    await expect(selectAll).toHaveAttribute("aria-checked", "mixed");
    await expect(
      groups.nth(1).getByRole("checkbox", { name: "Maintenance alerts" }),
    ).not.toBeChecked();
  });
}

test("Storybook can disable a complete CheckboxGroup through its fieldset", async ({ page }) => {
  await page.goto("/?path=/story/components-checkbox-and-checkboxgroup--light");
  const preview = page.frameLocator("#storybook-preview-iframe");
  await page.getByRole("switch", { name: "disabled", exact: true }).focus();
  await page.keyboard.press("Space");
  await expect(preview.getByRole("checkbox", { name: "Select all" }).first()).toBeDisabled();
  await expect(preview.getByRole("checkbox", { name: "Release updates" }).first()).toBeDisabled();
});
