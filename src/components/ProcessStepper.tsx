import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"
import { MAGIC_MOVE_SPRING } from "@/components/ui/magic-move"
import { isLightColor, useThemeColors } from "@/context/ThemeColorContext"

const STEPS = [
  {
    id: 1,
    num: "1.",
    weeks: "1–2 Weeks",
    heading: "Discover",
    badge: "Research",
    description:
      "Understanding your business, target audience, competitors, and product goals before a single pixel is designed.",
    accent: "#00D664",
    image: "/images/studio-culture.jpg",
  },
  {
    id: 2,
    num: "2.",
    weeks: "3–4 Weeks",
    heading: "Define & Prototype",
    badge: "Design Systems",
    description:
      "Rapid wireframing, high-fidelity UI systems, and 60fps interactive prototypes that let your team feel the product early.",
    accent: "#2563EB",
    image: "/images/project-mobile.jpg",
  },
  {
    id: 3,
    num: "3.",
    weeks: "5–12 Weeks",
    heading: "Design & Deliver",
    badge: "Engineering",
    description:
      "Production Flutter apps, React & Next.js platforms, and 3D motion engineered for speed, reliability, and scale.",
    accent: "#F43F5E",
    image: "/images/project-dashboard.jpg",
  },
]

export function ProcessStepper() {
  const [activeId, setActiveId] = useState(1)
  const activeStep = STEPS.find((s) => s.id === activeId) ?? STEPS[0]
  const { colors } = useThemeColors()
  const isLight = isLightColor(colors.process)

  return (
    <section
      data-cursor-color={isLight ? "#111315" : "#FFFFFF"}
      className={`py-24 transition-colors duration-300 md:py-32 ${isLight ? "text-[#111315]" : "text-white"
        }`}
      style={{ backgroundColor: colors.process }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <BlurFade className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span
              className={`font-mono text-xs font-semibold tracking-wider uppercase ${isLight ? "text-[#525860]" : "text-white/80"
                }`}
            >
              How a project moves
            </span>
            <h2
              className={`mt-2 text-4xl font-semibold tracking-tight md:text-5xl ${isLight ? "text-[#111315]" : "text-white"
                }`}
            >
              Twelve weeks from workshop to launch.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-7 lg:justify-end">
            <div
              className={`inline-flex items-center gap-2 rounded-full p-2 backdrop-blur-xs ${isLight ? "bg-black/[0.06]" : "bg-white/15"
                }`}
            >
              {STEPS.map((step) => {
                const isSelected = step.id === activeId
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveId(step.id)}
                    className="relative flex h-11 items-center gap-2 rounded-full px-5 font-mono text-xs font-semibold transition-colors active:scale-[0.96]"
                    style={{
                      color: isSelected
                        ? isLight
                          ? "#FFFFFF"
                          : "#111315"
                        : isLight
                          ? "#111315"
                          : "#FFFFFF",
                    }}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="process-step-pill"
                        transition={MAGIC_MOVE_SPRING}
                        className={`absolute inset-0 rounded-full ${isLight ? "bg-[#111315]" : "bg-white"
                          }`}
                      />
                    )}
                    <span className="relative z-10">{step.num}</span>
                    <span className="relative z-10 hidden sm:inline">{step.weeks}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </BlurFade>

        {/* Animated White Stage Card */}
        <BlurFade delay={0.1}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeStep.id}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            data-cursor="View"
            className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[32px] bg-white p-8 text-[#111315] md:p-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F6F8F7] px-4 py-1.5 text-xs font-semibold text-[#111315]">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: activeStep.accent }}
                  />
                  {activeStep.badge}
                </span>
                <span className="font-mono text-xs font-semibold text-[#525860]">
                  {activeStep.weeks}
                </span>
              </div>

              <h3 className="mt-6 text-3xl font-semibold tracking-tight text-[#111315] md:text-4xl">
                {activeStep.heading}
              </h3>

              <p className="mt-4 text-lg leading-relaxed text-[#525860]">
                {activeStep.description}
              </p>

              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#111315] px-6 py-3 text-xs font-semibold text-white transition-transform duration-150 hover:bg-[#146EF5] active:scale-[0.96]"
              >
                <span>Start a sprint</span>
                <ArrowUpRight className="h-4 w-4 text-[#00EA6A]" />
              </a>
            </div>

            <div className="lg:col-span-6">
              <div className="h-64 w-full overflow-hidden rounded-2xl bg-[#F6F8F7] outline-1 outline-black/10 md:h-80">
                <img
                  src={activeStep.image}
                  alt={activeStep.heading}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        </BlurFade>
      </div>
    </section>
  )
}
