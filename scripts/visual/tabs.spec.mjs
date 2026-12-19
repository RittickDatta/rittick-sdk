import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`Tabs keyboard selection and accessibility in ${mode} mode`, async ({
    page,
    browserName,
  }) => {
    await page.setViewportSize({ width: 320, height: 600 });
    await page.goto(`/iframe.html?id=components-tabs--${mode}&viewMode=story`);
    const lists = page.getByRole("tablist", { name: "Project" });
    await expect(lists).toHaveCount(6);
    for (const list of await lists.all()) {
      const overview = list.getByRole("tab", { name: "Overview" });
      const activity = list.getByRole("tab", { name: "Activity" });
      await expect(overview).toHaveAttribute("aria-selected", "true");
      await overview.press("ArrowRight");
      await expect(activity).toBeFocused();
      await expect(activity).toHaveAttribute("aria-selected", "true");
      await activity.press("ArrowRight");
      await expect(overview).toBeFocused();
      await expect(overview).toHaveAttribute("aria-selected", "true");
    }
    const { violations } = await new AxeBuilder({ page })
      .include("[data-rittick-tabs-list]")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations).toEqual([]);
    if (process.platform === "win32" && browserName === "chromium") {
      const showcase = page.locator("#storybook-root");
      await expect(showcase).toHaveScreenshot(`tabs-${mode}.png`);
    }
  });
}
