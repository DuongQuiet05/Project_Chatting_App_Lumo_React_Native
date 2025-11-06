export const PROFILE_COLORS = {
  background: "#F8F6F6",
  primary: "#2E8A8A",
  primarySoft: "#4DB6B6",
  primaryDarkText: "#1F1F1F",
  card: "#FFFFFF",
  border: "#E4E0E0",
  mutedText: "#7A7A7A",
  accent: "#FFC947",
  danger: "#E53935",
  badgeBg: "#E0F2F2",
} as const;

export type ProfileColors = typeof PROFILE_COLORS;
