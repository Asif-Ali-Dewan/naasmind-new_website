import { createContext, useContext, useState, type ReactNode } from "react"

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
  // Perceived luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.62
}

function hslToHex(h: number, s: number, l: number): string {
  const sNorm = s / 100
  const lNorm = l / 100
  const a = sNorm * Math.min(lNorm, 1 - lNorm)
  const f = (n: number) => {
    const k = (n + h / 30) % 12
    const color = lNorm - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, "0")
  }
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase()
}

function randomSoftBaseHex(): string {
  const h = Math.floor(Math.random() * 360)
  const s = 18 + Math.floor(Math.random() * 28) // subtle clean tint
  const l = 91 + Math.floor(Math.random() * 7) // light, readable base
  return hslToHex(h, s, l)
}

function randomVividSectionHex(): string {
  const h = Math.floor(Math.random() * 360)
  const s = 68 + Math.floor(Math.random() * 22)
  const l = 42 + Math.floor(Math.random() * 14)
  return hslToHex(h, s, l)
}

interface ThemeColorContextValue {
  colors: SectionColors
  baseColor: string
  applyToAllSections: boolean
  setApplyToAllSections: (val: boolean) => void
  applyBaseColor: (hex: string, forceAll?: boolean) => void
  setSectionColor: (key: SectionKey, hex: string) => void
  randomizeBase: () => void
  randomizeAllSections: () => void
  resetColors: () => void
}

const ThemeColorContext = createContext<ThemeColorContextValue | null>(null)

export function ThemeColorProvider({ children }: { children: ReactNode }) {
  const [colors, setColors] = useState<SectionColors>(DEFAULT_SECTION_COLORS)
  const [baseColor, setBaseColor] = useState<string>(DEFAULT_SECTION_COLORS.hero)
  const [applyToAllSections, setApplyToAllSections] = useState<boolean>(true)

  const applyBaseColor = (hex: string, forceAll?: boolean) => {
    const normalized = hex.toUpperCase()
    setBaseColor(normalized)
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
    if (key === "hero") setBaseColor(normalized)
    setColors((prev) => ({ ...prev, [key]: normalized }))
  }

  const randomizeBase = () => {
    const next = randomSoftBaseHex()
    applyBaseColor(next)
  }

  const randomizeAllSections = () => {
    const nextBase = randomSoftBaseHex()
    const altBase = randomSoftBaseHex()
    setBaseColor(nextBase)
    setColors({
      hero: nextBase,
      marquee: randomVividSectionHex(),
      flagship: altBase,
      disciplines: randomVividSectionHex(),
      projects: nextBase,
      impact: randomVividSectionHex(),
      motion: altBase,
      process: randomVividSectionHex(),
      capabilities: nextBase,
      story: randomVividSectionHex(),
      culture: altBase,
      footer: randomVividSectionHex(),
    })
  }

  const resetColors = () => {
    setBaseColor(DEFAULT_SECTION_COLORS.hero)
    setColors(DEFAULT_SECTION_COLORS)
  }

  return (
    <ThemeColorContext.Provider
      value={{
        colors,
        baseColor,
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
