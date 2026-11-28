import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { HeroLogo3D } from "@/components/HeroLogo3D"
import { HeroColorCustomizer } from "@/components/HeroColorCustomizer"
import { useThemeColors } from "@/context/ThemeColorContext"

const ROTATING_FOCUS = ["Experiences", "Mobile Apps", "3D Motion", "SaaS Systems"]

function useLiveClock() {
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    })
  )

  useEffect(() => {
    const id = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      )
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return time
}

export function HeroSection() {
  const [wordIdx, setWordIdx] = useState(0)
  const liveTime = useLiveClock()
  const { colors } = useThemeColors()

  useEffect(() => {
    const id = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % ROTATING_FOCUS.length)
    }, 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      className="relative flex min-h-[calc(100vh-5rem)] flex-col justify-between overflow-hidden pt-10 pb-8 transition-colors duration-300 md:pt-16"
      style={{ backgroundColor: colors.hero }}
    >
      {/* Subtle Architectural Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(17,19,21,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,21,0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Dynamic Kinetic Headline + Multi-Tone Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            className="lg:col-span-6"
          >
            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 18, filter: "blur(4px)" },
                visible: { opacity: 1, y: 0, filter: "blur(0px)" },
              }}
              className="text-5xl leading-[0.98] font-semibold tracking-[-0.045em] text-[#111315] sm:text-6xl lg:text-[74px]"
            >
              Crafting Bold
              <br />
              <span className="relative inline-block min-w-[8ch] text-[#2563EB]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={ROTATING_FOCUS[wordIdx]}
                    initial={{ y: 18, opacity: 0, filter: "blur(4px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: -16, opacity: 0, filter: "blur(4px)" }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block"
                  >
                    {ROTATING_FOCUS[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <br />
              That Scale
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
                visible: { opacity: 1, y: 0, filter: "blur(0px)" },
              }}
              className="mt-6 max-w-md text-base leading-relaxed text-[#525860]"
            >
              A multidisciplinary product studio turning complex ideas into fast mobile apps,
              human-centered UI, and tactile 3D motion.
            </motion.p>

            {/* Trust Stack + Dual CTAs */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
                visible: { opacity: 1, y: 0, filter: "blur(0px)" },
              }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#contact"
                data-cursor="Start"
                className="group inline-flex h-13 items-center gap-2 rounded-full bg-[#00D664] pl-6 pr-5 text-sm font-semibold text-[#111315] transition-transform duration-150 hover:bg-[#00EA6A] active:scale-[0.96]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#flagship"
                data-cursor="Scroll"
                className="surface-card group inline-flex h-13 items-center gap-2 rounded-full bg-white pl-6 pr-5 text-sm font-semibold text-[#111315] transition-transform duration-150 hover:bg-[#111315] hover:text-white active:scale-[0.96]"
              >
                <span>Explore Key Brands</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </motion.div>

            {/* Simple Editorial Proof Metrics */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 },
              }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#525860]"
            >
              <div className="flex items-center gap-1.5">
                <span className="font-mono font-bold text-[#111315]">60+</span>
                <span>Shipped Products</span>
              </div>
              <span className="h-3 w-px bg-black/15" />
              <div className="flex items-center gap-1.5">
                <span className="font-mono font-bold text-[#111315]">4.9/5</span>
                <span>Client Rating</span>
              </div>
              <span className="h-3 w-px bg-black/15" />
              <div className="flex items-center gap-1.5">
                <span className="font-mono font-bold text-[#111315]">60fps</span>
                <span>Native &amp; 3D Craft</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Interactive 3D Assembling Logo */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <HeroLogo3D />
          </motion.div>
        </div>
      </div>

      {/* Customise Base Color Bar + Bottom Studio Info Strip */}
      <div className="relative z-10 mx-auto mt-10 w-full max-w-7xl space-y-5 px-6 lg:px-10">
        <HeroColorCustomizer />

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.08] pt-5 font-mono text-xs text-[#525860]">
          <span>Dhaka, Bangladesh · Saitama, Japan</span>
          <span className="tabular-nums text-[#111315]">{liveTime}</span>
        </div>
      </div>
    </section>
  )
}
