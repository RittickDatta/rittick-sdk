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
