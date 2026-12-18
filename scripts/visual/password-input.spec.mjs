import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`PasswordInput masks values across six ${mode} styles and toggles by keyboard`, async ({
    page,
  }) => {
    await page.goto(`/iframe.html?id=components-passwordinput--${mode}&viewMode=story`);
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const inputs = gallery.getByLabel("Password (required)", { exact: true });
    const toggles = gallery.getByRole("button", { name: "Show password" });
    await expect(inputs).toHaveCount(6);
    await expect(toggles).toHaveCount(6);
    for (const [index, input] of (await inputs.all()).entries()) {
      await expect(input).toHaveAttribute("type", "password");
      await expect(input).toHaveAccessibleName("Password");
      await expect(input).toHaveCSS("color-scheme", mode);
      await expect(toggles.nth(index)).toHaveAttribute(
        "aria-controls",
        await input.getAttribute("id"),
      );
    }

    await expect(gallery).toHaveScreenshot(`password-input-${mode}.png`, {
      animations: "disabled",
    });

    await page.setViewportSize({ width: 320, height: 800 });
    await page.emulateMedia({ forcedColors: "active" });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);
    const input = inputs.first();
    await input.focus();
    await page.keyboard.press("Tab");
    await expect(toggles.first()).toBeFocused();
    await expect(toggles.first()).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Space");
    const hide = gallery.getByRole("button", { name: "Hide password" });
    await expect(hide).toBeFocused();
    await expect(input).toHaveAttribute("type", "text");
    await expect(input).toHaveValue("example-only");
    await expect(inputs.nth(1)).toHaveAttribute("type", "password");
    await page.keyboard.press("Enter");
    await expect(input).toHaveAttribute("type", "password");
    await expect(input).toHaveValue("example-only");
  });
}

test("Storybook PasswordInput disabled control disables the field and toggle", async ({ page }) => {
  await page.goto("/?path=/story/components-passwordinput--light");
  const preview = page.frameLocator("#storybook-preview-iframe");
  await page.getByRole("switch", { name: "disabled", exact: true }).focus();
  await page.keyboard.press("Space");
  await expect(preview.getByLabel("Password (required)", { exact: true }).first()).toBeDisabled();
  await expect(preview.getByRole("button", { name: "Show password" }).first()).toBeDisabled();
});
