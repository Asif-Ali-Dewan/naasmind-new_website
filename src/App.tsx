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
import { TeamPage } from "@/components/TeamPage"
import { ThemeColorProvider, useThemeColors } from "@/context/ThemeColorContext"

type ActivePage = "home" | "career" | "policy" | "team"

function getPageFromHash(): ActivePage {
  const hash = window.location.hash
  if (hash === "#career") return "career"
  if (hash === "#policy") return "policy"
  if (hash === "#team") return "team"
  return "home"
}

const THEME_SWITCH_OPTIONS = [
  { id: null, label: "Default", dot: "#00D664" },
  { id: "charcoal-ash-cream", label: "Charcoal", dot: "#14161A" },
  { id: "charcoal-cobalt-blue", label: "Blue", dot: "#2563EB" },
  { id: "indigo-lavender", label: "Indigo", dot: "#6366F1" },
  { id: "coral-rose", label: "Coral Rose", dot: "#F43F5E" },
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
      } else if (window.location.hash.length > 1) {
        const targetId = window.location.hash.slice(1)
        requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" })
        })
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
      {/* Top-Left Small Minimal Theme Switcher */}
      <div
        role="group"
        aria-label="Theme color switcher"
        className="fixed top-[88px] left-4 z-50 inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white/85 px-2 py-1.5 shadow-xs backdrop-blur-md xl:top-7 xl:left-5"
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
              className="relative flex h-4 w-4 cursor-pointer items-center justify-center rounded-full transition-transform duration-150 hover:scale-115 active:scale-95"
            >
              {isActive && (
                <motion.span
                  layoutId="top-left-theme-pill"
                  transition={{ type: "spring", stiffness: 450, damping: 30 }}
                  className="absolute -inset-0.5 rounded-full ring-[1.5px] ring-[#111315]"
                />
              )}
              <span
                className="relative z-10 h-3 w-3 rounded-full border border-black/10"
                style={{ backgroundColor: opt.dot }}
              />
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
      ) : activePage === "team" ? (
        <main>
          <TeamPage onBackHome={handleBackHome} />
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
