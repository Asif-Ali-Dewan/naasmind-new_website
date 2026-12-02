import { createContext, useContext, type ReactNode } from "react"

export type SectionKey =
  | "hero"
  | "marquee"
  | "flagship"
  | "disciplines"
  | "projects"
  | "impact"
  | "motion"
  | "process"
  | "capabilities"
  | "story"
  | "culture"
  | "footer"

export type SectionColors = Record<SectionKey, string>

export const CHARCOAL_THEME_COLORS: SectionColors = {
  hero: "#F7F8F6",
  marquee: "#EBE8E1",
  flagship: "#F7F8F6",
  disciplines: "#14161A",
  projects: "#F7F8F6",
  impact: "#0F1115",
  motion: "#F7F8F6",
  process: "#1A1D24",
  capabilities: "#F7F8F6",
  story: "#F5F3EE",
  culture: "#F7F8F6",
  footer: "#F5F3EE",
}

export function isLightColor(hex: string): boolean {
  const clean = hex.replace("#", "")
  if (clean.length !== 6) return true
  const r = parseInt(clean.slice(0, 2), 16)
  const g = parseInt(clean.slice(2, 4), 16)
  const b = parseInt(clean.slice(4, 6), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.62
}

interface ThemeColorContextValue {
  colors: SectionColors
  accentColor: string
}

const ThemeColorContext = createContext<ThemeColorContextValue>({
  colors: CHARCOAL_THEME_COLORS,
  accentColor: "#14161A",
})

export function ThemeColorProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeColorContext.Provider
      value={{
        colors: CHARCOAL_THEME_COLORS,
        accentColor: "#14161A",
      }}
    >
      {children}
    </ThemeColorContext.Provider>
  )
}

export function useThemeColors() {
  return useContext(ThemeColorContext)
}
