import { expect, test } from "@playwright/test";

const styles = [
  "claymorphism",
  "neumorphism",
  "skeuomorphism",
  "glassmorphism",
  "cyberpunk",
  "neubrutalism",
];

for (const mode of ["light", "dark"]) {
  test(`Textarea and SearchInput keep native behavior across six ${mode} styles`, async ({
    page,
  }) => {
    await page.goto(`/iframe.html?id=components-textarea-and-searchinput--${mode}&viewMode=story`);
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const searchboxes = gallery.getByRole("searchbox", { name: "Search projects" });
    const textareas = gallery.getByRole("textbox", { name: "Project notes" });
    await expect(searchboxes).toHaveCount(styles.length);
    await expect(textareas).toHaveCount(styles.length);
    for (const [index, searchbox] of (await searchboxes.all()).entries()) {
      await expect(searchbox).toHaveAttribute("type", "search");
      await expect(searchbox).toHaveAttribute("data-rittick-visual-style", styles[index]);
      const textarea = textareas.nth(index);
      await expect(textarea).toHaveCSS("color-scheme", mode);
      await expect(textarea).toHaveCSS("resize", "vertical");
      await expect(textarea).toHaveAccessibleDescription("Summarize the latest changes.");
    }

    await expect(gallery).toHaveScreenshot(`textarea-and-search-input-${mode}.png`, {
      animations: "disabled",
    });
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);

    const search = searchboxes.first();
    await search.fill("Atlas");
    await search.press("Enter");
    const firstForm = gallery.getByRole("form", { name: "Project search" }).first();
    await expect(firstForm.getByRole("status")).toHaveText("Search query: Atlas");
    await expect(searchboxes.nth(1)).toHaveValue("");

    const notes = textareas.first();
    await notes.fill("First line");
    await notes.press("End");
    await notes.press("Enter");
    await notes.press("x");
    await expect(notes).toHaveValue("First line\nx");
  });
}

test("Storybook disables both text controls through Field", async ({ page }) => {
  await page.goto("/?path=/story/components-textarea-and-searchinput--light");
  const preview = page.frameLocator("#storybook-preview-iframe");
  await page.getByRole("switch", { name: "disabled", exact: true }).focus();
  await page.keyboard.press("Space");
  await expect(preview.getByRole("searchbox", { name: "Search projects" }).first()).toBeDisabled();
  await expect(preview.getByRole("textbox", { name: "Project notes" }).first()).toBeDisabled();
});
