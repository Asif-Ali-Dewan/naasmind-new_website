import { motion } from "motion/react"
import { Box, Code2, Layers, Smartphone, Sparkles, Timer } from "lucide-react"
import { AccordionApp, type AccordionItemData } from "@/components/card-split-accordian"
import { BlurFade } from "@/components/ui/blur-fade"
import { useThemeColors } from "@/context/ThemeColorContext"

const VALUE_ACCORDION_ITEMS: AccordionItemData[] = [
  {
    id: 1,
    title: "Saving time where it matters",
    icon: <Timer className="h-4 w-4 text-[#047857]" />,
    content:
      "Our products eliminate repetitive work and unnecessary steps, helping teams focus on outcomes rather than friction.",
  },
  {
    id: 2,
    title: "Reducing operational complexity",
    icon: <Layers className="h-4 w-4 text-[#047857]" />,
    content:
      "Clear interfaces, logical flows, and fewer decisions lead to faster onboarding and fewer errors.",
  },
  {
    id: 3,
    title: "Supporting long-term growth",
    icon: <Sparkles className="h-4 w-4 text-[#047857]" />,
    content:
      "Built on clean, scalable architecture so your platform stays fast as your users and features grow.",
  },
  {
    id: 4,
    title: "60fps Motion & 3D Craft",
    icon: <Box className="h-4 w-4 text-[#047857]" />,
    content:
      "Fluid micro-interactions and interactive 3D visuals that guide attention without slowing down the experience.",
  },
]

const PIPELINE_STEPS = [
  { label: "UI Design", icon: Layers, color: "#00D664", bg: "#DCFCE7" },
  { label: "Engineering", icon: Code2, color: "#2563EB", bg: "#DBEAFE" },
  { label: "Mobile & Web", icon: Smartphone, color: "#F97316", bg: "#FFEDD5" },
]

export function MotionCapabilities() {
  const { colors } = useThemeColors()
  return (
    <section
      id="bento"
      className="py-24 transition-colors duration-300 md:py-32"
      style={{ backgroundColor: colors.motion }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* "What Value Means To Us" Split + Watermelon Split Accordion */}
        <div className="mb-20 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <BlurFade className="lg:col-span-5">
            <span className="text-xs font-semibold tracking-wide text-[#047857]">
              What Value Means To Us
            </span>
            <h2 className="mt-2 text-4xl font-semibold tracking-tight text-[#111315] md:text-5xl">
              Discipline, Perspective, Growth.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#525860]">
              Every interface we ship balances expressive motion with calm, predictable usability.
            </p>
          </BlurFade>

          <BlurFade delay={0.08} className="lg:col-span-7">
            <AccordionApp items={VALUE_ACCORDION_ITEMS} />
          </BlurFade>
        </div>

        {/* Clean Light Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-6 md:auto-rows-[230px]">
          {/* Bento 1 (4x1): Complete Full-Width Animated Design-to-Code Pipeline */}
          <BlurFade delay={0.04} className="md:col-span-4">
            <div className="surface-card flex h-full flex-col justify-between rounded-3xl bg-[#F6F8F7] p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#047857]">
                  Full-Stack Product Pipeline
                </span>
                <span className="font-mono text-xs text-[#525860]">60fps Native</span>
              </div>

              <div className="relative my-2 flex items-center justify-between gap-2 px-2 md:px-8">
                {/* Full-Width Track from first node center to last node center */}
                <div className="pointer-events-none absolute inset-x-16 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-black/[0.08]">
                  {/* Traveling multi-color signal pulse across 100% of track */}
                  <motion.div
                    animate={{
                      left: ["-18%", "100%"],
                      backgroundColor: ["#00D664", "#2563EB", "#F97316", "#00D664"],
                    }}
                    transition={{
                      left: { duration: 6.5, repeat: Infinity, ease: "easeInOut" },
                      backgroundColor: { duration: 6.5, repeat: Infinity, ease: "linear" },
                    }}
                    className="absolute top-0 bottom-0 w-24 rounded-full"
                  />
                </div>

                {PIPELINE_STEPS.map((step, i) => {
                  const Icon = step.icon
                  return (
                    <motion.div
                      key={step.label}
                      whileHover={{ y: -4 }}
                      animate={{
                        boxShadow: [
                          "0px 2px 6px rgba(17,19,21,0.05)",
                          `0px 6px 20px ${step.color}33`,
                          "0px 2px 6px rgba(17,19,21,0.05)",
                        ],
                      }}
                      transition={{
                        boxShadow: {
                          duration: 6.5,
                          repeat: Infinity,
                          delay: i * 2.1,
                          ease: "easeInOut",
                        },
                      }}
                      className="relative z-10 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3"
                    >
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-xl"
                        style={{ backgroundColor: step.bg, color: step.color }}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-xs font-semibold text-[#111315]">{step.label}</span>
                    </motion.div>
                  )
                })}
              </div>

              <div className="text-xs text-[#525860]">
                Flutter · React · Next.js · WordPress
              </div>
            </div>
          </BlurFade>

          {/* Bento 2 (2x1): Motion & 3D */}
          <BlurFade delay={0.1} className="md:col-span-2">
            <div className="surface-card flex h-full flex-col justify-between rounded-3xl bg-[#DCFCE7] p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#047857]">Motion &amp; 3D</span>
                <Sparkles className="h-4 w-4 text-[#047857]" />
              </div>

              <div className="flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                  className="relative flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-[#047857]/40"
                >
                  <span className="absolute -top-1.5 h-3 w-3 rounded-full bg-[#00D664]" />
                </motion.div>
              </div>

              <div className="text-xs font-medium text-[#047857]">
                Interactive storytelling
              </div>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  )
}
