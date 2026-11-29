import { useEffect, useState } from "react"
import Lenis from "lenis"
import { motion } from "motion/react"
import { SmoothCursor } from "@/components/ui/smooth-cursor"
import { ScrollProgress } from "@/components/ui/scroll-progress"
import { ScrollPercentageRing } from "@/components/ui/scroll-percentage-ring"
import { ScrollVelocityStrip } from "@/components/ui/scroll-velocity"
import { Navbar } from "@/components/Navbar"
import { HeroSection } from "@/components/HeroSection"
import { FlagshipSpotlight } from "@/components/FlagshipSpotlight"
import { ProjectShowcase } from "@/components/ProjectShowcase"
import { DisciplinesAccordion } from "@/components/DisciplinesAccordion"
import { ProcessStepper } from "@/components/ProcessStepper"
import { ScrollRevealStory } from "@/components/ScrollRevealStory"
import { MotionCapabilities } from "@/components/MotionCapabilities"
import { CapabilitiesMatrix } from "@/components/CapabilitiesMatrix"
import { StudioCulture } from "@/components/StudioCulture"
import { ImpactSection } from "@/components/ImpactSection"
import { FooterSection } from "@/components/FooterSection"
import { CareersPage } from "@/components/CareersPage"
import { PolicyPage } from "@/components/PolicyPage"
import { ThemeColorProvider, useThemeColors } from "@/context/ThemeColorContext"

type ActivePage = "home" | "career" | "policy"

function getPageFromHash(): ActivePage {
  const hash = window.location.hash
  if (hash === "#career") return "career"
  if (hash === "#policy") return "policy"
  return "home"
}

const THEME_SWITCH_OPTIONS = [
  { id: null, label: "Default", dot: "#00D664" },
  { id: "charcoal-ash-cream", label: "Charcoal", dot: "#14161A" },
  { id: "charcoal-cobalt-blue", label: "Blue", dot: "#2563EB" },
  { id: "indigo-lavender", label: "Indigo", dot: "#6366F1" },
] as const

function AppContent() {
  const [activePage, setActivePage] = useState<ActivePage>(() => getPageFromHash())
  const { colors, activePresetId, applyPalettePreset, resetColors } = useThemeColors()

  useEffect(() => {
    const onHashChange = () => {
      const next = getPageFromHash()
      setActivePage(next)
      if (next !== "home") {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
      }
    }
    window.addEventListener("hashchange", onHashChange)
    return () => window.removeEventListener("hashchange", onHashChange)
  }, [])

  const handleBackHome = () => {
    window.location.hash = ""
    setActivePage("home")
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
  }
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    })

    let rafId = 0
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="min-h-screen bg-white text-[#111315]">
      {/* Top-Left Precision Obsidian Glass Theme Switcher */}
      <div
        role="group"
        aria-label="Theme color switcher"
        className="fixed top-[88px] left-4 z-50 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#111315]/90 p-1.5 shadow-[0_16px_36px_-8px_rgba(17,19,21,0.45),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl xl:top-6 xl:left-5"
      >
        {THEME_SWITCH_OPTIONS.map((opt) => {
          const isActive = activePresetId === opt.id
          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => (opt.id ? applyPalettePreset(opt.id) : resetColors())}
              aria-pressed={isActive}
              aria-label={`Switch to ${opt.label} theme`}
              title={opt.label}
              className="group relative flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 active:scale-95"
            >
              {isActive && (
                <motion.span
                  layoutId="top-left-theme-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 28 }}
                  className="absolute inset-0 rounded-full border border-white/85 bg-white/10 shadow-[0_0_14px_rgba(255,255,255,0.28)]"
                />
              )}
              <span
                className="relative z-10 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-white/25 transition-transform duration-200 group-hover:scale-105"
                style={{
                  backgroundColor: opt.dot,
                  boxShadow:
                    "inset 0 1.5px 2px rgba(255,255,255,0.45), inset 0 -2px 3px rgba(0,0,0,0.35)",
                }}
              >
                {isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.9)]" />
                )}
              </span>
            </button>
          )
        })}
      </div>

      <SmoothCursor />
      <ScrollProgress />
      <ScrollPercentageRing />
      <Navbar />

      {activePage === "career" ? (
        <main>
          <CareersPage onBackHome={handleBackHome} />
        </main>
      ) : activePage === "policy" ? (
        <main>
          <PolicyPage onBackHome={handleBackHome} />
        </main>
      ) : (
        <main>
        {/* 1. Light (#F7F8F6) */}
        <div data-cursor-color="#00D664">
          <HeroSection />
        </div>

        {/* 2. Ticker Strip */}
        <div
          data-cursor-color="#111315"
          className="py-4 transition-colors duration-300"
          style={{ backgroundColor: colors.marquee }}
        >
          <ScrollVelocityStrip baseVelocity={2.4}>
            <span className="mx-7 text-sm font-semibold tracking-wide text-[#111315] uppercase">
              Mobile Apps
            </span>
            <span className="h-2 w-2 rounded-full bg-[#111315]" />
            <span className="mx-7 text-sm font-semibold tracking-wide text-[#111315] uppercase">
              UI/UX Systems
            </span>
            <span className="h-2 w-2 rounded-full bg-white" />
            <span className="mx-7 text-sm font-semibold tracking-wide text-[#111315] uppercase">
              Motion &amp; 3D
            </span>
            <span className="h-2 w-2 rounded-full bg-[#111315]" />
            <span className="mx-7 text-sm font-semibold tracking-wide text-[#111315] uppercase">
              SaaS Platforms
            </span>
            <span className="h-2 w-2 rounded-full bg-white" />
          </ScrollVelocityStrip>
        </div>

        {/* 3. White (#FFFFFF) */}
        <div data-cursor-color="#2563EB">
          <FlagshipSpotlight />
        </div>

        {/* 4. Solid Cobalt Blue (#2563EB) */}
        <DisciplinesAccordion />

        {/* 5. White (#FFFFFF) */}
        <div data-cursor-color="#0891B2">
          <ProjectShowcase />
        </div>

        {/* 6. Solid Coral Pink (#F43F5E) */}
        <ImpactSection />

        {/* 7. White (#FFFFFF) */}
        <div data-cursor-color="#6366F1">
          <MotionCapabilities />
        </div>

        {/* 8. Solid Indigo / Purple (#6366F1) */}
        <ProcessStepper />

        {/* 9. White (#FFFFFF) */}
        <div data-cursor-color="#EC4899">
          <CapabilitiesMatrix />
        </div>

        {/* 10. Solid Emerald (#00D664) */}
        <ScrollRevealStory />

        {/* 11. Light Neutral (#F5F5F3) */}
        <div data-cursor-color="#A3E635">
          <StudioCulture />
        </div>
        </main>
      )}

      {/* 12. Footer */}
      <div data-cursor-color="#111315">
        <FooterSection />
      </div>
    </div>
  )
}

export function App() {
  return (
    <ThemeColorProvider>
      <AppContent />
    </ThemeColorProvider>
  )
}

export default App
