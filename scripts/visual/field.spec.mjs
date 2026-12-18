import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`Field associations and error treatment across six ${mode} styles`, async ({ page }) => {
    await page.goto(`/iframe.html?id=components-field-and-fieldset--${mode}&viewMode=story`);
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const groups = gallery.getByRole("group", { name: "Contact details" });
    await expect(groups).toHaveCount(6);

    for (const group of await groups.all()) {
      const email = group.getByRole("textbox", { name: "Email address" });
      await expect(email).toHaveAccessibleDescription(
        "Use your work email. Enter a valid email address.",
      );
      await expect(email).toHaveAttribute("aria-invalid", "true");
      await expect(email).toHaveAttribute("required", "");
      await expect(group.getByRole("combobox", { name: "Contact method" })).toHaveValue("Email");
      await expect(group.getByText("Enter a valid email address.")).toHaveCSS(
        "color",
        mode === "light" ? "rgb(185, 28, 28)" : "rgb(252, 165, 165)",
      );
    }

    await expect(gallery).toHaveScreenshot(`field-${mode}.png`, { animations: "disabled" });
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);

    const group = groups.first();
    const email = group.getByRole("textbox", { name: "Email address" });
    await group.locator("label").filter({ hasText: "Email address" }).click();
    await expect(email).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(group.getByRole("combobox", { name: "Contact method" })).toBeFocused();
  });
}

test("Storybook controls update field errors and native group disabling", async ({ page }) => {
  await page.goto("/?path=/story/components-field-and-fieldset--light");
  const preview = page.frameLocator("#storybook-preview-iframe");
  const email = preview.getByRole("textbox", { name: "Email address" }).first();
  await page.getByRole("switch", { name: "showError", exact: true }).focus();
  await page.keyboard.press("Space");
  await expect(email).toHaveAccessibleDescription("Use your work email.");
  await expect(email).not.toHaveAttribute("aria-invalid", "true");
  await page.getByRole("switch", { name: "disabled", exact: true }).focus();
  await page.keyboard.press("Space");
  await expect(email).toBeDisabled();
  await expect(preview.getByRole("combobox", { name: "Contact method" }).first()).toBeDisabled();
});
