import { useState } from "react"
import { motion } from "motion/react"
import { Asterisk, Code2, Cog, Triangle } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"
import { useThemeColors } from "@/context/ThemeColorContext"

const CAPABILITIES = [
  { num: "01", title: "Software Engineering", color: "#00D664" },
  { num: "02", title: "Design & UX", color: "#2563EB" },
  { num: "03", title: "Mobile Apps", color: "#F97316" },
  { num: "04", title: "Motion & 3D", color: "#EC4899" },
  { num: "05", title: "Research", color: "#0891B2" },
  { num: "06", title: "Artificial Intelligence (AI)", color: "#6366F1" },
  { num: "07", title: "SaaS & WordPress", color: "#059669" },
  { num: "08", title: "Digital Growth", color: "#00D664" },
  { num: "09", title: "Web Development", color: "#146EF5" },
]

export function CapabilitiesMatrix() {
  const [hovered, setHovered] = useState<string | null>(null)
  const { colors } = useThemeColors()

  return (
    <section
      id="services"
      className="scroll-mt-20 py-24 transition-colors duration-300 md:py-32"
      style={{ backgroundColor: colors.capabilities }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Ollyo ref_3 Bold Solid Geometric Art Bento + Inline Superscript Capabilities */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Solid Bold Geometric Art Blocks */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            <BlurFade delay={0}>
            <motion.div
              whileHover={{ scale: 1.03, rotate: -1 }}
              transition={{ duration: 0.2 }}
              className="flex h-44 items-center justify-center rounded-2xl bg-[#00D664] p-6"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              >
                <Cog className="h-20 w-20 text-[#111315]" strokeWidth={2.2} />
              </motion.div>
            </motion.div>
            </BlurFade>

            <BlurFade delay={0.07}>
            <motion.div
              whileHover={{ scale: 1.03, rotate: 1 }}
              transition={{ duration: 0.2 }}
              className="flex h-44 items-center justify-center rounded-2xl bg-[#2563EB] p-6"
            >
              <Code2 className="h-20 w-20 text-[#A3E635]" strokeWidth={2.2} />
            </motion.div>
            </BlurFade>

            <BlurFade delay={0.14}>
            <motion.div
              whileHover={{ scale: 1.03, rotate: 1 }}
              transition={{ duration: 0.2 }}
              className="flex h-44 items-center justify-center rounded-2xl bg-[#6366F1] p-6"
            >
              <Asterisk className="h-20 w-20 text-white" strokeWidth={2.4} />
            </motion.div>
            </BlurFade>

            <BlurFade delay={0.21}>
            <motion.div
              whileHover={{ scale: 1.03, rotate: -1 }}
              transition={{ duration: 0.2 }}
              className="flex h-44 items-center justify-center rounded-2xl bg-[#F43F5E] p-6"
            >
              <Triangle className="h-18 w-18 fill-[#FDE047] text-[#FDE047]" />
            </motion.div>
            </BlurFade>
          </div>

          {/* Right: Ollyo-Style Inline Superscript Capabilities */}
          <BlurFade delay={0.1} className="lg:col-span-7">
            <span className="font-mono text-xs font-semibold tracking-wider text-[#525860] uppercase">
              / Core Capabilities
            </span>

            <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-3">
              {CAPABILITIES.map((cap, idx) => {
                const isActive = hovered === cap.num
                return (
                  <span key={cap.num} className="inline-flex items-baseline">
                    <motion.span
                      onMouseEnter={() => setHovered(cap.num)}
                      onMouseLeave={() => setHovered(null)}
                      whileHover={{ y: -2 }}
                      className="cursor-default text-2xl font-semibold tracking-tight transition-colors duration-150 md:text-4xl"
                      style={{ color: isActive ? cap.color : "#111315" }}
                    >
                      {cap.title}
                    </motion.span>
                    <sup
                      className="ml-1 font-mono text-xs font-semibold"
                      style={{ color: isActive ? cap.color : "#868E96" }}
                    >
                      {cap.num}
                    </sup>
                    {idx < CAPABILITIES.length - 1 && (
                      <span className="ml-4 text-2xl font-light text-[#CBD5E1] md:text-3xl">
                        /
                      </span>
                    )}
                  </span>
                )
              })}
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  )
}
