export const DURATION_MS = 8000;

const look = {
  ink: "#D9CFFF",
  muted: "#B7A8D4",
  solid: "#100C18",
  accent: "#F0A394",
  track: "rgba(217, 207, 255, 0.28)",
  field:
    "radial-gradient(80% 42% at 50% -8%, rgba(98, 72, 196, 0.55), transparent 58%), radial-gradient(70% 36% at 50% 112%, rgba(62, 86, 196, 0.4), transparent 60%), #0B0A10",
} as const;

export const themes = {
  ink: look,
  green: look,
  magenta: look,
  purple: look,
  orange: look,
  blue: look,
} as const;

export type ThemeName = keyof typeof themes;
