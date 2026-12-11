import { defaultSemanticTokens } from "./tokens.js";
import type { SemanticTokens } from "./tokens.js";

export type ResolvedColorMode = "light" | "dark";

export const semanticTokensByMode: Readonly<Record<ResolvedColorMode, SemanticTokens>> = {
  light: defaultSemanticTokens,
  dark: {
    foreground: "#e2e8f0",
    background: "#0f172a",
    surface: "#1e293b",
    border: "#94a3b8",
    focus: "#93c5fd",
    muted: "#cbd5e1",
    success: "#86efac",
    warning: "#fcd34d",
    danger: "#fca5a5",
  },
};
