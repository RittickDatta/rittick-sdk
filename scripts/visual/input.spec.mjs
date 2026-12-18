import { expect, test } from "@playwright/test";

const styles = [
  "claymorphism",
  "neumorphism",
  "skeuomorphism",
  "glassmorphism",
  "cyberpunk",
  "neubrutalism",
];

for (const mode of ["light", "dark"]) {
  test(`Input renders and accepts native editing in all six ${mode} styles`, async ({ page }) => {
    await page.goto(`/iframe.html?id=components-input--${mode}&viewMode=story`);
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const names = gallery.getByRole("textbox", { name: "Display name" });
    const emails = gallery.getByRole("textbox", { name: "Work email" });
    await expect(names).toHaveCount(styles.length);
    for (const [index, name] of (await names.all()).entries()) {
      await expect(name).toHaveAttribute("data-rittick-visual-style", styles[index]);
      await expect(name).toHaveCSS("color-scheme", mode);
      await expect(name).toHaveAccessibleDescription("Shown on your profile.");
      await expect(emails.nth(index)).toHaveCSS("border-top-style", "dashed");
    }

    await expect(gallery).toHaveScreenshot(`input-${mode}.png`, { animations: "disabled" });
    await page.setViewportSize({ width: 320, height: 800 });
    await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);

    const name = names.first();
    await emails.first().focus();
    await page.keyboard.press("Shift+Tab");
    await expect(name).toBeFocused();
    await expect(name).toHaveCSS("outline-style", "solid");
    await expect(name).toHaveCSS("transition-duration", "0s");
    await page.keyboard.type("Ada");
    await expect(name).toHaveValue("Ada");
    await expect(names.nth(1)).toHaveValue("");
  });
}

test("Storybook Input controls preserve native read-only and disabled behavior", async ({
  page,
}) => {
  await page.goto("/?path=/story/components-input--light");
  const preview = page.frameLocator("#storybook-preview-iframe");
  const input = preview.getByRole("textbox", { name: "Display name" }).first();

  await page.getByRole("switch", { name: "readOnly", exact: true }).focus();
  await page.keyboard.press("Space");
  await expect(input).toHaveAttribute("readonly", "");
  await input.focus();
  await page.keyboard.type("Ada");
  await expect(input).toHaveValue("");

  await page.getByRole("switch", { name: "disabled", exact: true }).focus();
  await page.keyboard.press("Space");
  await expect(input).toBeDisabled();
});
