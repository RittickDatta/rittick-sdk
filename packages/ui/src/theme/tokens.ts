export interface BrandTokens {
  readonly primary: string;
  readonly accent: string;
  readonly fontFamily: string;
  readonly fontFamilyMono: string;
}

export interface SemanticTokens {
  readonly foreground: string;
  readonly background: string;
  readonly surface: string;
  readonly border: string;
  readonly focus: string;
  readonly muted: string;
  readonly success: string;
  readonly warning: string;
  readonly danger: string;
}

export interface VisualStyleTokens {
  readonly elevation: number;
  readonly shadow: string;
  readonly borderWidth: string;
  readonly radius: string;
  readonly blur: string;
  readonly texture: string;
  readonly transitionDuration: string;
  readonly transitionTimingFunction: string;
}

export const defaultBrandTokens: BrandTokens = {
  primary: "#4f46e5",
  accent: "#7c3aed",
  fontFamily: "system-ui, sans-serif",
  fontFamilyMono: "ui-monospace, monospace",
};

export const defaultSemanticTokens: SemanticTokens = {
  foreground: "#172033",
  background: "#f8fafc",
  surface: "#ffffff",
  border: "#64748b",
  focus: "#1d4ed8",
  muted: "#475569",
  success: "#166534",
  warning: "#92400e",
  danger: "#b91c1c",
};

export const defaultVisualStyleTokens: VisualStyleTokens = {
  elevation: 1,
  shadow: "0 4px 12px rgb(15 23 42 / 18%), inset 0 1px 0 rgb(255 255 255 / 55%)",
  borderWidth: "1px",
  radius: "0.75rem",
  blur: "0px",
  texture: "none",
  transitionDuration: "150ms",
  transitionTimingFunction: "ease-out",
};
