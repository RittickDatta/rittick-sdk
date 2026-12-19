import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const story = (name) => `/iframe.html?id=examples-feedback-and-overlay--${name}&viewMode=story`;

test("keyboard review, cancellation, save and notification dismissal", async ({ page }) => {
  await page.goto(story("save-draft"));
  const review = page.getByRole("button", { name: "Review draft" });
  await review.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Review release notes" });
  await expect(dialog).toBeVisible();
  await expect(
    (await new AxeBuilder({ page }).include('[role="dialog"]').analyze()).violations,
  ).toEqual([]);
  await dialog.getByRole("tab", { name: "Summary" }).press("ArrowRight");
  await expect(dialog.getByRole("tabpanel", { name: "Visibility" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(review).toBeFocused();
  await expect(page.getByText("Draft saved", { exact: true })).toHaveCount(0);

  await review.press("Enter");
  await dialog.getByRole("button", { name: "Save draft" }).press("Enter");
  await expect(review).toBeFocused();
  await expect(page.getByRole("status").filter({ hasText: "Saving draft" })).toBeVisible();
  await expect(review).toHaveAttribute("aria-disabled", "true");
  await expect(page.getByText("Draft saved", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Dismiss" }).click();
  await expect(page.getByText("Draft saved", { exact: true })).toHaveCount(0);
  await expect(page.getByText("Last save succeeded.")).toBeVisible();
});

test("failed save can be retried in the dark story at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(story("retry-save"));
  const review = page.getByRole("button", { name: "Review draft" });
  const save = page.getByRole("button", { name: "Save draft" });
  await review.click();
  await save.click();
  await expect(page.getByRole("alert")).toContainText("The draft could not be saved");
  await expect(page.getByText("Draft saved", { exact: true })).toHaveCount(0);
  await review.click();
  await save.click();
  await expect(page.getByRole("alert")).toHaveCount(0);
  await expect(page.getByText("Draft saved", { exact: true })).toBeVisible();
  expect(
    await page.evaluate(() => globalThis.document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});
