import type { SectionColors } from "@/context/ThemeColorContext"

/**
 * Perceptual OKLCH Color Engine built from `color-expert` skill principles:
 * - OKLCH perceptual color space (Ottosson) for uniform lightness & hue spacing
 * - Gamut-preserving chroma reduction (holds L and H when clamping to sRGB)
 * - Muddy-zone avoidance (pro-color-harmonies)
 * - Hue-cycling & sinusoidal modulation (RampenSau)
 * - WCAG contrast verification against surface ink
 */

interface OKLCH {
  l: number // 0..1
  c: number // 0..0.4
  h: number // 0..360
}

function srgbEncode(linear: number): number {
  const clamped = Math.max(0, Math.min(1, linear))
  return clamped <= 0.0031308
    ? 12.92 * clamped
    : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055
}

function srgbDecode(channel: number): number {
  return channel <= 0.04045
    ? channel / 12.92
    : Math.pow((channel + 0.055) / 1.055, 2.4)
}

function oklchToLinearSrgb(l: number, c: number, hDeg: number): [number, number, number] {
  const hRad = (hDeg * Math.PI) / 180
  const a = c * Math.cos(hRad)
  const b = c * Math.sin(hRad)

  const l_ = l + 0.3963377774 * a + 0.2158037573 * b
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b
  const s_ = l - 0.0894841775 * a - 1.291485548 * b

  const l3 = l_ * l_ * l_
  const m3 = m_ * m_ * m_
  const s3 = s_ * s_ * s_

  const r = +4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3
  const g = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3
  const bOut = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3

  return [r, g, bOut]
}

function inLinearSrgbGamut([r, g, b]: [number, number, number]): boolean {
  const eps = 0.0005
  return r >= -eps && r <= 1 + eps && g >= -eps && g <= 1 + eps && b >= -eps && b <= 1 + eps
}

/**
 * Clamp chroma in OKLCH while holding perceptual lightness (L) and hue (H) exact.
 */
export function oklchToHex({ l, c, h }: OKLCH): string {
  const hue = ((h % 360) + 360) % 360
  const clampedL = Math.max(0, Math.min(1, l))
  let targetC = Math.max(0, c)

  let rgb = oklchToLinearSrgb(clampedL, targetC, hue)
  if (!inLinearSrgbGamut(rgb)) {
    let low = 0
    let high = targetC
    for (let i = 0; i < 16; i++) {
      const mid = (low + high) / 2
      const test = oklchToLinearSrgb(clampedL, mid, hue)
      if (inLinearSrgbGamut(test)) {
        low = mid
      } else {
        high = mid
      }
    }
    targetC = low
    rgb = oklchToLinearSrgb(clampedL, targetC, hue)
  }

  const toHex = (v: number) =>
    Math.round(srgbEncode(v) * 255)
      .toString(16)
      .padStart(2, "0")

  return `#${toHex(rgb[0])}${toHex(rgb[1])}${toHex(rgb[2])}`.toUpperCase()
}

export function hexToRelativeLuminance(hex: string): number {
  const clean = hex.replace("#", "")
  if (clean.length !== 6) return 1
  const r = srgbDecode(parseInt(clean.slice(0, 2), 16) / 255)
  const g = srgbDecode(parseInt(clean.slice(2, 4), 16) / 255)
  const b = srgbDecode(parseInt(clean.slice(4, 6), 16) / 255)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrastRatio(hexA: string, hexB: string): number {
  const lumA = hexToRelativeLuminance(hexA)
  const lumB = hexToRelativeLuminance(hexB)
  const lighter = Math.max(lumA, lumB)
  const darker = Math.min(lumA, lumB)
  return (lighter + 0.05) / (darker + 0.05)
}

/**
 * Avoid perceptually muddy yellow-olive-brown zones (pro-color-harmonies).
 */
function avoidMuddyZone(oklch: OKLCH): OKLCH {
  const h = ((oklch.h % 360) + 360) % 360
  if (h >= 70 && h <= 118 && oklch.l >= 0.35 && oklch.l <= 0.76 && oklch.c > 0.045) {
    // Nudge toward clean warm amber or fresh emerald depending on side
    const nudgedHue = h < 94 ? h - 22 : h + 24
    return { ...oklch, h: nudgedHue }
  }
  return { ...oklch, h }
}

/**
 * Ensure minimum WCAG contrast against target ink by adjusting OKLCH lightness.
 */
function ensureContrast(
  oklch: OKLCH,
  inkHex: string,
  minRatio: number,
  preferLight: boolean
): string {
  let candidate = { ...oklch }
  for (let step = 0; step < 18; step++) {
    const hex = oklchToHex(candidate)
    if (contrastRatio(hex, inkHex) >= minRatio) {
      return hex
    }
    candidate = {
      ...candidate,
      l: preferLight
        ? Math.min(0.99, candidate.l + 0.025)
        : Math.max(0.28, candidate.l - 0.03),
    }
  }
  return oklchToHex(candidate)
}

export interface ExpertBaseResult {
  hex: string
  strategy: string
  contrast: number
}

const BASE_INK = "#111315"

/**
 * Generate a single perceptually balanced, accessible base background color in OKLCH.
 */
export function generateExpertBaseColor(): ExpertBaseResult {
  // Architectural light surface characters (pale neutral / cool mist / warm paper / tinted)
  const characters = [
    { name: "OKLCH Editorial Mist", lMin: 0.955, lMax: 0.985, cMin: 0.005, cMax: 0.016 },
    { name: "OKLCH Soft Pastel", lMin: 0.93, lMax: 0.965, cMin: 0.018, cMax: 0.034 },
    { name: "OKLCH Warm Paper", lMin: 0.94, lMax: 0.975, cMin: 0.012, cMax: 0.026, hRange: [45, 95] as [number, number] },
    { name: "OKLCH Cool Slate", lMin: 0.935, lMax: 0.97, cMin: 0.01, cMax: 0.028, hRange: [195, 265] as [number, number] },
  ]

  const pick = characters[Math.floor(Math.random() * characters.length)]
  const l = pick.lMin + Math.random() * (pick.lMax - pick.lMin)
  const c = pick.cMin + Math.random() * (pick.cMax - pick.cMin)
  const h = pick.hRange
    ? pick.hRange[0] + Math.random() * (pick.hRange[1] - pick.hRange[0])
    : Math.random() * 360

  const safe = avoidMuddyZone({ l, c, h })
  const hex = ensureContrast(safe, BASE_INK, 10, true)
  const contrast = Number(contrastRatio(hex, BASE_INK).toFixed(1))

  return {
    hex,
    strategy: pick.name,
    contrast,
  }
}

export interface ExpertPaletteResult {
  colors: SectionColors
  baseColor: string
  strategy: string
  contrast: number
}

type HarmonyMode = "Triadic" | "Split-Complementary" | "Analogous" | "Tetradic"

/**
 * Generate a cohesive full-site palette using OKLCH harmony strategies,
 * RampenSau hue-cycling modulation, muddy-zone avoidance, and 60-30-10 balance.
 */
export function generateExpertHarmonyPalette(): ExpertPaletteResult {
  const modes: HarmonyMode[] = ["Triadic", "Split-Complementary", "Analogous", "Tetradic"]
  const mode = modes[Math.floor(Math.random() * modes.length)]
  const anchorHue = Math.random() * 360

  // 60% Dominant Surface Base (two subtly stepped OKLCH tints from anchor hue)
  const primaryBase = ensureContrast(
    avoidMuddyZone({
      l: 0.965 + Math.random() * 0.02,
      c: 0.008 + Math.random() * 0.014,
      h: anchorHue,
    }),
    BASE_INK,
    12,
    true
  )

  const secondaryBase = ensureContrast(
    avoidMuddyZone({
      l: 0.935 + Math.random() * 0.025,
      c: 0.014 + Math.random() * 0.018,
      h: anchorHue + 18,
    }),
    BASE_INK,
    10,
    true
  )

  // Compute harmonic hues (30% secondary & 10% accent bands)
  let harmonicHues: number[]
  switch (mode) {
    case "Triadic":
      harmonicHues = [anchorHue, anchorHue + 120, anchorHue + 240]
      break
    case "Split-Complementary":
      harmonicHues = [anchorHue, anchorHue + 150, anchorHue + 210]
      break
    case "Analogous":
      harmonicHues = [anchorHue - 32, anchorHue, anchorHue + 34]
      break
    case "Tetradic":
      harmonicHues = [anchorHue, anchorHue + 90, anchorHue + 180, anchorHue + 270]
      break
  }

  // RampenSau-style sinusoidal lightness/chroma variation for vivid bands
  const makeVividForWhiteInk = (hue: number, stepIdx: number) => {
    const wave = Math.sin(stepIdx * 1.1) * 0.04
    const color = avoidMuddyZone({
      l: 0.52 + wave,
      c: 0.16 + Math.cos(stepIdx) * 0.03,
      h: hue,
    })
    return ensureContrast(color, "#FFFFFF", 4.6, false)
  }

  const makeBrightForDarkInk = (hue: number, stepIdx: number) => {
    const wave = Math.sin(stepIdx * 0.9) * 0.03
    const color = avoidMuddyZone({
      l: 0.77 + wave,
      c: 0.14,
      h: hue,
    })
    return ensureContrast(color, BASE_INK, 7.0, true)
  }

  const h0 = harmonicHues[0]
  const h1 = harmonicHues[1 % harmonicHues.length]
  const h2 = harmonicHues[2 % harmonicHues.length]
  const h3 = harmonicHues[3 % harmonicHues.length]

  const colors: SectionColors = {
    hero: primaryBase,
    marquee: makeBrightForDarkInk(h1, 0),
    flagship: secondaryBase,
    disciplines: makeVividForWhiteInk(h0, 1),
    projects: primaryBase,
    impact: makeVividForWhiteInk(h2, 2),
    motion: secondaryBase,
    process: makeVividForWhiteInk(h3, 3),
    capabilities: primaryBase,
    story: makeBrightForDarkInk(h1, 4),
    culture: secondaryBase,
    footer: makeBrightForDarkInk(h2, 5),
  }

  return {
    colors,
    baseColor: primaryBase,
    strategy: `OKLCH ${mode}`,
    contrast: Number(contrastRatio(primaryBase, BASE_INK).toFixed(1)),
  }
}
