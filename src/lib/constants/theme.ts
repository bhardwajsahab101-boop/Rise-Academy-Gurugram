/**
 * Theme design tokens for Rise Academy.
 * Palette: Deep obsidian/charcoal backgrounds with refined warm gold accents.
 */
export const THEME_COLORS = {
  background: {
    base: "#08090b", // Deep obsidian
    surface: "#101217", // Charcoal elevated card
    subtle: "#181b22", // Border/hover card
    elevated: "#212530", // Modals/popovers
  },
  gold: {
    light: "#f5edd6",
    primary: "#c89d47", // Academic warm gold
    hover: "#d8ad58",
    muted: "#8c6b2b",
    border: "rgba(200, 157, 71, 0.25)",
    glow: "rgba(200, 157, 71, 0.15)",
  },
  text: {
    primary: "#f4f4f6",
    secondary: "#9da4b4",
    muted: "#60677a",
  },
} as const;
