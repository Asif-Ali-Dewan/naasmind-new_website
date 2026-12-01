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

export interface PalettePreset {
  id: string
  name?: string
  preview: string[]
  colors: SectionColors
}

export const PALETTE_PRESETS: PalettePreset[] = [
  {
    id: "charcoal-ash-cream",
    name: "Charcoal & Ash Cream",
    preview: ["#F7F8F6", "#14161A", "#0F1115", "#EBE8E1"],
    colors: {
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
    },
  },
  {
    id: "charcoal-cobalt-blue",
    name: "Cobalt Blue & White",
    preview: ["#2563EB", "#1D4ED8", "#FFFFFF", "#DBEAFE"],
    colors: {
      hero: "#F4F7FF",
      marquee: "#DBEAFE",
      flagship: "#FFFFFF",
      disciplines: "#2563EB",
      projects: "#F4F7FF",
      impact: "#1D4ED8",
      motion: "#FFFFFF",
      process: "#2563EB",
      capabilities: "#F4F7FF",
      story: "#DBEAFE",
      culture: "#FFFFFF",
      footer: "#DBEAFE",
    },
  },
  {
    id: "indigo-lavender",
    name: "Indigo & White",
    preview: ["#6366F1", "#4F46E5", "#FFFFFF", "#E0E7FF"],
    colors: {
      hero: "#F6F5FF",
      marquee: "#E0E7FF",
      flagship: "#FFFFFF",
      disciplines: "#6366F1",
      projects: "#F6F5FF",
      impact: "#4F46E5",
      motion: "#FFFFFF",
      process: "#6366F1",
      capabilities: "#F6F5FF",
      story: "#E0E7FF",
      culture: "#FFFFFF",
      footer: "#E0E7FF",
    },
  },
  {
    id: "coral-rose",
    name: "Coral Rose & White",
    preview: ["#F43F5E", "#E11D48", "#FFFFFF", "#FFE4E6"],
    colors: {
      hero: "#FFF5F6",
      marquee: "#FFE4E6",
      flagship: "#FFFFFF",
      disciplines: "#F43F5E",
      projects: "#FFF5F6",
      impact: "#E11D48",
      motion: "#FFFFFF",
      process: "#F43F5E",
      capabilities: "#FFF5F6",
      story: "#FFE4E6",
      culture: "#FFFFFF",
      footer: "#FFE4E6",
    },
  },
  {
    id: "editorial-obsidian",
    name: "Editorial Obsidian",
    preview: ["#F7F8F6", "#111315", "#00D664"],
    colors: {
      hero: "#F7F8F6",
      marquee: "#00D664",
      flagship: "#FFFFFF",
      disciplines: "#111315",
      projects: "#F7F8F6",
      impact: "#18181B",
      motion: "#FFFFFF",
      process: "#1E293B",
      capabilities: "#F7F8F6",
      story: "#00D664",
      culture: "#FFFFFF",
      footer: "#DCFCE7",
    },
  },
  {
    id: "emerald-slate",
    name: "Emerald Slate",
    preview: ["#F3F6F4", "#064E3B", "#0F172A"],
    colors: {
      hero: "#F3F6F4",
      marquee: "#00D664",
      flagship: "#FFFFFF",
      disciplines: "#064E3B",
      projects: "#F3F6F4",
      impact: "#0F172A",
      motion: "#FFFFFF",
      process: "#0F766E",
      capabilities: "#F3F6F4",
      story: "#A3E635",
      culture: "#FFFFFF",
      footer: "#BAE6FD",
    },
  },
  {
    id: "warm-cobalt",
    name: "Warm Cobalt",
    preview: ["#FAF8F5", "#1D4ED8", "#2563EB"],
    colors: {
      hero: "#FAF8F5",
      marquee: "#00D664",
      flagship: "#FFFFFF",
      disciplines: "#1D4ED8",
      projects: "#FAF8F5",
      impact: "#1E293B",
      motion: "#FFFFFF",
      process: "#2563EB",
      capabilities: "#FAF8F5",
      story: "#DCFCE7",
      culture: "#F3EFE8",
      footer: "#DBEAFE",
    },
  },
  {
    id: "formation-4",
    preview: ["#F4EFE6", "#7C2D12", "#14532D", "#EAB308"],
    colors: {
      hero: "#F4EFE6",
      marquee: "#EAB308",
      flagship: "#FAF7F2",
      disciplines: "#7C2D12",
      projects: "#F4EFE6",
      impact: "#14532D",
      motion: "#FAF7F2",
      process: "#451A03",
      capabilities: "#F4EFE6",
      story: "#EAB308",
      culture: "#EAE2D3",
      footer: "#FDE68A",
    },
  },
  {
    id: "formation-5",
    preview: ["#FFFFFF", "#00EA6A", "#1D4ED8", "#DB2777"],
    colors: {
      hero: "#FFFFFF",
      marquee: "#00EA6A",
      flagship: "#F0FDF4",
      disciplines: "#1D4ED8",
      projects: "#FFFFFF",
      impact: "#DB2777",
      motion: "#EFF6FF",
      process: "#6D28D9",
      capabilities: "#FFFFFF",
      story: "#A3E635",
      culture: "#FDF2F8",
      footer: "#22D3EE",
    },
  },
  {
    id: "formation-6",
    preview: ["#F6F5FA", "#18181B", "#312E81", "#A7F3D0"],
    colors: {
      hero: "#F6F5FA",
      marquee: "#A7F3D0",
      flagship: "#FFFFFF",
      disciplines: "#18181B",
      projects: "#F6F5FA",
      impact: "#312E81",
      motion: "#FFFFFF",
      process: "#0F172A",
      capabilities: "#F6F5FA",
      story: "#E0E7FF",
      culture: "#F1F0F7",
      footer: "#DDD6FE",
    },
  },
]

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
  accentColor: string
  harmonyInfo: string
  contrastScore: number
  activePresetId: string | null
  applyToAllSections: boolean
  setApplyToAllSections: (val: boolean) => void
  applyBaseColor: (hex: string, forceAll?: boolean, label?: string) => void
  applyPalettePreset: (presetId: string) => void
  setSectionColor: (key: SectionKey, hex: string) => void
  randomizeBase: () => void
  randomizeAllSections: () => void
  resetColors: () => void
}

const ThemeColorContext = createContext<ThemeColorContextValue | null>(null)

export function ThemeColorProvider({ children }: { children: ReactNode }) {
  const initialPreset = PALETTE_PRESETS[0] // Charcoal & Ash Cream
  const [colors, setColors] = useState<SectionColors>(initialPreset.colors)
  const [baseColor, setBaseColor] = useState<string>(initialPreset.colors.hero)
  const [harmonyInfo, setHarmonyInfo] = useState<string>(initialPreset.name ?? "Charcoal & Ash Cream")
  const [activePresetId, setActivePresetId] = useState<string | null>(initialPreset.id)
  const [contrastScore, setContrastScore] = useState<number>(() =>
    Number(contrastRatio(initialPreset.colors.hero, "#111315").toFixed(1))
  )
  const [applyToAllSections, setApplyToAllSections] = useState<boolean>(true)

  const applyBaseColor = (hex: string, forceAll?: boolean, label?: string) => {
    const normalized = hex.toUpperCase()
    setBaseColor(normalized)
    setActivePresetId(null)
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

  const applyPalettePreset = (presetId: string) => {
    const preset = PALETTE_PRESETS.find((p) => p.id === presetId)
    if (!preset) return
    setActivePresetId(preset.id)
    setBaseColor(preset.colors.hero)
    setHarmonyInfo(preset.name ?? "Color Formation")
    setContrastScore(Number(contrastRatio(preset.colors.hero, "#111315").toFixed(1)))
    setColors(preset.colors)
  }

  const setSectionColor = (key: SectionKey, hex: string) => {
    const normalized = hex.toUpperCase()
    setActivePresetId(null)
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
    setActivePresetId(null)
    setBaseColor(result.baseColor)
    setHarmonyInfo(result.strategy)
    setContrastScore(result.contrast)
    setColors(result.colors)
  }

  const resetColors = () => {
    setActivePresetId(null)
    setBaseColor(DEFAULT_SECTION_COLORS.hero)
    setHarmonyInfo("Default Studio")
    setContrastScore(Number(contrastRatio(DEFAULT_SECTION_COLORS.hero, "#111315").toFixed(1)))
    setColors(DEFAULT_SECTION_COLORS)
  }

  const activePreset = PALETTE_PRESETS.find((p) => p.id === activePresetId)
  const accentColor =
    activePresetId === null
      ? "#00D664"
      : activePresetId === "charcoal-ash-cream"
        ? "#14161A"
        : activePreset?.colors.disciplines ?? "#00D664"

  return (
    <ThemeColorContext.Provider
      value={{
        colors,
        baseColor,
        accentColor,
        harmonyInfo,
        contrastScore,
        activePresetId,
        applyToAllSections,
        setApplyToAllSections,
        applyBaseColor,
        applyPalettePreset,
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
