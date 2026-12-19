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

async function checkAccessibility(page, selector) {
  const { violations } = await new AxeBuilder({ page })
    .include(selector)
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(violations).toEqual([]);
}

for (const mode of ["light", "dark"]) {
  for (const style of styles) {
    test(`feedback and overlay composition in ${mode} ${style}`, async ({ page, browserName }) => {
      await page.setViewportSize({ width: 320, height: 800 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(
        `/iframe.html?id=examples-feedback-and-overlay--retry-save&viewMode=story&args=colorMode:${mode};visualStyle:${style}`,
      );

      const review = page.getByRole("button", { name: "Review draft" });
      const dialog = page.getByRole("dialog", { name: "Review release notes" });
      const summary = dialog.getByRole("tab", { name: "Summary" });
      const visibility = dialog.getByRole("tab", { name: "Visibility" });
      const pending = page.getByRole("status").filter({ hasText: "Saving draft" });
      const spinner = pending.locator("[data-rittick-spinner]");
      const error = page.getByRole("alert");
      const toast = page.locator('[data-rittick-toast="success"]');

      await review.press("Enter");
      await expect(dialog).toBeVisible();
      await summary.press("ArrowRight");
      await expect(visibility).toBeFocused();
      await expect(visibility).toHaveAttribute("aria-selected", "true");
      await expect(visibility).toHaveCSS("outline-style", "solid");
      await expect(dialog.getByRole("tabpanel", { name: "Visibility" })).toBeVisible();
      await checkAccessibility(page, "[data-rittick-dialog-content]");
      await page.keyboard.press("Escape");
      await expect(review).toBeFocused();

      await review.press("Enter");
      await dialog.getByRole("button", { name: "Save draft" }).press("Enter");
      await expect(pending).toBeVisible();
      await expect(spinner).toHaveCSS("animation-duration", "0s");
      await expect(review).toHaveAttribute("aria-disabled", "true");
      await expect(error).toBeVisible();
      await expect(error).toHaveCSS(
        "color",
        mode === "dark" ? "rgb(226, 232, 240)" : "rgb(23, 32, 51)",
      );
      await expect(pending).toHaveCount(0);
      await expect(toast).toHaveCount(0);
      await checkAccessibility(page, "[data-rittick-alert]");

      if (process.platform === "win32" && browserName === "chromium") {
        await expect(error).toHaveScreenshot(`feedback-error-${mode}-${style}.png`);
      }

      await review.press("Enter");
      await expect(dialog).toHaveAttribute("data-rittick-visual-style", style);
      await expect(dialog).toHaveAttribute("data-rittick-color-mode", mode);
      await dialog.getByRole("button", { name: "Save draft" }).press("Enter");
      await expect(toast).toBeVisible();
      await expect(error).toHaveCount(0);
      await expect(review).toBeFocused();
      await expect(toast).toHaveAttribute("data-rittick-visual-style", style);
      await expect(toast).toHaveAttribute("data-rittick-color-mode", mode);
      await checkAccessibility(page, "[data-rittick-toaster]");
      await toast.getByRole("button", { name: "Dismiss" }).press("Enter");
      await expect(toast).toHaveCount(0);
      expect(
        await page.evaluate(() => globalThis.document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(320);
    });
  }
}
