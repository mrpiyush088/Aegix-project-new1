/**
 * styles/index.ts
 *
 * Central re-export point for global style references.
 * Import global CSS via app/globals.css in the root layout.
 * This file exists as a namespace anchor for future design-token utilities.
 */

export const DESIGN_TOKENS = {
  colors: {
    aegisCyan:    "var(--color-aegis-cyan)",
    aegisBlue:    "var(--color-aegis-blue)",
    aegisNavy:    "var(--color-aegis-navy)",
    aegisSurface: "var(--color-aegis-surface)",
  },
  spacing: {
    containerPx: "1rem",
    containerSm: "1.5rem",
    containerLg: "2rem",
  },
} as const;
