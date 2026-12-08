export const DURATION_MS = 8000;

const look = {
  ink: "#C9C4F2",
  muted: "#C9C4F2",
  solid: "#070708",
  accent: "#C9C4F2",
  track: "rgba(255, 255, 255, 0.22)",
  field: "#070708",
} as const;

export const themes = {
  ink: look,
  green: look,
  magenta: look,
  purple: look,
  orange: look,
  blue: look,
} as const;

export const slideTone: Record<string, string> = {
  open: "#C9C4F2",
  gmu: "#7ED4CF",
  genres: "#D6EF73",
  experience: "#7ED4CF",
  projects: "#C9C4F2",
  leadership: "#7ED4CF",
  skills: "#D6EF73",
  outro: "#C9C4F2",
};

export type ThemeName = keyof typeof themes;
