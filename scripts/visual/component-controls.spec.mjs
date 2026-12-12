import { expect, test } from "@playwright/test";

async function openControls(page, story) {
  await page.goto(`/?path=/story/components-${story}--light`);
  return page.frameLocator("#storybook-preview-iframe").getByRole("article").first();
}

function radio(page, name, value) {
  return page.locator(`input[name="control-${name}"][value="${value}"]`);
}

async function toggle(page, name) {
  await page.getByRole("switch", { name, exact: true }).focus();
  await page.keyboard.press("Space");
}

test("Box and Separator controls update element, padding, orientation, and semantics", async ({
  page,
}) => {
  const panel = await openControls(page, "box-and-separator");
  const box = panel.getByRole("region", { name: "Storage summary" });
  const divider = box.locator("hr").last();
  await radio(page, "as", "div").check();
  await expect(box).toHaveJSProperty("tagName", "DIV");
  await radio(page, "padding", "lg").check();
  await expect(box).toHaveCSS("padding", "24px");
  await radio(page, "orientation", "horizontal").check();
  await expect(divider).toHaveCSS("border-block-start-width", "1px");
  await toggle(page, "decorative");
  await expect(box.getByRole("separator")).toHaveCount(2);
});

test("ButtonGroup and ToggleButton controls update grouping and the Unread toggle", async ({
  page,
}) => {
  const panel = await openControls(page, "buttongroup-and-togglebutton");
  const group = panel.getByRole("group", { name: "Inbox filters" });
  const unread = group.getByRole("button", { name: "Unread" });
  await radio(page, "orientation", "vertical").check();
  await expect(group).toHaveCSS("flex-direction", "column");
  await toggle(page, "defaultPressed");
  await expect(unread).toHaveAttribute("aria-pressed", "false");
  await unread.click();
  await expect(unread).toHaveAttribute("aria-pressed", "true");
  await toggle(page, "disabled");
  await expect(unread).toBeDisabled();
  await toggle(page, "loading");
  await expect(unread).toHaveAttribute("aria-busy", "true");
});

test("Button controls update the primary preview button", async ({ page }) => {
  const panel = await openControls(page, "button");
  await page.locator("#control-label").fill("Save draft");
  const button = panel.getByRole("button", { name: "Save draft" });
  await radio(page, "size", "sm").check();
  await expect(button).toHaveCSS("font-size", "14px");
  await radio(page, "variant", "outline").check();
  await expect(button).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await toggle(page, "disabled");
  await expect(button).toBeDisabled();
  await toggle(page, "loading");
  await expect(button).toHaveAttribute("aria-busy", "true");
});

test("Code, Kbd, and Blockquote controls update their content and citation", async ({ page }) => {
  const panel = await openControls(page, "code-kbd-and-blockquote");
  await page.locator("#control-code").fill("npm run build");
  await expect(panel.locator("code")).toHaveText("npm run build");
  await page.locator("#control-keyChord").fill("Shift");
  await expect(panel.locator("kbd").first()).toHaveText("Shift");
  await page.locator("#control-quotation").fill("Review the build output.");
  await expect(panel.getByRole("blockquote")).toHaveText("Review the build output.");
  await page.locator("#control-cite").fill("/build-guide");
  await expect(panel.getByRole("blockquote")).toHaveAttribute("cite", "/build-guide");
});

test("Icon and IconButton controls update the image and primary icon button", async ({ page }) => {
  const panel = await openControls(page, "icon-and-iconbutton");
  await page.locator("#control-iconLabel").fill("Ready");
  const image = panel.getByRole("img", { name: "Ready" });
  await page.locator("#control-iconSize").fill("24px");
  await expect(image).toHaveAttribute("width", "24px");
  await page.locator("#control-actionLabel").fill("Create item");
  const action = panel.getByRole("button", { name: "Create item" });
  await radio(page, "size", "lg").check();
  await expect(action).toHaveCSS("width", "44px");
  await radio(page, "variant", "outline").check();
  await expect(action).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await toggle(page, "disabled");
  await expect(action).toBeDisabled();
  await toggle(page, "loading");
  await expect(action).toHaveAttribute("aria-busy", "true");
});

test("Label and Link controls preserve input association and update navigation", async ({
  page,
}) => {
  const panel = await openControls(page, "label-and-link");
  await page.locator("#control-label").fill("Work email");
  await expect(panel.getByRole("textbox", { name: "Work email" })).toBeVisible();
  await page.locator("#control-linkText").fill("Terms");
  const link = panel.getByRole("link", { name: "Terms" });
  await page.locator("#control-href").fill("/terms");
  await expect(link).toHaveAttribute("href", "/terms");
  await radio(page, "target", "_blank").check();
  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link).toHaveAttribute("rel", "noopener");
});
