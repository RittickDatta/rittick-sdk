import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`button groups and independent toggle states in ${mode} mode`, async ({ page }) => {
    await page.goto(
      `/iframe.html?id=components-buttongroup-and-togglebutton--${mode}&viewMode=story`,
    );
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const panels = gallery.getByRole("article");
    await expect(panels).toHaveCount(6);

    for (const panel of await panels.all()) {
      const filters = panel.getByRole("group", { name: "Inbox filters" });
      const notifications = panel.getByRole("group", { name: "Notifications" });
      const unread = filters.getByRole("button", { name: "Unread" });
      const starred = filters.getByRole("button", { name: "Starred" });

      await expect(filters).toHaveCSS("flex-direction", "row");
      await expect(notifications).toHaveCSS("flex-direction", "column");
      await expect(
        notifications.getByRole("button", { name: "All updates", pressed: true }),
      ).toBeDisabled();
      await expect(unread).toHaveAttribute("aria-pressed", "true");
      await expect(starred).toHaveAttribute("aria-pressed", "false");
      await expect(starred).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");

      await page.keyboard.press("Tab");
      await expect(unread).toBeFocused();
      await expect(unread).toHaveCSS("outline-style", "solid");
      await page.keyboard.press("Space");
      await expect(unread).toHaveAttribute("aria-pressed", "false");
      await page.keyboard.press("Enter");
      await expect(unread).toHaveAttribute("aria-pressed", "true");

      await page.keyboard.press("Tab");
      await expect(starred).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(starred).toHaveAttribute("aria-pressed", "true");
      await expect(starred).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
      await expect(unread).toHaveAttribute("aria-pressed", "true");
      await page.keyboard.press("Enter");
      await expect(starred).toHaveAttribute("aria-pressed", "false");

      await page.keyboard.press("Tab");
      await expect(notifications.getByRole("button", { name: "Mentions" })).toBeFocused();
    }

    await panels.first().getByRole("button", { name: "Unread" }).focus();
    await expect(gallery).toHaveScreenshot(`button-group-${mode}.png`, { animations: "disabled" });
  });
}
