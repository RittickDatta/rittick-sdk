import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`native Button states across six styles in ${mode} mode`, async ({ page }) => {
    await page.goto(`/iframe.html?id=components-button--${mode}&viewMode=story`);
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const panels = gallery.getByRole("article");
    await expect(panels).toHaveCount(6);

    for (const panel of await panels.all()) {
      const save = panel.getByRole("button", { name: "Save changes" });
      const preview = panel.getByRole("button", { name: "Preview" });
      const loading = panel.getByRole("button", { name: "Saving" });
      await expect(save).toHaveCSS("font-size", "18px");
      await expect(preview).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
      expect((await preview.boundingBox()).height).toBeGreaterThanOrEqual(24);
      await expect(panel.getByRole("button", { name: "Unavailable" })).toBeDisabled();
      await expect(loading).toBeDisabled();
      await expect(loading).toHaveAttribute("aria-busy", "true");
      await page.keyboard.press("Tab");
      await expect(save).toBeFocused();
      await save.evaluate((element) => {
        let count = 0;
        element.addEventListener("click", () =>
          element.setAttribute("data-test-activations", String(++count)),
        );
      });
      await page.keyboard.press("Enter");
      await page.keyboard.press("Space");
      await expect(save).toHaveAttribute("data-test-activations", "2");
      await save.hover();
      await expect(save).toHaveCSS("outline-style", "solid");
      await expect(save).toHaveCSS("text-decoration-line", "none");
      await page.keyboard.press("Tab");
      await expect(preview).toBeFocused();
      await preview.hover();
      await expect(preview).toHaveCSS("text-decoration-line", "none");
    }

    const save = panels.first().getByRole("button", { name: "Save changes" });
    await save.focus();
    await save.hover();
    await expect(gallery).toHaveScreenshot(`button-${mode}.png`, { animations: "disabled" });
  });
}
