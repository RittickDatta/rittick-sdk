import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const packageRoot = new URL("../packages/ui/", import.meta.url);

const manifest = JSON.parse(readFileSync(new URL("package.json", packageRoot), "utf8"));

assert.equal(manifest.name, "@rittick/ui");
assert.equal(manifest.private, true);
assert.equal(manifest.type, "module");
assert.equal(manifest.engines.node, "^22 || ^24");

assert.deepEqual(manifest.exports, {
  ".": {
    types: "./dist/index.d.ts",
    import: "./dist/index.js",
  },
  "./styles.css": {
    types: "./dist/styles.css.d.ts",
    default: "./dist/styles.css",
  },
});

assert.equal(manifest.main, manifest.exports["."].import);

assert.equal(manifest.types, manifest.exports["."].types);

assert.deepEqual(manifest.files, ["dist"]);
assert.deepEqual(manifest.sideEffects, ["**/*.css"]);

assert.equal(manifest.peerDependencies.react, "^19.0.0");
assert.equal(manifest.peerDependencies["react-dom"], "^19.0.0");

for (const dependency of ["react", "react-dom", "tailwindcss", "@tailwindcss/cli"]) {
  assert.ok(
    !Object.hasOwn(manifest.dependencies ?? {}, dependency),
    `${dependency} is not a runtime dependency`,
  );
}

const expectedFiles = [
  "components",
  "index.d.ts",
  "index.js",
  "index.js.map",
  "styles.css",
  "styles.css.d.ts",
  "styling.d.ts",
  "styling.js",
  "styling.js.map",
  "theme",
];

const distDirectory = new URL("dist/", packageRoot);

assert.ok(existsSync(distDirectory), "Build output is missing. Run npm run build first.");

const actualFiles = readdirSync(fileURLToPath(distDirectory)).sort();

assert.deepEqual(actualFiles, expectedFiles, "Unexpected files in the UI-003 build output");
const componentFiles = readdirSync(fileURLToPath(new URL("components/", distDirectory))).sort();
assert.deepEqual(componentFiles, [
  "alert.d.ts",
  "alert.js",
  "alert.js.map",
  "aspect-ratio.d.ts",
  "aspect-ratio.js",
  "aspect-ratio.js.map",
  "avatar-group.d.ts",
  "avatar-group.js",
  "avatar-group.js.map",
  "avatar.d.ts",
  "avatar.js",
  "avatar.js.map",
  "blockquote.d.ts",
  "blockquote.js",
  "blockquote.js.map",
  "box.d.ts",
  "box.js",
  "box.js.map",
  "button-group.d.ts",
  "button-group.js",
  "button-group.js.map",
  "button.d.ts",
  "button.js",
  "button.js.map",
  "card.d.ts",
  "card.js",
  "card.js.map",
  "checkbox-group.d.ts",
  "checkbox-group.js",
  "checkbox-group.js.map",
  "checkbox.d.ts",
  "checkbox.js",
  "checkbox.js.map",
  "code.d.ts",
  "code.js",
  "code.js.map",
  "combobox.d.ts",
  "combobox.js",
  "combobox.js.map",
  "container.d.ts",
  "container.js",
  "container.js.map",
  "dialog.d.ts",
  "dialog.js",
  "dialog.js.map",
  "field.d.ts",
  "field.js",
  "field.js.map",
  "fieldset.d.ts",
  "fieldset.js",
  "fieldset.js.map",
  "flex.d.ts",
  "flex.js",
  "flex.js.map",
  "grid.d.ts",
  "grid.js",
  "grid.js.map",
  "heading.d.ts",
  "heading.js",
  "heading.js.map",
  "icon-button.d.ts",
  "icon-button.js",
  "icon-button.js.map",
  "icon.d.ts",
  "icon.js",
  "icon.js.map",
  "image.d.ts",
  "image.js",
  "image.js.map",
  "input-group.d.ts",
  "input-group.js",
  "input-group.js.map",
  "input.d.ts",
  "input.js",
  "input.js.map",
  "kbd.d.ts",
  "kbd.js",
  "kbd.js.map",
  "label.d.ts",
  "label.js",
  "label.js.map",
  "link.d.ts",
  "link.js",
  "link.js.map",
  "multi-select.d.ts",
  "multi-select.js",
  "multi-select.js.map",
  "number-input.d.ts",
  "number-input.js",
  "number-input.js.map",
  "otp-input.d.ts",
  "otp-input.js",
  "otp-input.js.map",
  "password-input.d.ts",
  "password-input.js",
  "password-input.js.map",
  "radio-group.d.ts",
  "radio-group.js",
  "radio-group.js.map",
  "range-slider.d.ts",
  "range-slider.js",
  "range-slider.js.map",
  "rating-input.d.ts",
  "rating-input.js",
  "rating-input.js.map",
  "scroll-area.d.ts",
  "scroll-area.js",
  "scroll-area.js.map",
  "search-input.d.ts",
  "search-input.js",
  "search-input.js.map",
  "segmented-control.d.ts",
  "segmented-control.js",
  "segmented-control.js.map",
  "select.d.ts",
  "select.js",
  "select.js.map",
  "separator.d.ts",
  "separator.js",
  "separator.js.map",
  "slider.d.ts",
  "slider.js",
  "slider.js.map",
  "spacer.d.ts",
  "spacer.js",
  "spacer.js.map",
  "spinner.d.ts",
  "spinner.js",
  "spinner.js.map",
  "stack.d.ts",
  "stack.js",
  "stack.js.map",
  "switch.d.ts",
  "switch.js",
  "switch.js.map",
  "tabs.d.ts",
  "tabs.js",
  "tabs.js.map",
  "tag-input.d.ts",
  "tag-input.js",
  "tag-input.js.map",
  "text.d.ts",
  "text.js",
  "text.js.map",
  "textarea.d.ts",
  "textarea.js",
  "textarea.js.map",
  "toggle-button.d.ts",
  "toggle-button.js",
  "toggle-button.js.map",
]);
const themeFiles = readdirSync(fileURLToPath(new URL("theme/", distDirectory))).sort();
assert.deepEqual(themeFiles, [
  "color-modes.d.ts",
  "color-modes.js",
  "color-modes.js.map",
  "theme-portal.d.ts",
  "theme-portal.js",
  "theme-portal.js.map",
  "theme-provider.d.ts",
  "theme-provider.js",
  "theme-provider.js.map",
  "theme-scope.d.ts",
  "theme-scope.js",
  "theme-scope.js.map",
  "tokens.d.ts",
  "tokens.js",
  "tokens.js.map",
  "visual-style-recipe.d.ts",
  "visual-style-recipe.js",
  "visual-style-recipe.js.map",
]);

for (const target of Object.values(manifest.exports).flatMap(Object.values)) {
  assert.ok(existsSync(new URL(target, packageRoot)), `Missing package export: ${target}`);
}

const cssUrl = new URL(manifest.exports["./styles.css"].default, packageRoot);
assert.equal(import.meta.resolve("@rittick/ui/styles.css"), cssUrl.href);

const stylesheet = readFileSync(cssUrl, "utf8")
  .replace(/\/\*[\s\S]*?\*\//gu, "")
  .trim();
assert.doesNotMatch(stylesheet, /@(?:import|apply|theme|variant)\b/u);
const spinnerKeyframes = /@keyframes rittick-spinner-rotate\s*\{\s*to\s*\{[^{}]+\}\s*\}/u;
assert.match(stylesheet, spinnerKeyframes);
const selectors = new Set(
  [...stylesheet.replace(spinnerKeyframes, "").matchAll(/([^{}]+)\{/gu)]
    .map(([, selector]) => selector.trim().replace(/["']/gu, ""))
    .filter((selector) => !selector.startsWith("@"))
    .flatMap((selector) => selector.split(",")),
);
assert.deepEqual(
  selectors,
  new Set([
    "[data-rittick-appearance][data-rittick-visual-style]",
    ...["neumorphism", "skeuomorphism", "glassmorphism", "cyberpunk", "neubrutalism"].map(
      (style) => `[data-rittick-appearance][data-rittick-visual-style=${style}]`,
    ),
    "[data-rittick-appearance]",
    "[data-rittick-appearance=surface]",
    "[data-rittick-appearance=control]",
    "[data-rittick-appearance=field]",
    "[data-rittick-appearance=control]:enabled:not([aria-busy=true]):hover",
    "[data-rittick-appearance=control]:enabled:not([aria-busy=true]):active",
    "[data-rittick-appearance=control][aria-busy=true]",
    "[data-rittick-appearance=control]:disabled",
    "[data-rittick-appearance=field]:disabled",
    "[data-rittick-appearance=field][aria-invalid=true]:enabled",
    "[data-rittick-typography]",
    "[data-rittick-typography][data-rittick-tone=muted]",
    "[data-rittick-typography=text]",
    "[data-rittick-typography=text][data-rittick-size=sm]",
    "[data-rittick-typography=text][data-rittick-size=lg]",
    "[data-rittick-typography=heading]",
    "[data-rittick-typography=heading][data-rittick-size=sm]",
    "[data-rittick-typography=heading][data-rittick-size=lg]",
    "[data-rittick-typography=heading][data-rittick-visual-style=cyberpunk]",
    "[data-rittick-typography=heading][data-rittick-visual-style=neubrutalism]",
    "[data-rittick-typography=label]",
    "[data-rittick-typography=link]",
    "[data-rittick-typography=link]:hover",
    "[data-rittick-typography=link][data-rittick-visual-style=neubrutalism]",
    "[data-rittick-typography=code]",
    "[data-rittick-typography=kbd]",
    "[data-rittick-typography=blockquote]",
    "[data-rittick-typography=kbd][data-rittick-visual-style=neubrutalism]",
    "[data-rittick-typography=blockquote][data-rittick-visual-style=cyberpunk]",
    "[data-rittick-button]",
    "[data-rittick-button][data-rittick-size=sm]",
    "[data-rittick-button][data-rittick-size=lg]",
    "[data-rittick-button][data-rittick-variant=outline]",
    "[data-rittick-button-loading]",
    "[data-rittick-icon-button]",
    "[data-rittick-icon-button][data-rittick-size=sm]",
    "[data-rittick-icon-button][data-rittick-size=lg]",
    "[data-rittick-icon-slot]",
    "[data-rittick-icon-button][aria-busy=true]:has([data-rittick-button-loading]) [data-rittick-icon-slot]",
    "[data-rittick-icon-button] [data-rittick-button-loading]",
    "[data-rittick-button-group]",
    "[data-rittick-button-group=vertical]",
    "[data-rittick-toggle-button][aria-pressed=true]",
    "[data-rittick-toggle-button][aria-pressed=true]:enabled:not(:active)",
    "[data-rittick-box]",
    "[data-rittick-box][data-rittick-padding=sm]",
    "[data-rittick-box][data-rittick-padding=md]",
    "[data-rittick-box][data-rittick-padding=lg]",
    "[data-rittick-separator]",
    "[data-rittick-separator=horizontal]",
    "[data-rittick-separator=vertical]",
    "[data-rittick-stack]",
    "[data-rittick-stack=row]",
    "[data-rittick-stack][data-rittick-wrap]",
    "[data-rittick-stack][data-rittick-gap=none]",
    "[data-rittick-stack][data-rittick-gap=sm]",
    "[data-rittick-stack][data-rittick-gap=lg]",
    "[data-rittick-grid]",
    "[data-rittick-grid][data-rittick-gap=none]",
    "[data-rittick-grid][data-rittick-gap=sm]",
    "[data-rittick-grid][data-rittick-gap=lg]",
    "[data-rittick-container-frame]",
    "[data-rittick-spacer=flexible]",
    "[data-rittick-spacer=fixed]",
    "[data-rittick-card]",
    "[data-rittick-aspect-ratio]",
    "[data-rittick-scroll-area]",
    "[data-rittick-scroll-area=x]",
    "[data-rittick-scroll-area=y]",
    "[data-rittick-field-error]",
    "[data-rittick-input]",
    "[data-rittick-select]",
    "[data-rittick-alert]",
    "[data-rittick-alert=danger]",
    "[data-rittick-alert=success]",
    "[data-rittick-alert=warning]",
    "[data-rittick-dialog-content]",
    "[data-rittick-tabs-trigger]",
    "[data-rittick-tabs-trigger]:disabled",
    "[data-rittick-tabs-trigger][data-state=active]",
    "[data-rittick-tabs-list]",
    "[data-rittick-tabs-list][data-orientation=vertical]",
    "[data-rittick-tabs-content]",
    "[data-rittick-dialog-overlay]",
    "[data-rittick-spinner]",
    "[data-rittick-spinner=lg]",
    "[data-rittick-spinner=sm]",
    "[data-rittick-tag-input]",
    "[data-rittick-tag-input]>[data-rittick-input]",
    "[data-rittick-tag-list]",
    "[data-rittick-tag]",
    "[data-rittick-slider]",
    "[data-rittick-choice-row]",
    "[data-rittick-choice]",
    "[data-rittick-choice]>[data-rittick-radio]",
    "[data-rittick-choice-face]",
    "[data-rittick-choice]>:checked+[data-rittick-choice-face]",
    "[data-rittick-rating-choice]>[data-rittick-choice-face]",
    "[data-rittick-rating-choice]:has(~[data-rittick-rating-choice]>:checked)>[data-rittick-choice-face]",
    "[data-rittick-rating-choice]>:checked+[data-rittick-choice-face]",
    "[data-rittick-choice]>:focus-visible+[data-rittick-choice-face]",
    "[data-rittick-choice]>:disabled+[data-rittick-choice-face]",
    "[data-rittick-choice]>:disabled",
    "[data-rittick-combobox]",
    "[data-rittick-combobox]>[data-rittick-input]",
    "[data-rittick-combobox-popup]",
    "[data-rittick-combobox-list]",
    "[data-rittick-combobox-list]>[role=option]",
    "[data-rittick-combobox-list]>[aria-disabled=true]",
    "[data-rittick-combobox-list]>[aria-selected=true]",
    "[data-rittick-combobox-active]",
    "[data-rittick-input]::placeholder",
    "[data-rittick-input-group]",
    "[data-rittick-checkbox]",
    "[data-rittick-radio]",
    "[data-rittick-switch]",
    "[data-rittick-switch-input]",
    "[data-rittick-switch-track]",
    "[data-rittick-switch-thumb]",
    "[data-rittick-switch-input]:checked+[data-rittick-switch-track]",
    "[data-rittick-switch-input]:focus-visible+[data-rittick-switch-track]",
    "[data-rittick-switch-input]:disabled",
    "[data-rittick-switch-input]:disabled+[data-rittick-switch-track]",
    "[data-rittick-input-group-slot]",
    "[data-rittick-input-group-slot]:empty",
    "[data-rittick-input-group-slot=control]",
    "[data-rittick-input-group-slot=control]>[data-rittick-appearance=field]",
    "[data-rittick-textarea]",
    "[data-rittick-textarea]::placeholder",
    "[data-rittick-password-input]",
    "[data-rittick-password-input]>[data-rittick-input]",
    "[data-rittick-fieldset]",
    "[data-rittick-aspect-ratio]>[data-rittick-image]",
    "[data-rittick-image]",
    "[data-rittick-image][data-rittick-image-fit=contain]",
    "[data-rittick-image][data-rittick-image-fit=cover]",
    "[data-rittick-image][data-rittick-image-fit=fill]",
    "[data-rittick-image][data-rittick-image-fit=none]",
    "[data-rittick-image][data-rittick-image-fit=scale-down]",
    "[data-rittick-avatar]",
    "[data-rittick-avatar=sm]",
    "[data-rittick-avatar=lg]",
    "[data-rittick-avatar-image]",
    "[data-rittick-avatar-image=pending]",
    "[data-rittick-avatar-group]",
    "[data-rittick-theme]",
    "[data-rittick-container]",
    "[data-rittick-focus]:focus-visible",
    "[data-rittick-target]",
    "[data-rittick-motion-preference=reduce]",
    "[data-rittick-motion-preference=full]",
    "[data-rittick-motion-preference=system]",
    "[data-rittick-motion]",
  ]),
  "Compiled CSS must contain only opt-in library selectors",
);

const scope = stylesheet.match(/\[data-rittick-theme\]\s*\{([^{}]+)\}/u);
assert.ok(scope, "Compiled CSS must retain the scoped base rule");
assert.match(scope[1], /background-color:\s*var\(--rittick-background,/u);
assert.match(scope[1], /font-family:\s*var\(--rittick-font-family,/u);
assert.match(scope[1], /(?:^|;)\s*color:\s*var\(--rittick-foreground,/u);
assert.match(stylesheet, /@media\s*\(min-width:\s*40rem\)/u);
assert.match(stylesheet, /@media\s*\(min-width:\s*64rem\)/u);
assert.match(stylesheet, /@media\s*\(forced-colors:\s*active\)/u);
assert.match(stylesheet, /@media\s*\(prefers-reduced-motion:\s*reduce\)/u);

const sourceMap = JSON.parse(readFileSync(new URL("dist/index.js.map", packageRoot), "utf8"));

assert.equal(sourceMap.version, 3);
assert.ok(sourceMap.sources.includes("../src/index.ts"));

const publicModule = await import("@rittick/ui");

assert.deepEqual(Object.keys(publicModule).sort(), [
  "Alert",
  "AspectRatio",
  "Avatar",
  "AvatarGroup",
  "Blockquote",
  "Box",
  "Button",
  "ButtonGroup",
  "Card",
  "CardContent",
  "CardDescription",
  "CardFooter",
  "CardHeader",
  "CardTitle",
  "Checkbox",
  "CheckboxGroup",
  "Code",
  "Combobox",
  "Container",
  "Dialog",
  "DialogClose",
  "DialogContent",
  "DialogDescription",
  "DialogTitle",
  "DialogTrigger",
  "Field",
  "Fieldset",
  "Flex",
  "Grid",
  "HStack",
  "Heading",
  "Icon",
  "IconButton",
  "Image",
  "Input",
  "InputGroup",
  "Kbd",
  "Label",
  "Link",
  "MultiSelect",
  "NumberInput",
  "OTPInput",
  "PasswordInput",
  "RadioGroup",
  "RadioGroupItem",
  "RangeSlider",
  "RatingInput",
  "ScrollArea",
  "SearchInput",
  "SegmentedControl",
  "Select",
  "Separator",
  "Slider",
  "Spacer",
  "Spinner",
  "Stack",
  "Switch",
  "Tabs",
  "TabsContent",
  "TabsList",
  "TabsTrigger",
  "TagInput",
  "Text",
  "Textarea",
  "ThemeProvider",
  "ToggleButton",
  "VStack",
  "useTheme",
  "useVisualStyle",
]);

await assert.rejects(import("@rittick/ui/dist/index.js"), {
  code: "ERR_PACKAGE_PATH_NOT_EXPORTED",
});
await assert.rejects(import("@rittick/ui/dist/theme/tokens.js"), {
  code: "ERR_PACKAGE_PATH_NOT_EXPORTED",
});
await assert.rejects(import("@rittick/ui/dist/theme/color-modes.js"), {
  code: "ERR_PACKAGE_PATH_NOT_EXPORTED",
});
await assert.rejects(import("@rittick/ui/dist/theme/theme-provider.js"), {
  code: "ERR_PACKAGE_PATH_NOT_EXPORTED",
});
await assert.rejects(import("@rittick/ui/dist/styles.css"), {
  code: "ERR_PACKAGE_PATH_NOT_EXPORTED",
});
await assert.rejects(import("@rittick/ui/dist/styling.js"), {
  code: "ERR_PACKAGE_PATH_NOT_EXPORTED",
});
await assert.rejects(import("@rittick/ui/dist/theme/visual-style-recipe.js"), {
  code: "ERR_PACKAGE_PATH_NOT_EXPORTED",
});

for (const module of ["theme-portal", "theme-scope"]) {
  await assert.rejects(import(`@rittick/ui/dist/theme/${module}.js`), {
    code: "ERR_PACKAGE_PATH_NOT_EXPORTED",
  });
}

for (const component of [
  "aspect-ratio",
  "avatar",
  "avatar-group",
  "blockquote",
  "box",
  "button",
  "button-group",
  "card",
  "checkbox",
  "checkbox-group",
  "code",
  "combobox",
  "container",
  "dialog",
  "field",
  "fieldset",
  "flex",
  "grid",
  "heading",
  "icon",
  "icon-button",
  "image",
  "input",
  "input-group",
  "kbd",
  "label",
  "link",
  "multi-select",
  "number-input",
  "otp-input",
  "password-input",
  "radio-group",
  "range-slider",
  "rating-input",
  "scroll-area",
  "search-input",
  "segmented-control",
  "select",
  "separator",
  "slider",
  "spacer",
  "stack",
  "switch",
  "tabs",
  "alert",
  "spinner",
  "tag-input",
  "text",
  "textarea",
  "toggle-button",
]) {
  await assert.rejects(import(`@rittick/ui/dist/components/${component}.js`), {
    code: "ERR_PACKAGE_PATH_NOT_EXPORTED",
  });
}

console.log("UI-003 package checks passed");
