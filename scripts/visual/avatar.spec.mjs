import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`Avatar groups across six ${mode} styles`, async ({ page }) => {
    await page.goto(`/iframe.html?id=components-avatar-and-avatargroup--${mode}&viewMode=story`);
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const groups = gallery.getByRole("group", { name: "Contributors" });
    await expect(groups).toHaveCount(6);
    await expect(groups.getByRole("img", { name: "1 more person" })).toHaveCount(6);
    await expect(gallery).toHaveScreenshot(`avatar-${mode}.png`, { animations: "disabled" });
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);
  });
}

test("Storybook Avatar controls update initials, size, and group overflow", async ({ page }) => {
  await page.goto("/?path=/story/components-avatar-and-avatargroup--light");
  const preview = page.frameLocator("#storybook-preview-iframe");
  const group = preview.getByRole("group", { name: "Contributors" }).first();
  await page.locator("#control-name").fill("Alan Turing");
  const avatar = group.getByRole("img", { name: "Alan Turing" });
  await expect(avatar).toHaveText("AT");
  await page.locator('input[name="control-size"][value="lg"]').check();
  await expect(avatar).toHaveCSS("width", "48px");
  await page.locator("#control-max").fill("1");
  await expect(group.getByRole("img", { name: "2 more people" })).toHaveText("+2");
  await expect(group.getByRole("img", { name: "Grace Hopper" })).toHaveCount(0);
});
