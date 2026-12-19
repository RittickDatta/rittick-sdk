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
