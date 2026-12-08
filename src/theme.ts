export const DURATION_MS = 8000;

export const themes = {
  ink: {
    ink: "#F5FFF8",
    muted: "#C9D5CE",
    solid: "#070708",
    accent: "#1DB954",
    track: "rgba(245, 255, 248, 0.28)",
    field:
      "radial-gradient(34% 28% at 100% 0%, rgba(29, 185, 84, 0.22), transparent 70%), linear-gradient(180deg, #101612 0%, #070708 48%, #050505 100%)",
  },
  green: {
    ink: "#04150C",
    muted: "#08341C",
    solid: "#1DB954",
    accent: "#04150C",
    track: "rgba(4, 21, 12, 0.28)",
    field:
      "radial-gradient(78% 64% at 100% 0%, #C8FFDF 0%, transparent 56%), linear-gradient(165deg, #B6FFD6 0%, #5AE892 40%, #1DB954 100%)",
  },
  magenta: {
    ink: "#1A0610",
    muted: "#2C0A18",
    solid: "#FF2D8B",
    accent: "#1A0610",
    track: "rgba(26, 6, 16, 0.28)",
    field:
      "radial-gradient(76% 62% at 0% 100%, #FFC4E0 0%, transparent 52%), linear-gradient(160deg, #FFB3D6 0%, #FF5BA3 42%, #FF2D8B 100%)",
  },
  purple: {
    ink: "#F7F2FF",
    muted: "#E4D4FA",
    solid: "#2E1065",
    accent: "#F7F2FF",
    track: "rgba(247, 242, 255, 0.3)",
    field:
      "radial-gradient(70% 58% at 100% 0%, #6D28D9 0%, transparent 56%), linear-gradient(165deg, #5B21B6 0%, #3B1578 52%, #2E1065 100%)",
  },
  orange: {
    ink: "#1C0C02",
    muted: "#3D1804",
    solid: "#FF6A00",
    accent: "#1C0C02",
    track: "rgba(28, 12, 2, 0.28)",
    field:
      "radial-gradient(78% 60% at 0% 0%, #FFE0C2 0%, transparent 54%), linear-gradient(165deg, #FFD0A6 0%, #FF7A18 46%, #FF6A00 100%)",
  },
  blue: {
    ink: "#F2F6FF",
    muted: "#D5E0FF",
    solid: "#07153F",
    accent: "#F2F6FF",
    track: "rgba(242, 246, 255, 0.3)",
    field:
      "radial-gradient(68% 54% at 100% 100%, #1A46C8 0%, transparent 52%), linear-gradient(165deg, #1A46C8 0%, #1236B0 46%, #07153F 100%)",
  },
} as const;

export type ThemeName = keyof typeof themes;
