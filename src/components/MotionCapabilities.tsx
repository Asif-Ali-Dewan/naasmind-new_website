import { motion } from "motion/react"
import { Box, Code2, Layers, Smartphone, Sparkles, Timer } from "lucide-react"
import { AccordionApp, type AccordionItemData } from "@/components/card-split-accordian"
import { BlurFade } from "@/components/ui/blur-fade"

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

export function MotionCapabilities() {
  return (
    <section id="bento" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Ollyo-Style "What Value Means To Us" Split + Watermelon Split Accordion */}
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
        <div className="grid grid-cols-1 gap-5 md:grid-cols-6 md:auto-rows-[210px]">
          {/* Bento 1 (4x1): Animated Design-to-Code Pipeline */}
          <BlurFade delay={0.04} className="md:col-span-4">
            <div
              data-cursor="Pipeline"
              className="surface-card flex h-full flex-col justify-between rounded-3xl bg-[#F6F8F7] p-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#047857]">
                  Full-Stack Product Pipeline
                </span>
                <span className="font-mono text-xs text-[#525860]">60fps Native</span>
              </div>

              <div className="relative flex items-center justify-between gap-4 px-2 md:px-8">
                <div className="absolute inset-x-14 top-1/2 h-[2px] -translate-y-1/2 bg-black/[0.08]">
                  <motion.div
                    animate={{ x: ["-10%", "110%"] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    className="h-full w-20 rounded-full bg-[#00D664]"
                  />
                </div>

                {[
                  { label: "UI Design", icon: Layers },
                  { label: "Engineering", icon: Code2 },
                  { label: "Mobile & Web", icon: Smartphone },
                ].map((step) => {
                  const Icon = step.icon
                  return (
                    <motion.div
                      key={step.label}
                      whileHover={{ y: -4 }}
                      className="surface-card relative z-10 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3"
                    >
                      <Icon className="h-4 w-4 text-[#047857]" />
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
            <div
              data-cursor="Motion"
              className="surface-card flex h-full flex-col justify-between rounded-3xl bg-[#ECFDF5] p-6"
            >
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
