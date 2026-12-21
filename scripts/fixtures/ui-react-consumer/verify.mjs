import assert from "node:assert/strict";
import { readFileSync, realpathSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { chromium } from "playwright-core";
import { build, preview } from "vite";

const requireFromApp = createRequire(import.meta.url);
const uiEntry = import.meta.resolve("@rittick/ui");
assert.equal(
  realpathSync(fileURLToPath(new URL("../", uiEntry))),
  fileURLToPath(new URL("./node_modules/@rittick/ui", import.meta.url)),
  "The package must resolve inside the standalone installation",
);
assert.equal(createRequire(uiEntry).resolve("react"), requireFromApp.resolve("react"));
assert.equal(createRequire(uiEntry).resolve("react-dom"), requireFromApp.resolve("react-dom"));
assert.throws(() => requireFromApp.resolve("tailwindcss"), { code: "MODULE_NOT_FOUND" });
assert.throws(() => requireFromApp.resolve("@tailwindcss/cli"), { code: "MODULE_NOT_FOUND" });
assert.ok(import.meta.resolve("@rittick/ui/styles.css").endsWith("/dist/styles.css"));
await assert.rejects(import("@rittick/ui/dist/theme/theme-provider.js"), {
  code: "ERR_PACKAGE_PATH_NOT_EXPORTED",
});

const { markup, renderMilliseconds } = await import("./dist-server/server.js");
assert.match(markup, /Packed UI consumer/u);
const html = readFileSync(new URL("./dist/index.html", import.meta.url), "utf8");
assert.ok(html.includes('<div id="root"></div>'));
writeFileSync(
  new URL("./dist/ssr.html", import.meta.url),
  html.replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`),
);

await build({
  logLevel: "warn",
  build: {
    write: false,
    rolldownOptions: {
      input: "\0rittick-tree-shaking",
      plugins: [
        {
          name: "rittick-consumer-tree-shaking",
          resolveId(id) {
            if (id === "\0rittick-tree-shaking") return id;
            if (id === "@rittick/ui") return fileURLToPath(uiEntry);
          },
          load(id) {
            if (id === "\0rittick-tree-shaking") {
              return 'import { Button } from "@rittick/ui"; globalThis.rittickButton = Button;';
            }
          },
          generateBundle(_options, bundle) {
            const modules = Object.values(bundle)
              .filter((asset) => asset.type === "chunk")
              .flatMap((chunk) => Object.entries(chunk.modules))
              .filter(([, module]) => module.renderedLength > 0)
              .map(([id]) => id.replaceAll("\\", "/"));
            assert.ok(modules.some((id) => id.endsWith("/dist/components/button.js")));
            assert.ok(!modules.some((id) => id.endsWith("/dist/components/dialog.js")));
            const bytes = Object.values(bundle)
              .filter((asset) => asset.type === "chunk")
              .reduce((total, chunk) => total + gzipSync(chunk.code).length, 0);
            console.log(`Button consumer JavaScript bundle: ${bytes} bytes gzipped`);
          },
        },
      ],
    },
  },
});

const server = await preview({ preview: { host: "127.0.0.1", port: 0, strictPort: true } });
try {
  const address = server.httpServer.address();
  assert.ok(address && typeof address === "object");
  const browser = await chromium.launch({ channel: process.env.RITTICK_BROWSER_CHANNEL });
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 600 } });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(`http://127.0.0.1:${address.port}`);

    const heading = page.getByRole("heading", { name: "Packed UI consumer", level: 1 });
    await heading.waitFor();
    const headingStyles = await heading.evaluate((element) => {
      const style = globalThis.getComputedStyle(element);
      return [style.fontSize, style.letterSpacing];
    });
    assert.deepEqual(headingStyles, ["32px", "1.28px"]);
    await page.getByText("light", { exact: true }).waitFor();
    await page.getByText("Default style: claymorphism", { exact: true }).waitFor();
    await page.getByText("Nested style: glassmorphism", { exact: true }).waitFor();

    const text = page.getByText("Nested style: glassmorphism", { exact: true });
    const textColor = () => text.evaluate((element) => globalThis.getComputedStyle(element).color);
    assert.equal(await textColor(), "rgb(71, 85, 105)");
    const scope = page.getByRole("main");
    const surfaceColor = () =>
      scope.evaluate((element) => globalThis.getComputedStyle(element).backgroundColor);
    assert.equal(await surfaceColor(), "rgb(248, 250, 252)");
    assert.equal(await page.evaluate(() => globalThis.document.documentElement.scrollWidth), 320);
    const code = scope.locator("code");
    assert.match(
      await code.evaluate((element) => globalThis.getComputedStyle(element).fontFamily),
      /Consolas/u,
    );
    const keycap = scope.locator("kbd");
    assert.equal(
      await keycap.evaluate((element) => globalThis.getComputedStyle(element).borderTopWidth),
      "2px",
    );
    const quote = scope.locator('blockquote[cite="/source"]');
    assert.equal(
      await quote.evaluate(
        (element) => globalThis.getComputedStyle(element).borderInlineStartStyle,
      ),
      "double",
    );
    const card = page.getByRole("article", { name: "Plan overview" });
    assert.equal(await card.getByRole("heading", { level: 2, name: "Plan overview" }).count(), 1);
    assert.deepEqual(
      await card.evaluate((element) => {
        const css = globalThis.getComputedStyle(element);
        return [css.display, css.gap, css.backdropFilter];
      }),
      ["grid", "16px", "blur(12px)"],
    );
    const contributors = page.getByRole("group", { name: "Contributors" });
    const portrait = contributors.getByRole("img", { name: "Ada Lovelace" });
    await portrait.locator('[data-rittick-avatar-image="loaded"]').waitFor();
    const fallback = contributors.getByRole("img", { name: "Grace Hopper" });
    await fallback.getByText("GH").waitFor();
    const failedImage = fallback.locator("img");
    await page.waitForFunction(() => {
      const image = globalThis.document.querySelector('img[src="data:image/png,invalid"]');
      return image?.complete && image.naturalWidth === 0;
    });
    assert.equal(await failedImage.isVisible(), false);
    assert.equal(
      await contributors.getByRole("img", { name: "1 more person" }).textContent(),
      "+1",
    );
    const media = page.locator("#consumer-media");
    const mediaImage = media.getByRole("img", { name: "Responsive sample" });
    await mediaImage.evaluate((image) => image.decode());
    const frameBounds = await media.boundingBox();
    assert.ok(frameBounds.width > 0 && frameBounds.width <= 320);
    assert.equal(frameBounds.width / frameBounds.height, 2);
    assert.deepEqual(await mediaImage.boundingBox(), frameBounds);
    assert.deepEqual(
      await mediaImage.evaluate((image) => [
        image.currentSrc.startsWith("data:image/gif;"),
        globalThis.getComputedStyle(image).objectFit,
      ]),
      [true, "contain"],
    );
    const outside = page.locator("#consumer-content");
    assert.deepEqual(
      await outside.evaluate((element) => {
        const style = globalThis.getComputedStyle(element);
        return [style.backgroundColor, style.boxSizing];
      }),
      ["rgba(0, 0, 0, 0)", "content-box"],
    );

    const controls = scope.getByTestId("style-sample");
    const appearances = () =>
      controls.evaluateAll((elements) =>
        elements.map((element) => {
          const style = globalThis.getComputedStyle(element);
          return [style.borderRadius, style.boxShadow, style.backgroundImage, style.backdropFilter];
        }),
      );
    const lightAppearances = await appearances();
    assert.equal(new Set(lightAppearances.map((appearance) => JSON.stringify(appearance))).size, 6);
    assert.equal(lightAppearances[3][3], "blur(8px)");
    const control = controls.first();
    await control.hover();
    assert.equal(
      await control.evaluate((element) => globalThis.getComputedStyle(element).textDecorationLine),
      "none",
    );
    await page.mouse.move(0, 0);
    const loading = page.getByRole("button", { name: "Saving" });
    assert.ok(await loading.isDisabled());
    assert.equal(await loading.getAttribute("aria-busy"), "true");
    assert.equal(await control.getAttribute("type"), "button");
    assert.equal(
      await loading.evaluate((element) => globalThis.getComputedStyle(element).boxShadow),
      "none",
    );
    const field = page.getByRole("textbox", { name: "Email", exact: true });
    assert.equal(
      await field.evaluate((element) => globalThis.getComputedStyle(element).borderTopStyle),
      "dashed",
    );

    const toggle = page.getByRole("button", { name: "Toggle color mode" });
    await page.keyboard.press("Tab");
    assert.equal(
      await toggle.evaluate((element) => element === globalThis.document.activeElement),
      true,
    );
    assert.equal(
      await toggle.evaluate((element) => globalThis.getComputedStyle(element).outlineStyle),
      "solid",
    );
    await page.keyboard.press("Enter");
    await page.getByText("dark", { exact: true }).waitFor();
    assert.equal(await surfaceColor(), "rgb(15, 23, 42)");
    assert.equal(await textColor(), "rgb(203, 213, 225)");
    await page.getByText("Nested style: glassmorphism", { exact: true }).waitFor();
    assert.equal(
      new Set((await appearances()).map((appearance) => JSON.stringify(appearance))).size,
      6,
    );
    assert.equal(
      await field.evaluate((element) => globalThis.getComputedStyle(element).borderTopColor),
      "rgb(252, 165, 165)",
    );
    await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
    assert.equal(
      await control.evaluate((element) => globalThis.getComputedStyle(element).transitionDuration),
      "0s",
    );
    for (const [, shadow, texture, blur] of await appearances()) {
      assert.deepEqual([shadow, texture, blur], ["none", "none", "none"]);
    }
    const label = scope.locator('label[for="email-field"]');
    await label.click();
    assert.equal(
      await field.evaluate((element) => element === globalThis.document.activeElement),
      true,
    );
    const link = page.getByRole("link", { name: "Jump to email" });
    await page.keyboard.press("Tab");
    assert.equal(
      await link.evaluate((element) => element === globalThis.document.activeElement),
      true,
    );
    assert.deepEqual(
      await link.evaluate((element) => {
        const style = globalThis.getComputedStyle(element);
        return [style.outlineStyle, style.textDecorationLine];
      }),
      ["solid", "underline"],
    );
    await page.keyboard.press("Enter");
    await page.waitForURL(/#email-field$/u);
    const iconButton = page.getByRole("button", { name: "Add item", exact: true });
    const iconSize = await iconButton.boundingBox();
    assert.ok(iconSize && iconSize.width >= 24);
    assert.equal(iconSize.width, iconSize.height);
    assert.equal(await iconButton.locator("svg").getAttribute("aria-hidden"), "true");
    const busyIcon = page.getByRole("button", { name: "Adding item" });
    assert.ok(await busyIcon.isDisabled());
    assert.equal(await busyIcon.getAttribute("aria-busy"), "true");
    assert.equal(await busyIcon.locator("svg").isVisible(), false);
    const group = page.getByRole("group", { name: "Filters" });
    const unread = group.getByRole("button", { name: "Unread", pressed: true });
    const starred = group.getByRole("button", { name: "Starred" });
    assert.equal(
      await group.evaluate((element) => globalThis.getComputedStyle(element).flexDirection),
      "column",
    );
    assert.equal(
      await unread.evaluate((element) => globalThis.getComputedStyle(element).borderTopStyle),
      "dashed",
    );
    await unread.focus();
    await page.keyboard.press("Space");
    await group.getByRole("button", { name: "Unread", pressed: false }).waitFor();
    assert.equal(await starred.getAttribute("aria-pressed"), "false");
    await page.keyboard.press("Tab");
    assert.equal(
      await starred.evaluate((element) => element === globalThis.document.activeElement),
      true,
    );
    const storage = page.getByRole("region", { name: "Storage summary" });
    assert.equal(
      await storage.evaluate((element) => globalThis.getComputedStyle(element).padding),
      "16px",
    );
    assert.equal(await storage.getByRole("separator").count(), 1);
    const verticalRule = storage.locator('hr[aria-hidden="true"]');
    assert.equal(
      await verticalRule.evaluate(
        (element) => globalThis.getComputedStyle(element).borderInlineStartWidth,
      ),
      "1px",
    );
    assert.ok((await verticalRule.boundingBox()).height >= 16);
    const column = page.getByRole("region", { name: "Workspace layout" });
    assert.deepEqual(
      await column.evaluate((element) => {
        const css = globalThis.getComputedStyle(element);
        return [css.flexDirection, css.gap];
      }),
      ["column", "24px"],
    );
    const row = page.getByRole("group", { name: "Workspace indicators" });
    assert.deepEqual(
      await row.evaluate((element) => {
        const css = globalThis.getComputedStyle(element);
        return [css.flexDirection, css.flexWrap, css.gap];
      }),
      ["row", "wrap", "8px"],
    );
    const [, second] = await row.locator("span").all();
    const firstBox = await row.locator("span").first().boundingBox();
    const secondBox = await second.boundingBox();
    assert.ok(secondBox.y >= firstBox.y + firstBox.height + 8);
    assert.equal(
      await column
        .getByText("Team activity")
        .evaluate((element) => globalThis.getComputedStyle(element).gap),
      "0px",
    );
    const flex = page.getByRole("region", { name: "Flex and grid layout" });
    const grid = page.getByRole("region", { name: "Project counts" });
    assert.deepEqual(
      await flex.evaluate((element) => {
        const css = globalThis.getComputedStyle(element);
        return [css.display, css.flexDirection, css.gap, css.alignItems];
      }),
      ["flex", "column", "8px", "stretch"],
    );
    assert.deepEqual(
      await grid.evaluate((element) => {
        const css = globalThis.getComputedStyle(element);
        return [css.display, css.gridTemplateColumns.split(" ").length, css.gap, css.justifyItems];
      }),
      ["grid", 2, "8px", "center"],
    );
    const container = page.getByRole("region", { name: "Container layout" });
    assert.equal(
      await container.evaluate(
        (element) => globalThis.getComputedStyle(element).paddingInlineStart,
      ),
      "16px",
    );
    const fixed = container.locator('[data-rittick-spacer="fixed"]');
    const flexible = container.locator('[data-rittick-spacer="flexible"]');
    assert.equal((await fixed.boundingBox()).height, 12);
    assert.ok((await flexible.boundingBox()).width > 100);
    await page.setViewportSize({ width: 1440, height: 900 });
    assert.equal((await container.boundingBox()).width, 640);
    assert.equal(
      await container.evaluate(
        (element) => globalThis.getComputedStyle(element).paddingInlineStart,
      ),
      "32px",
    );
    const activity = page.getByRole("region", { name: "Activity log" });
    await activity.focus();
    await page.keyboard.press("ArrowDown");
    await page.waitForFunction(() => globalThis.document.activeElement?.scrollTop > 0);
    assert.deepEqual(
      await activity.evaluate((element) => {
        const css = globalThis.getComputedStyle(element);
        return [element.tabIndex, element.clientHeight, css.overflowX, css.overflowY];
      }),
      [0, 64, "hidden", "auto"],
    );
    const form = page.getByRole("form", { name: "Contact preferences" });
    const contactDetails = form.getByRole("group", { name: "Contact details" });
    const email = contactDetails.getByRole("textbox", { name: "Work email" });
    assert.equal(await email.getAttribute("data-rittick-visual-style"), "neubrutalism");
    assert.equal(
      await email.evaluate((element) => globalThis.getComputedStyle(element).borderTopStyle),
      "dashed",
    );
    await contactDetails.locator("label").click();
    assert.equal(
      await email.evaluate((element) => element === globalThis.document.activeElement),
      true,
    );
    assert.deepEqual(
      await email.evaluate((element) => [
        element.validity.valueMissing,
        element.getAttribute("aria-invalid"),
        element
          .getAttribute("aria-describedby")
          .split(" ")
          .map((id) => globalThis.document.getElementById(id).textContent),
      ]),
      [true, "true", ["Use your work address.", "Enter an email."]],
    );
    await email.fill("alex@example.com");
    assert.equal(
      await form.evaluate((element) => new globalThis.FormData(element).get("workEmail")),
      "alex@example.com",
    );
    const credentialsForm = page.getByRole("form", { name: "Account security" });
    const password = credentialsForm.getByLabel("New password (required)", { exact: true });
    const showPassword = credentialsForm.getByRole("button", { name: "Show password" });
    assert.equal(await password.getAttribute("type"), "password");
    assert.equal(await password.getAttribute("autocomplete"), "new-password");
    assert.equal(await showPassword.getAttribute("type"), "button");
    assert.equal(
      await showPassword.getAttribute("aria-controls"),
      await password.getAttribute("id"),
    );
    await password.fill("example-only");
    await showPassword.click();
    assert.equal(await password.getAttribute("type"), "text");
    await credentialsForm.getByRole("button", { name: "Hide password" }).click();
    assert.equal(await password.getAttribute("type"), "password");
    assert.equal(
      await credentialsForm.evaluate((element) =>
        new globalThis.FormData(element).get("newPassword"),
      ),
      "example-only",
    );
    const projectTools = page.getByRole("form", { name: "Project tools" });
    const projectSearch = projectTools.getByRole("searchbox", { name: "Search projects" });
    const projectNotes = projectTools.getByRole("textbox", { name: "Project notes" });
    assert.equal(await projectSearch.getAttribute("type"), "search");
    assert.equal(await projectNotes.getAttribute("rows"), "3");
    assert.equal(
      await projectNotes.evaluate((element) => globalThis.getComputedStyle(element).resize),
      "vertical",
    );
    await projectSearch.fill("Atlas");
    await projectNotes.fill("First\nSecond");
    assert.deepEqual(
      await projectTools.evaluate((element) => [...new globalThis.FormData(element).entries()]),
      [
        ["query", "Atlas"],
        ["notes", "First\nSecond"],
      ],
    );
    const pricing = page.getByRole("form", { name: "Pricing" });
    const price = pricing.getByRole("spinbutton", { name: "Unit price" });
    assert.equal(await pricing.getByText("USD", { exact: true }).isVisible(), true);
    await price.focus();
    await page.keyboard.press("ArrowUp");
    assert.equal(
      await pricing.evaluate((element) => new globalThis.FormData(element).get("price")),
      "3",
    );
    await price.fill("2.75");
    assert.equal(await price.evaluate((element) => element.validity.stepMismatch), true);
    const notificationSettings = page.getByRole("form", { name: "Notification settings" });
    const channels = notificationSettings.getByRole("group", { name: "Delivery channels" });
    const pushDelivery = channels.getByRole("checkbox", { name: "Push delivery" });
    assert.equal(await pushDelivery.getAttribute("name"), "channels");
    await pushDelivery.focus();
    await page.keyboard.press("Space");
    assert.deepEqual(
      await notificationSettings.evaluate((element) =>
        new globalThis.FormData(element).getAll("channels"),
      ),
      ["email", "push"],
    );
    const shipping = page.getByRole("form", { name: "Shipping preferences" });
    const delivery = shipping.getByRole("radiogroup", { name: "Delivery method" });
    const standardDelivery = delivery.getByRole("radio", { name: "Standard delivery" });
    const expressDelivery = delivery.getByRole("radio", { name: "Express delivery" });
    assert.equal(await standardDelivery.isChecked(), true);
    await standardDelivery.focus();
    await page.keyboard.press("ArrowDown");
    assert.equal(await expressDelivery.isChecked(), true);
    assert.equal(await standardDelivery.isChecked(), false);
    assert.equal(
      await shipping.evaluate((element) => new globalThis.FormData(element).get("delivery")),
      "express",
    );
    const appearanceSettings = page.getByRole("form", { name: "Appearance preferences" });
    const compactLayout = appearanceSettings.getByRole("switch", { name: "Compact layout" });
    await compactLayout.focus();
    await page.keyboard.press("Space");
    assert.equal(await compactLayout.isChecked(), true);
    assert.equal(
      await appearanceSettings.evaluate((element) =>
        new globalThis.FormData(element).get("compact"),
      ),
      "enabled",
    );
    const languageForm = page.getByRole("form", { name: "Language preferences" });
    const language = languageForm.getByRole("combobox", { name: "Language" });
    await language.selectOption("fr");
    assert.equal(
      await languageForm.evaluate((element) => new globalThis.FormData(element).get("language")),
      "fr",
    );
    const regionForm = page.getByRole("form", { name: "Region preferences" });
    const primaryRegion = regionForm.getByRole("combobox", { name: "Primary region" });
    await primaryRegion.fill("Eur");
    await primaryRegion.press("ArrowDown");
    await primaryRegion.press("Enter");
    await regionForm.getByRole("listbox", { name: "Other regions" }).selectOption(["eu", "us"]);
    assert.deepEqual(
      await regionForm.evaluate((element) => [...new globalThis.FormData(element).entries()]),
      [
        ["primaryRegion", "eu"],
        ["regions", "eu"],
        ["regions", "us"],
      ],
    );
    const budget = page.getByRole("form", { name: "Budget preferences" });
    await budget.getByRole("slider", { name: "Minimum" }).press("End");
    assert.deepEqual(
      await budget.evaluate((element) => [...new globalThis.FormData(element).entries()]),
      [
        ["from", "8"],
        ["to", "8"],
      ],
    );
    const preferenceTabs = page.getByRole("tablist", { name: "Preferences" });
    assert.equal(
      await preferenceTabs.evaluate((element) => globalThis.getComputedStyle(element).display),
      "flex",
    );
    await preferenceTabs.getByRole("tab", { name: "Account" }).click();
    const accountPanel = page.getByRole("tabpanel", { name: "Account" });
    await accountPanel.waitFor();
    assert.equal(await accountPanel.textContent(), "Account options");

    const notifications = page.getByRole("region", { name: "Notifications (F8)" });
    const saved = notifications.getByText("Preferences saved");
    await saved.waitFor();
    assert.equal(
      await notifications
        .locator("ol")
        .evaluate((element) => globalThis.getComputedStyle(element).position),
      "fixed",
    );
    await notifications.getByRole("button", { name: "Dismiss saved preferences" }).click();
    await saved.waitFor({ state: "hidden" });

    const detailsTrigger = page.getByRole("button", { name: "Open preference details" });
    await detailsTrigger.click();
    const details = page.getByRole("dialog", { name: "Preference details" });
    await details.waitFor();
    assert.equal(
      await details.evaluate((element) => globalThis.getComputedStyle(element).position),
      "fixed",
    );
    await details.getByRole("button", { name: "Close preference details" }).click();
    await details.waitFor({ state: "hidden" });

    const spinner = page.getByRole("status", { name: "Loading preferences" });
    assert.equal(
      await spinner.evaluate((element) => globalThis.getComputedStyle(element).width),
      "16px",
    );
    const alert = page.getByRole("status").filter({ hasText: "Display preferences saved." });
    assert.equal(
      await alert.evaluate(
        (element) => globalThis.getComputedStyle(element).borderInlineStartWidth,
      ),
      "4px",
    );

    const feedback = page.getByRole("form", { name: "Display feedback" });
    await feedback.getByRole("radio", { name: "List", exact: true }).press("ArrowRight");
    await feedback.getByRole("radio", { name: "4 of 5 stars" }).click();
    assert.deepEqual(
      await feedback.evaluate((element) => [...new globalThis.FormData(element).entries()]),
      [
        ["layout", "grid"],
        ["rating", "4"],
      ],
    );
    const entries = page.getByRole("form", { name: "Entry examples" });
    await entries.getByRole("textbox", { name: "Example code" }).fill("012-345");
    const tags = entries.getByRole("textbox", { name: "Example tags" });
    await tags.fill("UI");
    await tags.press("Enter");
    assert.deepEqual(
      await entries.evaluate((element) => [...new globalThis.FormData(element).entries()]),
      [
        ["code", "012345"],
        ["tag", "Docs"],
        ["tag", "UI"],
      ],
    );
    assert.deepEqual(errors, []);

    const baseURL = `http://127.0.0.1:${address.port}`;
    const serverPage = await browser.newPage({ javaScriptEnabled: false });
    await serverPage.goto(`${baseURL}/ssr.html`);
    await serverPage.getByRole("heading", { name: "Packed UI consumer" }).waitFor();
    await serverPage.close();

    const hydrated = await browser.newPage();
    hydrated.on("pageerror", (error) => errors.push(error.message));
    await hydrated.addInitScript(() => {
      new globalThis.MutationObserver((_records, observer) => {
        const heading = globalThis.document.querySelector("#root h1");
        if (heading) {
          globalThis.rittickServerHeading = heading;
          observer.disconnect();
        }
      }).observe(globalThis.document, { childList: true, subtree: true });
    });
    await hydrated.goto(`${baseURL}/ssr.html`);
    await hydrated.getByRole("button", { name: "Toggle color mode" }).click();
    await hydrated.getByText("dark", { exact: true }).waitFor();
    assert.ok(
      await hydrated
        .locator("#root h1")
        .evaluate((heading) => heading === globalThis.rittickServerHeading),
    );
    assert.deepEqual(errors, []);

    const hydrationMilliseconds = await hydrated.evaluate(
      () => globalThis.performance.getEntriesByName("rittick-hydration")[0]?.duration,
    );
    assert.ok(Number.isFinite(hydrationMilliseconds), "Expected a hydration measurement");
    console.log(
      `React server render: ${renderMilliseconds.toFixed(1)} ms; hydration: ${hydrationMilliseconds.toFixed(1)} ms`,
    );
    console.log(`Packed React SPA and SSR consumer passed in Chromium ${browser.version()}`);
  } finally {
    await browser.close();
  }
} finally {
  await server.close();
}
