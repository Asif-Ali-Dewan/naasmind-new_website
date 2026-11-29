import { useEffect, useState } from "react"
import Lenis from "lenis"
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

function AppContent() {
  const [activePage, setActivePage] = useState<ActivePage>(() => getPageFromHash())
  const { colors, activePresetId, applyPalettePreset, resetColors } = useThemeColors()
  const isCharcoalActive = activePresetId === "charcoal-ash-cream"
  const isBlueActive = activePresetId === "charcoal-cobalt-blue"
  const isIndigoActive = activePresetId === "indigo-lavender"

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
      {/* Top-Left Theme Switcher Circles */}
      <div className="fixed top-5 left-5 z-50 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() =>
            isCharcoalActive ? resetColors() : applyPalettePreset("charcoal-ash-cream")
          }
          title={
            isCharcoalActive
              ? "Switch back to original colors"
              : "Apply Charcoal Midnight & Soft Ash-Cream"
          }
          aria-label="Toggle Charcoal Midnight and Soft Ash-Cream theme"
          aria-pressed={isCharcoalActive}
          className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#14161A] shadow-md transition-transform duration-200 hover:scale-110 active:scale-95 ${
            isCharcoalActive
              ? "ring-2 ring-[#F3F1EC] ring-offset-2 ring-offset-[#14161A]"
              : "ring-1 ring-black/15"
          }`}
        >
          {isCharcoalActive && <span className="h-2 w-2 rounded-full bg-[#F3F1EC]" />}
        </button>

        <button
          type="button"
          onClick={() =>
            isBlueActive ? resetColors() : applyPalettePreset("charcoal-cobalt-blue")
          }
          title={
            isBlueActive
              ? "Switch back to original colors"
              : "Apply Cobalt Blue & White"
          }
          aria-label="Toggle Cobalt Blue and White theme"
          aria-pressed={isBlueActive}
          className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#2563EB] shadow-md transition-transform duration-200 hover:scale-110 active:scale-95 ${
            isBlueActive
              ? "ring-2 ring-white ring-offset-2 ring-offset-[#2563EB]"
              : "ring-1 ring-black/15"
          }`}
        >
          {isBlueActive && <span className="h-2 w-2 rounded-full bg-white" />}
        </button>

        <button
          type="button"
          onClick={() =>
            isIndigoActive ? resetColors() : applyPalettePreset("indigo-lavender")
          }
          title={
            isIndigoActive
              ? "Switch back to original colors"
              : "Apply Indigo & White"
          }
          aria-label="Toggle Indigo and White theme"
          aria-pressed={isIndigoActive}
          className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#6366F1] shadow-md transition-transform duration-200 hover:scale-110 active:scale-95 ${
            isIndigoActive
              ? "ring-2 ring-white ring-offset-2 ring-offset-[#6366F1]"
              : "ring-1 ring-black/15"
          }`}
        >
          {isIndigoActive && <span className="h-2 w-2 rounded-full bg-white" />}
        </button>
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
