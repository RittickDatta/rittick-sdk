import assert from "node:assert/strict";
import { realpathSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { preview } from "vite";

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

    await page.getByRole("heading", { name: "Packed UI consumer" }).waitFor();
    await page.getByText("light", { exact: true }).waitFor();
    await page.getByText("Default style: claymorphism", { exact: true }).waitFor();
    await page.getByText("Nested style: glassmorphism", { exact: true }).waitFor();

    const scope = page.getByRole("main");
    const surfaceColor = () =>
      scope.evaluate((element) => globalThis.getComputedStyle(element).backgroundColor);
    assert.equal(await surfaceColor(), "rgb(248, 250, 252)");
    assert.equal(await page.evaluate(() => globalThis.document.documentElement.scrollWidth), 320);
    const outside = page.locator("#consumer-content");
    assert.deepEqual(
      await outside.evaluate((element) => {
        const style = globalThis.getComputedStyle(element);
        return [style.backgroundColor, style.boxSizing];
      }),
      ["rgba(0, 0, 0, 0)", "content-box"],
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
    await page.getByText("Nested style: glassmorphism", { exact: true }).waitFor();
    assert.deepEqual(errors, []);

    console.log(`Packed React consumer passed in Chromium ${browser.version()}`);
  } finally {
    await browser.close();
  }
} finally {
  await server.close();
}
