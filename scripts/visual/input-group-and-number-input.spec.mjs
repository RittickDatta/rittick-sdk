import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`InputGroup and NumberInput keep native semantics in all six ${mode} styles`, async ({
    page,
  }) => {
    await page.goto(
      `/iframe.html?id=components-inputgroup-and-numberinput--${mode}&viewMode=story`,
    );
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const groups = gallery.getByRole("group", { name: "Price controls" });
    await expect(groups).toHaveCount(6);
    for (const group of await groups.all()) {
      const amount = group.getByRole("spinbutton", { name: "Unit price" });
      await expect(amount).toHaveAttribute("type", "number");
      await expect(amount).toHaveAccessibleDescription("Enter a price in US dollars.");
      await expect(amount).toHaveCSS("color-scheme", mode);
      await expect(amount).toHaveValue("2.5");
      await expect(group.getByRole("button", { name: "Reset" })).toHaveAttribute("type", "reset");
    }

    await expect(gallery).toHaveScreenshot(`input-group-and-number-input-${mode}.png`, {
      animations: "disabled",
    });
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);
    const group = groups.first();
    const amount = group.getByRole("spinbutton", { name: "Unit price" });
    await amount.focus();
    await page.keyboard.press("ArrowUp");
    await expect(amount).toHaveValue("3");
    await page.keyboard.press("ArrowUp");
    await expect(amount).toHaveValue("3");
    await page.keyboard.press("Tab");
    await expect(group.getByRole("button", { name: "Reset" })).toBeFocused();
    await page.keyboard.press("Space");
    await expect(amount).toHaveValue("2.5");
  });
}

test("InputGroup uses logical add-on order and collapses an empty slot", async ({ page }) => {
  await page.goto("/?path=/story/components-inputgroup-and-numberinput--light");
  const preview = page.frameLocator("#storybook-preview-iframe");
  const group = preview.getByRole("group", { name: "Price controls" }).first();
  const start = group.locator('[data-rittick-input-group-slot="start"]');
  const end = group.locator('[data-rittick-input-group-slot="end"]');

  await expect(start).toBeVisible();
  await group.evaluate((element) => {
    element.dir = "rtl";
  });
  expect((await start.boundingBox()).x).toBeGreaterThan((await end.boundingBox()).x);

  await page.getByRole("switch", { name: "showCurrency", exact: true }).focus();
  await page.keyboard.press("Space");
  await expect(start).toHaveCSS("display", "none");
  await expect(end).toBeVisible();
  await expect(group.getByRole("spinbutton", { name: "Unit price" })).toHaveValue("2.5");
});
