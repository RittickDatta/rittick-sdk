import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`IconButton and Icon accessibility across six styles in ${mode} mode`, async ({ page }) => {
    await page.goto(`/iframe.html?id=components-icon-and-iconbutton--${mode}&viewMode=story`);
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const panels = gallery.getByRole("article");
    await expect(panels).toHaveCount(6);

    for (const panel of await panels.all()) {
      const action = panel.getByRole("button", { name: "Add item", exact: true });
      const draft = panel.getByRole("button", { name: "Add draft" });
      const busy = panel.getByRole("button", { name: "Adding item" });
      await expect(panel.getByRole("img", { name: "Complete" })).toBeVisible();
      await expect(action.locator("svg")).toHaveCSS(
        "stroke",
        await action.evaluate((element) => globalThis.getComputedStyle(element).color),
      );
      const small = await draft.boundingBox();
      expect(small.width).toBe(28);
      expect(small.height).toBe(28);
      await expect(panel.getByRole("button", { name: "Add unavailable" })).toBeDisabled();
      await expect(busy).toBeDisabled();
      await expect(busy).toHaveAttribute("aria-busy", "true");
      await expect(busy.locator("svg")).toBeHidden();
      await page.keyboard.press("Tab");
      await expect(action).toBeFocused();
      await expect(action).toHaveCSS("outline-style", "solid");
      await page.keyboard.press("Tab");
      await expect(draft).toBeFocused();
    }

    await panels.first().getByRole("button", { name: "Add item", exact: true }).focus();
    await expect(gallery).toHaveScreenshot(`icon-button-${mode}.png`, { animations: "disabled" });
  });
}
