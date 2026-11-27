import { useEffect } from "react"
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

export function App() {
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
      <SmoothCursor />
      <ScrollProgress />
      <ScrollPercentageRing />
      <Navbar />

      <main>
        {/* 1. Light (#F7F8F6) */}
        <div data-cursor-color="#00D664">
          <HeroSection />
        </div>

        {/* 2. Solid Emerald (#00D664) */}
        <div data-cursor-color="#111315" className="bg-[#00D664] py-4">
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

      {/* 12. White (#FFFFFF) + Emerald CTA */}
      <div data-cursor-color="#111315">
        <FooterSection />
      </div>
    </div>
  )
}

export default App
