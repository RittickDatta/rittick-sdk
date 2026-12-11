import { ThemeProvider, useTheme, useVisualStyle } from "@rittick/ui";
import type { ResolvedColorMode } from "@rittick/ui";
import "@rittick/ui/styles.css";
import { useState } from "react";
import type { CSSProperties } from "react";
import { createRoot } from "react-dom/client";

function StyleReadout() {
  return <p>Nested style: {useVisualStyle()}</p>;
}

function ThemeExample({ onToggle }: { onToggle: () => void }) {
  const { brand, resolvedColorMode, semantic, visualStyle } = useTheme();
  const variables: CSSProperties & Record<`--rittick-${string}`, string> = {
    "--rittick-background": semantic.background,
    "--rittick-foreground": semantic.foreground,
    "--rittick-font-family": brand.fontFamily,
    "--rittick-focus": semantic.focus,
  };

  return (
    <main data-rittick-theme data-rittick-container style={variables}>
      <h1>Packed UI consumer</h1>
      <output aria-label="Color mode">{resolvedColorMode}</output>
      <p>Default style: {visualStyle}</p>
      <ThemeProvider visualStyle="glassmorphism">
        <StyleReadout />
      </ThemeProvider>
      <button type="button" data-rittick-focus data-rittick-target onClick={onToggle}>
        Toggle color mode
      </button>
    </main>
  );
}

function App() {
  const [mode, setMode] = useState<ResolvedColorMode>("light");

  return (
    <ThemeProvider colorMode={mode}>
      <ThemeExample
        onToggle={() => setMode((current) => (current === "light" ? "dark" : "light"))}
      />
    </ThemeProvider>
  );
}

const root = document.getElementById("root");
if (!root) throw new Error("Missing consumer root");
createRoot(root).render(<App />);
