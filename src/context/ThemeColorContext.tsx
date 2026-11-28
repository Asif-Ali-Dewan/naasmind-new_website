import { createContext, useContext, useState, type ReactNode } from "react"
import {
  contrastRatio,
  generateExpertBaseColor,
  generateExpertHarmonyPalette,
} from "@/lib/colorEngine"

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

export const DEFAULT_SECTION_COLORS: SectionColors = {
  hero: "#F7F8F6",
  marquee: "#00D664",
  flagship: "#FFFFFF",
  disciplines: "#2563EB",
  projects: "#FFFFFF",
  impact: "#F43F5E",
  motion: "#FFFFFF",
  process: "#6366F1",
  capabilities: "#FFFFFF",
  story: "#00D664",
  culture: "#F5F5F3",
  footer: "#38BDF8",
}

export const SECTION_LABELS: { key: SectionKey; label: string; kind: "base" | "accent" }[] = [
  { key: "hero", label: "Hero", kind: "base" },
  { key: "marquee", label: "Ticker Strip", kind: "accent" },
  { key: "flagship", label: "Key Brands", kind: "base" },
  { key: "disciplines", label: "Disciplines", kind: "accent" },
  { key: "projects", label: "Selected Work", kind: "base" },
  { key: "impact", label: "Impact & Voices", kind: "accent" },
  { key: "motion", label: "Value & Motion", kind: "base" },
  { key: "process", label: "Process", kind: "accent" },
  { key: "capabilities", label: "Capabilities", kind: "base" },
  { key: "story", label: "Story Reveal", kind: "accent" },
  { key: "culture", label: "Studio Culture", kind: "base" },
  { key: "footer", label: "Footer", kind: "accent" },
]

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
  baseColor: string
  harmonyInfo: string
  contrastScore: number
  applyToAllSections: boolean
  setApplyToAllSections: (val: boolean) => void
  applyBaseColor: (hex: string, forceAll?: boolean, label?: string) => void
  setSectionColor: (key: SectionKey, hex: string) => void
  randomizeBase: () => void
  randomizeAllSections: () => void
  resetColors: () => void
}

const ThemeColorContext = createContext<ThemeColorContextValue | null>(null)

export function ThemeColorProvider({ children }: { children: ReactNode }) {
  const [colors, setColors] = useState<SectionColors>(DEFAULT_SECTION_COLORS)
  const [baseColor, setBaseColor] = useState<string>(DEFAULT_SECTION_COLORS.hero)
  const [harmonyInfo, setHarmonyInfo] = useState<string>("Default Studio")
  const [contrastScore, setContrastScore] = useState<number>(() =>
    Number(contrastRatio(DEFAULT_SECTION_COLORS.hero, "#111315").toFixed(1))
  )
  const [applyToAllSections, setApplyToAllSections] = useState<boolean>(true)

  const applyBaseColor = (hex: string, forceAll?: boolean, label?: string) => {
    const normalized = hex.toUpperCase()
    setBaseColor(normalized)
    setHarmonyInfo(label ?? "Custom Base")
    setContrastScore(Number(contrastRatio(normalized, "#111315").toFixed(1)))

    const useAll = forceAll ?? applyToAllSections

    setColors((prev) => {
      if (useAll) {
        return {
          hero: normalized,
          marquee: prev.marquee,
          flagship: normalized,
          disciplines: normalized,
          projects: normalized,
          impact: normalized,
          motion: normalized,
          process: normalized,
          capabilities: normalized,
          story: normalized,
          culture: normalized,
          footer: normalized,
        }
      }
      return {
        ...prev,
        hero: normalized,
        flagship: normalized,
        projects: normalized,
        motion: normalized,
        capabilities: normalized,
        culture: normalized,
      }
    })
  }

  const setSectionColor = (key: SectionKey, hex: string) => {
    const normalized = hex.toUpperCase()
    if (key === "hero") {
      setBaseColor(normalized)
      setContrastScore(Number(contrastRatio(normalized, "#111315").toFixed(1)))
    }
    setHarmonyInfo("Custom Section")
    setColors((prev) => ({ ...prev, [key]: normalized }))
  }

  const randomizeBase = () => {
    const result = generateExpertBaseColor()
    applyBaseColor(result.hex, undefined, result.strategy)
  }

  const randomizeAllSections = () => {
    const result = generateExpertHarmonyPalette()
    setBaseColor(result.baseColor)
    setHarmonyInfo(result.strategy)
    setContrastScore(result.contrast)
    setColors(result.colors)
  }

  const resetColors = () => {
    setBaseColor(DEFAULT_SECTION_COLORS.hero)
    setHarmonyInfo("Default Studio")
    setContrastScore(Number(contrastRatio(DEFAULT_SECTION_COLORS.hero, "#111315").toFixed(1)))
    setColors(DEFAULT_SECTION_COLORS)
  }

  return (
    <ThemeColorContext.Provider
      value={{
        colors,
        baseColor,
        harmonyInfo,
        contrastScore,
        applyToAllSections,
        setApplyToAllSections,
        applyBaseColor,
        setSectionColor,
        randomizeBase,
        randomizeAllSections,
        resetColors,
      }}
    >
      {children}
    </ThemeColorContext.Provider>
  )
}

export function useThemeColors() {
  const ctx = useContext(ThemeColorContext)
  if (!ctx) {
    throw new Error("useThemeColors must be used inside ThemeColorProvider")
  }
  return ctx
}
