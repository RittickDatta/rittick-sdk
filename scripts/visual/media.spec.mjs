import { expect, test } from "@playwright/test";

test("AspectRatio and Image resize together with the containing block", async ({ page }) => {
  await page.goto("/iframe.html?id=components-aspectratio-and-image--responsive&viewMode=story");
  const frame = page.locator("[data-rittick-aspect-ratio]");
  const image = page.getByRole("img", { name: "Gold circle on a blue background" });
  await expect(image).toHaveJSProperty("naturalWidth", 640);
  await expect(frame).toHaveCSS("width", "480px");
  await expect(frame).toHaveCSS("height", "270px");
  await expect(image).toHaveCSS("object-fit", "cover");

  await page.setViewportSize({ width: 320, height: 600 });
  const bounds = await frame.boundingBox();
  expect(bounds.width).toBeLessThanOrEqual(320);
  expect(bounds.width / bounds.height).toBeCloseTo(16 / 9);
  expect(await image.boundingBox()).toEqual(bounds);
});

test("Storybook media controls update the ratio and object fit", async ({ page }) => {
  await page.goto("/?path=/story/components-aspectratio-and-image--responsive");
  const preview = page.frameLocator("#storybook-preview-iframe");
  await page.locator("#control-ratio").fill("1");
  await page.locator("#control-fit").selectOption("contain");
  await expect(preview.locator("[data-rittick-aspect-ratio]")).toHaveCSS("aspect-ratio", "1 / 1");
  await expect(preview.getByRole("img")).toHaveCSS("object-fit", "contain");
});
