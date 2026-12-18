import { expect, test } from "@playwright/test";

test("ScrollArea supports keyboard scrolling, visible focus, and tab exit at 320px", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/iframe.html?id=components-scrollarea--activity&viewMode=story");

  const viewport = page.getByRole("region", { name: "Recent activity" });
  const nextLink = page.getByRole("link", { name: "Back to activity" });
  await nextLink.focus();
  await page.keyboard.press("Shift+Tab");
  await expect(viewport).toBeFocused();
  await expect(viewport).toHaveCSS("outline-style", "solid");
  await expect(viewport).toHaveCSS("outline-width", "2px");
  await expect(viewport).toHaveCSS("overflow-x", "hidden");
  await expect(viewport).toHaveCSS("overflow-y", "auto");
  await page.keyboard.press("ArrowDown");
  await expect.poll(() => viewport.evaluate((area) => area.scrollTop)).toBeGreaterThan(0);
  expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);

  await page.keyboard.press("Tab");
  await expect(nextLink).toBeFocused();
});

test("Storybook ScrollArea control enables horizontal and two-axis scrolling", async ({ page }) => {
  await page.goto("/?path=/story/components-scrollarea--activity");
  const preview = page.frameLocator("#storybook-preview-iframe");
  const viewport = preview.getByRole("region", { name: "Recent activity" });
  const control = page.locator("#control-axis");

  await control.selectOption("x");
  await expect(viewport).toHaveCSS("overflow-x", "auto");
  await expect(viewport).toHaveCSS("overflow-y", "hidden");
  await viewport.focus();
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => viewport.evaluate((area) => area.scrollLeft)).toBeGreaterThan(0);

  await control.selectOption("both");
  await expect(viewport).toHaveCSS("overflow-x", "auto");
  await expect(viewport).toHaveCSS("overflow-y", "auto");
});
