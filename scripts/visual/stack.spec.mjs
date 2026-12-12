import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`stack layout and wrapping across six ${mode} styles`, async ({ page }) => {
    await page.goto(`/iframe.html?id=components-stack--${mode}&viewMode=story`);
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const sections = gallery.getByRole("region", { name: "Workspace settings" });
    await expect(sections).toHaveCount(6);

    for (const section of await sections.all()) {
      const actions = section.getByRole("group", { name: "Workspace actions" });
      await expect(section).toHaveCSS("flex-direction", "column");
      await expect(section).toHaveCSS("gap", "8px");
      await expect(section).toHaveCSS("padding", "8px");
      await expect(actions).toHaveCSS("flex-direction", "row");
      await expect(actions).toHaveCSS("flex-wrap", "wrap");
    }

    await expect(gallery).toHaveScreenshot(`stack-${mode}.png`, { animations: "disabled" });
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);
    expect((await sections.first().boundingBox()).x).toBe((await sections.last().boundingBox()).x);

    const actions = sections.first().getByRole("group", { name: "Workspace actions" });
    const first = await actions.getByRole("button", { name: "Manage access" }).boundingBox();
    const second = await actions.getByRole("button", { name: "Invite member" }).boundingBox();
    expect(second.y).toBeGreaterThanOrEqual(first.y + first.height + 8);
  });
}

test("Stack controls update layout in the live Storybook preview", async ({ page }) => {
  await page.goto("/?path=/story/components-stack--dark");
  const preview = page.frameLocator("#storybook-preview-iframe");
  const section = preview.getByRole("region", { name: "Workspace settings" }).first();
  const details = section.getByRole("group", { name: "Team member details" });
  const actions = section.getByRole("group", { name: "Workspace actions" });

  await expect(section).toHaveCSS("padding", "8px");
  await expect(details).toHaveCSS("flex-direction", "row");
  await page.locator('input[name="control-padding"][value="lg"]').check();
  await expect(section).toHaveCSS("padding", "24px");
  await page.locator('input[name="control-gap"][value="md"]').check();
  await expect(section).toHaveCSS("gap", "16px");
  await page.locator('input[name="control-direction"][value="column"]').check();
  await expect(details).toHaveCSS("flex-direction", "column");
  await page.locator('input[name="control-as"][value="div"]').check();
  await expect(section).toHaveJSProperty("tagName", "DIV");
  await page.getByRole("switch", { name: "wrap" }).focus();
  await page.keyboard.press("Space");
  await expect(actions).toHaveCSS("flex-wrap", "nowrap");
});
