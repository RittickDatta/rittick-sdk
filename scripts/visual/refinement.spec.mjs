import { expect, test } from "@playwright/test";
for (const mode of ["light", "dark"]) {
  test("public cards and buttons in " + mode, async ({ page }) => {
    await page.goto("/iframe.html?id=examples-visual-refinement--" + mode + "&viewMode=story");
    const gallery = page.getByRole("region", { name: "Visual style showcase" });
    const actions = gallery.getByRole("button", { name: "Get started" });
    await expect(actions).toHaveCount(6);
    const colors = await actions.evaluateAll((nodes) =>
      nodes.map((node) => globalThis.getComputedStyle(node).getPropertyValue("--rittick-primary")),
    );
    expect(new Set(colors).size).toBe(6);
    await expect(gallery).toHaveScreenshot("refinement-" + mode + ".png", {
      animations: "disabled",
    });
  });
}

test("sign-in examples remain usable at a narrow viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/iframe.html?id=examples-visual-refinement--sign-in-form&viewMode=story");
  const panels = page.getByRole("article");
  await expect(panels).toHaveCount(6);
  for (const panel of await panels.all()) {
    const email = panel.getByRole("textbox", { name: "Email" });
    await email.focus();
    await email.press("Tab");
    await expect(panel.locator("input[type=password]")).toBeFocused();
    await expect(panel.getByRole("button", { name: /Signing in/u })).toBeDisabled();
  }
  expect(
    await page.evaluate(() => globalThis.document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});
