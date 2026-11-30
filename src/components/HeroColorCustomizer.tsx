import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Check, Copy, Palette, RotateCcw, Shuffle, SlidersHorizontal } from "lucide-react"
import { PALETTE_PRESETS, SECTION_LABELS, useThemeColors } from "@/context/ThemeColorContext"

const BASE_PRESETS = [
  { name: "Mist", hex: "#F7F8F6" },
  { name: "Pure White", hex: "#FFFFFF" },
  { name: "Warm Cream", hex: "#F5F2EB" },
  { name: "Soft Ice", hex: "#EFF6FF" },
  { name: "Mint", hex: "#ECFDF5" },
  { name: "Cool Slate", hex: "#F1F5F9" },
  { name: "Blush", hex: "#FFF1F2" },
]

export function HeroColorCustomizer() {
  const {
    colors,
    baseColor,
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
  } = useThemeColors()

  const [expanded, setExpanded] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopyPalette = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(colors, null, 2))
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div className="surface-card rounded-2xl bg-white/90 p-3.5 backdrop-blur-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Left: Label & Curated Swatches */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#111315] text-[#D3FF3B]">
              <Palette className="h-3.5 w-3.5" />
            </span>
            <span className="text-xs font-semibold text-[#111315]">Customise Base</span>
            <span className="rounded-md bg-black/[0.06] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#111315]">
              {baseColor}
            </span>
            <span className="hidden rounded-md bg-[#D3FF3B]/35 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#111315] md:inline-block">
              {harmonyInfo} · {contrastScore}:1 {contrastScore >= 7 ? "AAA" : contrastScore >= 4.5 ? "AA" : ""}
            </span>
          </div>

          <span className="hidden h-4 w-px bg-black/10 sm:inline-block" />

          {/* Preset Swatches */}
          <div className="flex flex-wrap items-center gap-1.5">
            {BASE_PRESETS.map((preset) => {
              const active = baseColor.toUpperCase() === preset.hex
              return (
                <button
                  key={preset.hex}
                  type="button"
                  title={`${preset.name} (${preset.hex})`}
                  onClick={() => applyBaseColor(preset.hex, undefined, preset.name)}
                  className={`h-6 w-6 cursor-pointer rounded-full border transition-transform duration-150 hover:scale-110 ${
                    active ? "scale-110 border-[#111315] ring-2 ring-[#D3FF3B]" : "border-black/20"
                  }`}
                  style={{ backgroundColor: preset.hex }}
                  aria-label={`Apply ${preset.name} background ${preset.hex}`}
                />
              )
            })}

            {/* Native Custom Color Picker */}
            <label
              title="Pick custom base color"
              className="relative flex h-6 w-6 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed border-black/30 bg-gradient-to-tr from-[#D3FF3B] via-[#2563EB] to-[#F43F5E] transition-transform duration-150 hover:scale-110"
            >
              <input
                type="color"
                value={baseColor}
                onChange={(e) => applyBaseColor(e.target.value)}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                aria-label="Pick custom base background color"
              />
            </label>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const next = !applyToAllSections
              setApplyToAllSections(next)
              applyBaseColor(baseColor, next)
            }}
            className={`cursor-pointer rounded-full px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
              applyToAllSections
                ? "bg-[#D3FF3B]/45 text-[#111315]"
                : "bg-black/[0.05] text-[#525860] hover:text-[#111315]"
            }`}
          >
            {applyToAllSections ? "All Sections" : "Base Sections Only"}
          </button>

          <button
            type="button"
            onClick={randomizeBase}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#111315] px-3.5 py-1.5 text-xs font-semibold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
          >
            <Shuffle className="h-3.5 w-3.5 text-[#D3FF3B]" />
            <span>Random Base</span>
          </button>

          <button
            type="button"
            onClick={randomizeAllSections}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>Random All</span>
          </button>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
              expanded
                ? "border-[#111315] bg-[#111315] text-white"
                : "border-black/15 bg-white text-[#111315] hover:border-black/35"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Sections</span>
          </button>

          <button
            type="button"
            onClick={resetColors}
            title="Reset to original colors"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-black/[0.05] text-[#525860] transition-colors hover:bg-black/10 hover:text-[#111315]"
            aria-label="Reset colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Saved Full-Site Palette Presets */}
      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-black/[0.06] pt-3">
        <span className="font-mono text-[10px] font-semibold tracking-wider text-[#525860] uppercase">
          Saved Presets
        </span>

        {PALETTE_PRESETS.map((preset) => {
          const isActive = activePresetId === preset.id
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPalettePreset(preset.id)}
              aria-label={preset.name ?? `Apply color formation ${preset.preview.join(" ")}`}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border py-1 text-xs font-semibold transition-all duration-150 active:scale-[0.97] ${
                preset.name ? "px-3" : "px-2.5"
              } ${
                isActive
                  ? "border-[#111315] bg-[#111315] text-white"
                  : "border-black/10 bg-[#F7F8F6] text-[#111315] hover:border-black/30"
              }`}
            >
              <span className="flex -space-x-1">
                {preset.preview.map((hex, i) => (
                  <span
                    key={i}
                    className="h-3.5 w-3.5 rounded-full border border-black/20"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </span>
              {preset.name && <span>{preset.name}</span>}
            </button>
          )
        })}

        <button
          type="button"
          onClick={resetColors}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
            activePresetId === null && harmonyInfo === "Default Studio"
              ? "border-[#111315] bg-[#111315] text-[#D3FF3B]"
              : "border-black/10 bg-[#F7F8F6] text-[#525860] hover:text-[#111315]"
          }`}
        >
          <span>Original</span>
        </button>
      </div>

      {/* Expandable Per-Section Fine Tuner */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-3.5 border-t border-black/[0.08] pt-3.5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium text-[#525860]">
                  Click any swatch to customize an individual section&apos;s background color:
                </span>
                <button
                  type="button"
                  onClick={handleCopyPalette}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-black/[0.06] px-3 py-1 font-mono text-[11px] font-semibold text-[#111315] transition-colors hover:bg-black/10"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#047857]" />
                      <span>Copied Hex JSON</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy Palette</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {SECTION_LABELS.map((sec) => (
                  <label
                    key={sec.key}
                    className="flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-black/[0.08] bg-[#F7F8F6] px-2.5 py-2 transition-colors hover:border-black/25"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-[11px] font-semibold text-[#111315]">
                        {sec.label}
                      </div>
                      <div className="font-mono text-[10px] text-[#525860]">{colors[sec.key]}</div>
                    </div>
                    <span
                      className="relative h-5 w-5 shrink-0 overflow-hidden rounded-full border border-black/20"
                      style={{ backgroundColor: colors[sec.key] }}
                    >
                      <input
                        type="color"
                        value={colors[sec.key]}
                        onChange={(e) => setSectionColor(sec.key, e.target.value)}
                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                        aria-label={`Color for ${sec.label}`}
                      />
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
