import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`SegmentedControl and RatingInput use native selection in six ${mode} styles`, async ({
    page,
  }) => {
    await page.goto(
      `/iframe.html?id=components-segmentedcontrol-and-ratinginput--${mode}&viewMode=story`,
    );
    const views = page.getByRole("radiogroup", { name: "Project view" });
    const ratings = page.getByRole("radiogroup", { name: "Quality" });
    await expect(views).toHaveCount(6);
    await expect(ratings).toHaveCount(6);
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);
    await page.emulateMedia({ forcedColors: "active" });

    const list = views.first().getByRole("radio", { name: "List" });
    const grid = views.first().getByRole("radio", { name: "Grid" });
    await list.focus();
    await page.keyboard.press("ArrowRight");
    await expect(grid).toBeFocused();
    await expect(grid).toBeChecked();
    const face = views.first().locator("[data-rittick-choice-face]").filter({ hasText: "Grid" });
    await expect(face).toHaveCSS("outline-style", "solid");
    await expect(views.first().getByRole("radio", { name: "Map" })).toBeDisabled();

    const stars = ratings.first().getByRole("radio", { name: "3 of 5 stars" });
    await stars.click();
    await page.keyboard.press("ArrowRight");
    await expect(ratings.first().getByRole("radio", { name: "4 of 5 stars" })).toBeChecked();
    await expect(ratings.nth(1).getByRole("radio", { name: "3 of 5 stars" })).toBeChecked();
  });
}
