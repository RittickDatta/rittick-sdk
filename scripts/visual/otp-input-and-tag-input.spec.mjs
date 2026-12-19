import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`OTPInput and TagInput preserve editing across six ${mode} styles`, async ({ page }) => {
    await page.goto(`/iframe.html?id=components-otpinput-and-taginput--${mode}&viewMode=story`);
    const codes = page.getByRole("textbox", { name: "Verification code" });
    const tags = page.getByRole("textbox", { name: "Project tags" });
    await expect(codes).toHaveCount(6);
    await expect(tags).toHaveCount(6);
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBe(320);
    const code = codes.first();
    await code.fill("012-345x");
    await expect(code).toHaveValue("012345");
    expect(await code.evaluate((control) => control.validity.valid)).toBe(true);
    await expect(codes.nth(1)).toHaveValue("");

    const input = tags.first();
    await input.fill(" UI ");
    await input.press("Enter");
    const remove = page.getByRole("button", { name: "Remove UI" });
    await expect(remove).toHaveCount(1);
    await remove.click();
    await expect(remove).toHaveCount(0);
    await expect(input).toBeFocused();
  });
}
