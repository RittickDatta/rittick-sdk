import { expect, test } from "@playwright/test";

const styles = [
  "Claymorphism",
  "Neumorphism",
  "Skeuomorphism",
  "Glassmorphism",
  "Cyberpunk",
  "Neubrutalism",
];

const brands = {
  default: {
    primary: "rgb(79, 70, 229)",
    accent: "rgb(124, 58, 237)",
    font: /system-ui/u,
    mono: /ui-monospace/u,
  },
  custom: {
    primary: "rgb(15, 118, 110)",
    accent: "rgb(180, 83, 9)",
    font: /Georgia/u,
    mono: /Consolas/u,
  },
};

async function openShowcase(page, story) {
  await page.goto(`/iframe.html?id=development-visual-style-showcase--${story}&viewMode=story`);
  const gallery = page.getByRole("region", { name: "Visual style showcase" });
  await expect(gallery.getByRole("article")).toHaveCount(styles.length);
  return gallery;
}

for (const mode of ["light", "dark"]) {
  for (const brand of ["default", "custom"]) {
    const story = brand === "default" ? mode : `branded-${mode}`;
    test(`${story} gallery preserves brand and appearance across six styles`, async ({ page }) => {
      const gallery = await openShowcase(page, story);
      const panels = gallery.getByRole("article");
      await expect(gallery.getByRole("heading", { level: 2 })).toHaveText(styles);
      for (const panel of await panels.all()) {
        const brandColors = panel.getByRole("group", { name: "Brand colors" });
        await expect(brandColors.locator('[data-brand-swatch="primary"]')).toHaveCSS(
          "background-color",
          brands[brand].primary,
        );
        await expect(brandColors.locator('[data-brand-swatch="accent"]')).toHaveCSS(
          "background-color",
          brands[brand].accent,
        );
        await expect(panel.getByRole("button", { name: "Save", exact: true })).toHaveCSS(
          "font-family",
          brands[brand].font,
        );
        await expect(brandColors).toHaveCSS("font-family", brands[brand].mono);
        await expect(panel.getByRole("button", { name: "Unavailable" })).toBeDisabled();
        await expect(panel.getByRole("button", { name: "Saving" })).toHaveAttribute(
          "aria-busy",
          "true",
        );
        const email = panel.getByRole("textbox", { name: "Email" });
        await expect(email).toHaveAttribute("aria-invalid", "true");
        await expect(email).toHaveCSS(
          "border-top-color",
          mode === "light" ? "rgb(185, 28, 28)" : "rgb(252, 165, 165)",
        );
        await expect(panel.locator('[data-rittick-appearance="surface"]')).toHaveCSS(
          "color-scheme",
          mode,
        );
      }
      const surfaces = await gallery
        .locator('[data-rittick-appearance="surface"]')
        .evaluateAll((elements) =>
          elements.map((element) => {
            const css = globalThis.getComputedStyle(element);
            return [css.borderRadius, css.boxShadow, css.backgroundImage, css.backdropFilter].join(
              "|",
            );
          }),
        );
      expect(new Set(surfaces).size).toBe(styles.length);
      await expect(gallery).toHaveScreenshot(`${story}.png`, { animations: "disabled" });
    });
  }

  test(`${mode} gallery focus and hover across all styles`, async ({ page }) => {
    const gallery = await openShowcase(page, mode);
    for (const [index, panel] of (await gallery.getByRole("article").all()).entries()) {
      const action = panel.getByRole("button", { name: "Save", exact: true });
      await action.focus();
      await action.hover();
      await expect(action).toBeFocused();
      await expect(action).toHaveCSS("outline-style", "solid");
      await expect(action).toHaveCSS("text-decoration-line", "underline");
      await expect(panel).toHaveScreenshot(
        `${mode}-interaction-${styles[index].toLowerCase()}.png`,
        { animations: "disabled" },
      );
    }
  });
}

test("gallery reflows and honors reduced motion and forced colors", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  const gallery = await openShowcase(page, "dark");
  const panels = gallery.getByRole("article");
  for (const panel of await panels.all()) {
    const action = panel.getByRole("button", { name: "Save", exact: true });
    await expect(action).toHaveCSS("transition-duration", "0s");
    await expect(action).toHaveCSS("box-shadow", "none");
    await expect(action).toHaveCSS("backdrop-filter", "none");
    await expect(panel.getByRole("textbox", { name: "Email" })).toHaveCSS(
      "border-top-style",
      "dashed",
    );
  }
  expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);
  expect((await panels.first().boundingBox()).x).toBe((await panels.last().boundingBox()).x);
  await panels.first().getByRole("button", { name: "Save", exact: true }).focus();
  await expect(panels.first().getByRole("button", { name: "Save", exact: true })).toHaveCSS(
    "outline-style",
    "solid",
  );
  await expect(gallery).toHaveScreenshot("forced-colors-narrow.png", { animations: "disabled" });
});
