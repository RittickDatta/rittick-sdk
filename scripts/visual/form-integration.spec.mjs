import { expect, test } from "@playwright/test";

test("React Hook Form and Zod validate and submit a project", async ({ page }) => {
  await page.goto(
    `/iframe.html?id=examples-form-integration--react-hook-form-and-zod&viewMode=story`,
  );
  const name = page.getByRole("textbox", { name: "Project name" });
  const tags = page.getByRole("textbox", { name: "Project tags" });
  const save = page.getByRole("button", { name: "Save project" });

  await save.click();
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(name).toHaveAccessibleDescription("Enter a project name.");
  await expect(tags).toHaveAccessibleDescription("Press Enter to add a tag. Add at least one tag.");

  await name.fill("  Roadmap  ");
  await tags.fill("Docs");
  await tags.press("Enter");
  await save.click();
  await expect(page.getByRole("status")).toHaveText("Saved Roadmap with tags Docs.");
  await expect(name).not.toHaveAttribute("aria-invalid");

  await page.getByRole("button", { name: "Reset form" }).click();
  await expect(name).toHaveValue("");
  await expect(page.getByRole("button", { name: "Remove Docs" })).toHaveCount(0);
  await expect(page.getByRole("status")).toBeEmpty();
});

test.describe("form behavior", () => {
  for (const mode of ["light", "dark"]) {
    test(`keyboard validation and reset across six ${mode} styles`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 800 });
      await page.goto(`/iframe.html?id=examples-form-integration--${mode}&viewMode=story`);
      const panels = page.getByRole("article");
      await expect(panels.getByRole("heading")).toHaveText([
        "Claymorphism",
        "Neumorphism",
        "Skeuomorphism",
        "Glassmorphism",
        "Cyberpunk",
        "Neubrutalism",
      ]);

      for (const panel of await panels.all()) {
        const name = panel.getByRole("textbox", { name: "Project name" });
        const tags = panel.getByRole("textbox", { name: "Project tags" });
        const status = panel.getByRole("status");
        const save = panel.getByRole("button", { name: "Save project" });

        await expect(name).toHaveCSS("color-scheme", mode);
        await name.fill("  Release notes  ");
        await save.press("Enter");
        await expect(tags).toBeFocused();
        await expect(tags).toHaveAttribute("aria-invalid", "true");
        await expect(tags).toHaveAccessibleDescription(
          "Press Enter to add a tag. Add at least one tag.",
        );

        await tags.fill("UI");
        await tags.press("Enter");
        await tags.fill("Docs");
        await tags.press("Enter");
        await expect(status).toBeEmpty();
        await save.press("Enter");
        await expect(status).toHaveText("Saved Release notes with tags UI, Docs.");
        await expect(tags).not.toHaveAttribute("aria-invalid");

        await tags.fill("Uncommitted draft");
        await panel.getByRole("button", { name: "Reset form" }).press("Enter");
        await expect(name).toBeEmpty();
        await expect(tags).toBeEmpty();
        await expect(tags).toHaveAccessibleDescription("Press Enter to add a tag.");
        await expect(panel.getByRole("button", { name: /^Remove /u })).toHaveCount(0);
        await expect(status).toBeEmpty();
      }
      expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);
    });
  }
});

for (const mode of ["light", "dark"]) {
  test(`form validation appearance across six ${mode} styles`, async ({ page }) => {
    await page.goto(`/iframe.html?id=examples-form-integration--${mode}&viewMode=story`);
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const panels = gallery.getByRole("article");
    await expect(panels).toHaveCount(6);
    for (const panel of await panels.all()) {
      await panel.getByRole("button", { name: "Save project" }).press("Enter");
      await expect(panel.getByRole("textbox", { name: "Project name" })).toBeFocused();
      await expect(panel.getByRole("textbox", { name: "Project name" })).toHaveCSS(
        "outline-style",
        "solid",
      );
      await expect(panel.getByRole("textbox", { name: "Project tags" })).toHaveCSS(
        "border-top-color",
        mode === "light" ? "rgb(185, 28, 28)" : "rgb(252, 165, 165)",
      );
    }
    await expect(gallery).toHaveScreenshot(`form-validation-${mode}.png`, {
      animations: "disabled",
    });
  });
}

test("form focus remains visible in forced colors with reduced motion", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await page.goto("/iframe.html?id=examples-form-integration--dark&viewMode=story");
  const panels = page.getByRole("article");
  await expect(panels).toHaveCount(6);
  for (const panel of await panels.all()) {
    await panel.getByRole("button", { name: "Save project" }).press("Enter");
    const name = panel.getByRole("textbox", { name: "Project name" });
    await expect(name).toBeFocused();
    await expect(name).toHaveCSS("outline-style", "solid");
    await expect(name).toHaveCSS("border-top-style", "dashed");
    await expect(name).toHaveCSS("transition-duration", "0s");
  }
});
