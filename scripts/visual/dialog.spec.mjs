import AxeBuilder from "@axe-core/playwright";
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
  test(`Dialog traps focus and restores it in six ${mode} styles`, async ({
    page,
    browserName,
  }) => {
    await page.setViewportSize({ width: 320, height: 480 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/iframe.html?id=components-dialog--${mode}&viewMode=story`);
    const triggers = page.getByRole("button", { name: "Review changes" });
    await expect(triggers).toHaveCount(styles.length);
    for (const [index, style] of styles.entries()) {
      const trigger = triggers.nth(index);
      await trigger.press("Enter");
      const dialog = page.getByRole("dialog", { name: "Review changes" });
      const cancel = dialog.getByRole("button", { name: "Cancel" });
      const done = dialog.getByRole("button", { name: "Done" });
      await expect(dialog).toHaveAccessibleDescription("Your updates are ready to submit.");
      await expect(dialog).toHaveAttribute("data-rittick-visual-style", style);
      await expect(dialog).toHaveAttribute("data-rittick-color-mode", mode);
      await expect(dialog).toHaveCSS("width", "288px");
      await expect(dialog).toHaveCSS("animation-name", "none");
      await expect(cancel).toBeFocused();
      const { violations } = await new AxeBuilder({ page })
        .include("[data-rittick-dialog-content]")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(violations).toEqual([]);
      if (process.platform === "win32" && browserName === "chromium") {
        await expect(dialog).toHaveScreenshot(`dialog-${mode}-${style}.png`);
      }
      await page.keyboard.press("Shift+Tab");
      await expect(done).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(cancel).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(trigger).toBeFocused();
    }
  });
}

test("Dialog dismisses from the backdrop and retains a visible border in forced colors", async ({
  page,
}) => {
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/iframe.html?id=components-dialog--light&viewMode=story");
  const trigger = page.getByRole("button", { name: "Review changes" }).first();
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Review changes" });
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveCSS("border-top-style", "solid");
  await page.mouse.click(5, 5);
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});
