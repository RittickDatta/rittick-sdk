import { expect, test } from "@playwright/test";

test("toolbar brand colors follow story navigation and reset to the story palette", async ({
  page,
}) => {
  await page.goto("/?path=/story/development-visual-style-showcase--branded-light");
  const preview = page.frameLocator("#storybook-preview-iframe");
  const primary = page.getByLabel("Brand primary", { exact: true });
  const accent = page.getByLabel("Brand accent", { exact: true });
  const reset = page.getByRole("button", { name: "Reset brand" });
  const primarySwatch = preview.locator('[data-brand-swatch="primary"]').first();
  const accentSwatch = preview.locator('[data-brand-swatch="accent"]').first();

  await expect(primarySwatch).toHaveCSS("background-color", "rgb(15, 118, 110)");
  await primary.fill("#146c43");
  await accent.fill("#ac2f5f");
  await expect(primarySwatch).toHaveCSS("background-color", "rgb(20, 108, 67)");
  await expect(accentSwatch).toHaveCSS("background-color", "rgb(172, 47, 95)");

  await page.getByRole("row", { name: "Atomic Primitives", exact: true }).click();
  await page.locator('[data-item-id="development-atomic-primitives--light"]').click();
  const publish = preview.getByRole("button", { name: "Publish", exact: true }).first();
  await expect(publish).toHaveCSS("--rittick-primary", "#146c43");
  await expect(publish).toHaveCSS("--rittick-accent", "#ac2f5f");

  await reset.click();
  await expect(publish).toHaveCSS("--rittick-primary", "#4f46e5");
  await expect(publish).toHaveCSS("--rittick-accent", "#7c3aed");
});

test("Palette keeps light and dark colors independent and resets each mode separately", async ({
  page,
}) => {
  await page.goto("/?path=/story/development-atomic-primitives--light");
  const preview = page.frameLocator("#storybook-preview-iframe");
  const gallery = preview.getByRole("region", { name: "Visual style showcase" });
  const panel = gallery.getByRole("article").first();

  await page.getByRole("tab", { name: "Palette", exact: true }).click();
  const light = page.getByRole("group", { name: "Light palette" });
  const dark = page.getByRole("group", { name: "Dark palette" });
  await light.getByLabel("Background").fill("#e8f0ea");
  await light.getByLabel("Surface").fill("#f6faf7");
  await light.getByLabel("Foreground").fill("#183027");
  await light.getByLabel("Border").fill("#627f71");
  await dark.getByLabel("Background").fill("#121a22");
  await dark.getByLabel("Surface").fill("#263648");
  await dark.getByLabel("Foreground").fill("#edf4fc");
  await dark.getByLabel("Border").fill("#7792a7");

  await expect(gallery).toHaveCSS("background-color", "rgb(232, 240, 234)");
  await expect(gallery).toHaveCSS("color", "rgb(24, 48, 39)");
  await expect(panel).toHaveCSS("background-color", "rgb(246, 250, 247)");
  await expect(panel).toHaveCSS("border-top-color", "rgb(98, 127, 113)");

  await page.locator('[data-item-id="development-atomic-primitives--dark"]').click();
  await expect(gallery).toHaveCSS("background-color", "rgb(18, 26, 34)");
  await expect(gallery).toHaveCSS("color", "rgb(237, 244, 252)");
  await expect(panel).toHaveCSS("background-color", "rgb(38, 54, 72)");
  await expect(panel).toHaveCSS("border-top-color", "rgb(119, 146, 167)");

  await dark.getByRole("button", { name: "Reset dark palette" }).click();
  await expect(gallery).toHaveCSS("background-color", "rgb(15, 23, 42)");
  await expect(light.getByLabel("Background")).toHaveValue("#e8f0ea");
  await expect(page.getByLabel("Brand primary", { exact: true })).toHaveValue("#4f46e5");
});
