import { useEffect, useState } from "react"
import Lenis from "lenis"
import { SmoothCursor } from "@/components/ui/smooth-cursor"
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
import { isLightColor, ThemeColorProvider, useThemeColors } from "@/context/ThemeColorContext"

type ActivePage = "home" | "career" | "policy" | "team" | "projects"

function getPageFromHash(): ActivePage {
  const hash = window.location.hash
  if (hash === "#career") return "career"
  if (hash === "#policy") return "policy"
  if (hash === "#team") return "team"
  if (hash === "#projects") return "projects"
  return "home"
}

function AppContent() {
  const [activePage, setActivePage] = useState<ActivePage>(() => getPageFromHash())
  const { colors } = useThemeColors()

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
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches

    if (prefersReducedMotion || !hasFinePointer) {
      return
    }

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
    <div className="min-h-screen overflow-x-clip bg-white text-[#111315]">
      <SmoothCursor />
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
      ) : activePage === "projects" ? (
        <main data-cursor-color="#0891B2">
          <ProjectShowcase onBackHome={handleBackHome} />
        </main>
      ) : (
        <main>
        {/* 1. Light (#F7F8F6) */}
        <div data-cursor-color="#00D664">
          <HeroSection />
        </div>

        {/* 2. Ticker Strip — Midnight Charcoal (#14161A) */}
        <div
          data-cursor-color="#00D664"
          className="py-4 transition-colors duration-300"
          style={{ backgroundColor: colors.marquee }}
        >
          <ScrollVelocityStrip baseVelocity={2.4}>
            <span
              className={`mx-7 text-sm font-semibold tracking-wide uppercase ${
                isLightColor(colors.marquee) ? "text-[#111315]" : "text-white"
              }`}
            >
              Mobile Apps
            </span>
            <span className="h-2 w-2 rounded-full bg-[#00D664]" />
            <span
              className={`mx-7 text-sm font-semibold tracking-wide uppercase ${
                isLightColor(colors.marquee) ? "text-[#111315]" : "text-white"
              }`}
            >
              UI/UX Systems
            </span>
            <span className="h-2 w-2 rounded-full bg-[#146EF5]" />
            <span
              className={`mx-7 text-sm font-semibold tracking-wide uppercase ${
                isLightColor(colors.marquee) ? "text-[#111315]" : "text-white"
              }`}
            >
              Motion &amp; 3D
            </span>
            <span className="h-2 w-2 rounded-full bg-[#00D664]" />
            <span
              className={`mx-7 text-sm font-semibold tracking-wide uppercase ${
                isLightColor(colors.marquee) ? "text-[#111315]" : "text-white"
              }`}
            >
              SaaS Platforms
            </span>
            <span className="h-2 w-2 rounded-full bg-[#146EF5]" />
          </ScrollVelocityStrip>
        </div>

        {/* 3. Light (#F7F8F6) */}
        <div data-cursor-color="#146EF5">
          <FlagshipSpotlight />
        </div>

        {/* 4. Dark Midnight Charcoal (#14161A) */}
        <DisciplinesAccordion />

        {/* 5. Light (#F7F8F6) */}
        <div data-cursor-color="#146EF5">
          <MotionCapabilities />
        </div>

        {/* 6. Dark Midnight Charcoal (#14161A) */}
        <ImpactSection />

        {/* 7. Light (#F7F8F6) */}
        <div data-cursor-color="#146EF5">
          <CapabilitiesMatrix />
        </div>

        {/* 8. Light Warm Off-White (#F5F3EE) */}
        <ScrollRevealStory />

        {/* 9. Dark Midnight Charcoal (#14161A) */}
        <ProcessStepper />

        {/* 10. Light (#F7F8F6) */}
        <div data-cursor-color="#146EF5">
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
