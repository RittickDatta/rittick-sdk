import { expect, test } from "@playwright/test";

const styles = [
  "Claymorphism",
  "Neumorphism",
  "Skeuomorphism",
  "Glassmorphism",
  "Cyberpunk",
  "Neubrutalism",
];

for (const mode of ["light", "dark"]) {
  test(`atomic primitives render across all six ${mode} styles`, async ({ page }) => {
    await page.goto(`/iframe.html?id=development-atomic-primitives--${mode}&viewMode=story`);
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const headings = gallery.getByRole("heading", { level: 2 });
    await expect(headings).toHaveText(styles);

    for (const style of styles) {
      const panel = gallery.getByRole("article").filter({
        has: page.getByRole("heading", { name: style, level: 2, exact: true }),
      });

      await expect(panel.getByTestId("container")).toHaveAttribute("data-rittick-container-frame");
      const notes = panel.getByRole("region", { name: "Release notes" });
      await expect(notes).toHaveAttribute("data-rittick-box");
      await expect(notes.getByRole("heading", { name: "Project Atlas", level: 3 })).toBeVisible();
      await expect(notes.locator("code")).toHaveText("npm test");
      await expect(notes.locator("kbd")).toHaveText("Enter");
      await expect(notes.locator("blockquote p")).toHaveText("Keep each release small.");
      await expect(panel.locator("label")).toHaveText("Release name");
      await expect(panel.getByRole("textbox", { name: "Release name" })).toHaveValue("Atlas");

      const actions = panel.getByRole("group", { name: "Release actions" });
      const publish = actions.getByRole("button", { name: "Publish" });
      await expect(publish).toHaveAttribute("data-rittick-visual-style", style.toLowerCase());
      await expect(publish).toHaveCSS("color-scheme", mode);
      await expect(actions.getByRole("button", { name: "Pin" })).toHaveAttribute(
        "aria-pressed",
        "false",
      );
      const addRelease = actions.getByRole("button", { name: "Add release" });
      await expect(addRelease.locator("svg")).toHaveAttribute("aria-hidden", "true");
      await expect(panel.getByRole("separator")).toBeVisible();

      const card = panel.getByRole("article", { name: "Release summary" });
      await expect(card).toHaveAttribute("data-rittick-visual-style", style.toLowerCase());
      const header = card.getByTestId("card-header");
      await expect(header.getByRole("heading", { name: "Summary", level: 4 })).toBeVisible();
      await expect(header.getByText("Changes in this release")).toBeVisible();
      const grid = card.getByTestId("card-content").getByTestId("grid");
      await expect(grid).toHaveCSS("display", "grid");
      await expect(grid).toContainText("2 fixes");
      await expect(
        card.getByTestId("card-footer").getByRole("link", { name: "Release details" }),
      ).toHaveAttribute("href", `#${await notes.getByRole("heading").getAttribute("id")}`);

      await expect(panel.getByTestId("stack")).toHaveCSS("flex-direction", "column");
      await expect(panel.getByTestId("vstack")).toHaveCSS("flex-direction", "column");
      const hstack = panel.getByTestId("hstack");
      await expect(hstack).toHaveCSS("flex-direction", "row");
      const contributors = hstack.getByRole("group", { name: "Contributors" });
      await expect(contributors.getByRole("img", { name: "Ada Lovelace" })).toBeVisible();
      await expect(contributors.getByRole("img", { name: "1 more person" })).toBeVisible();
      const flex = panel.getByTestId("flex");
      await expect(flex).toHaveCSS("align-items", "center");
      await expect(flex.locator("[data-rittick-spacer]")).toHaveAttribute("aria-hidden", "true");
      await expect(flex.getByRole("img", { name: "Preview available" })).toBeVisible();

      const image = panel
        .locator("[data-rittick-aspect-ratio]")
        .getByRole("img", { name: "Sun above a mountain" });
      await expect(image).toHaveJSProperty("naturalWidth", 320);
      await expect(image).toHaveCSS("object-fit", "cover");
      const scrollArea = panel.getByRole("region", { name: "Change log" });
      await expect(scrollArea).toHaveCSS("overflow-y", "auto");
      expect(await scrollArea.evaluate((area) => area.scrollHeight > area.clientHeight)).toBe(true);
    }

    await expect(gallery).toHaveScreenshot(`atomic-primitives-${mode}.png`, {
      animations: "disabled",
    });
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);

    const pins = gallery.getByRole("button", { name: "Pin", exact: true });
    const firstPin = pins.first();
    await firstPin.focus();
    await page.keyboard.press("Space");
    await expect(firstPin).toHaveAttribute("aria-pressed", "true");
    await expect(pins.nth(1)).toHaveAttribute("aria-pressed", "false");
  });
}
