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
        <div className="grid grid-cols-1 gap-5 md:grid-cols-6 md:auto-rows-[275px]">
          {/* Bento 1 (4x1): Complete Full-Width Animated Design-to-Code Pipeline */}
          <BlurFade delay={0.04} className="md:col-span-4">
            <div className="surface-card flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-[#F6F8F7] p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#047857]">
                  Full-Stack Product Pipeline
                </span>
                <span className="font-mono text-xs text-[#525860]">60fps Native</span>
              </div>

              {/* Doodle Cart & PM Pulling Stage + Step Track */}
              <div className="relative my-1 flex flex-col justify-end pt-16 sm:pt-18">
                {/* Animated Black & White Doodle Crew Riding/Pulling Along the Track */}
                <div className="pointer-events-none absolute inset-x-4 top-0 h-[76px] sm:inset-x-8">
                  <motion.div
                    animate={{
                      left: ["0%", "70%"],
                      opacity: [0, 1, 1, 1, 0],
                    }}
                    transition={{
                      left: { duration: 6.5, repeat: Infinity, ease: "linear" },
                      opacity: {
                        duration: 6.5,
                        repeat: Infinity,
                        times: [0, 0.08, 0.5, 0.9, 1],
                      },
                    }}
                    className="absolute top-0 w-[168px] sm:w-[186px]"
                  >
                    <svg
                      viewBox="0 0 190 78"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-auto w-full"
                      aria-label="Black and white doodle Product Manager pulling a cart with UI/UX Designer, Developer, and SQA"
                    >
                      {/* Role Labels */}
                      <text x="27" y="9" textAnchor="middle" fill="#111315" fontSize="6.5" fontWeight="700" fontFamily="monospace">
                        UI/UX
                      </text>
                      <text x="56" y="9" textAnchor="middle" fill="#111315" fontSize="6.5" fontWeight="700" fontFamily="monospace">
                        DEV
                      </text>
                      <text x="85" y="9" textAnchor="middle" fill="#111315" fontSize="6.5" fontWeight="700" fontFamily="monospace">
                        SQA
                      </text>
                      <text x="155" y="9" textAnchor="middle" fill="#111315" fontSize="7" fontWeight="700" fontFamily="monospace">
                        PM
                      </text>

                      {/* 1. UI/UX Designer (Doodle Stick Figure in Cart) */}
                      <g stroke="#111315" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="27" cy="21" r="6" fill="#FFFFFF" />
                        {/* Tiny doodle glasses */}
                        <circle cx="25" cy="21" r="1.4" fill="#FFFFFF" strokeWidth="1.1" />
                        <circle cx="29" cy="21" r="1.4" fill="#FFFFFF" strokeWidth="1.1" />
                        <line x1="27" y1="27" x2="27" y2="41" />
                        {/* Pencil doodle */}
                        <line x1="27" y1="32" x2="20" y2="27" />
                        <line x1="27" y1="32" x2="33" y2="36" />
                      </g>

                      {/* 2. Developer (Doodle Stick Figure in Cart) */}
                      <g stroke="#111315" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="56" cy="20" r="6" fill="#FFFFFF" />
                        {/* Tiny headphones arc */}
                        <path d="M50 20 C50 13 62 13 62 20" strokeWidth="1.4" />
                        <line x1="56" y1="26" x2="56" y2="41" />
                        <line x1="56" y1="32" x2="50" y2="37" />
                        <line x1="56" y1="32" x2="63" y2="37" />
                      </g>

                      {/* 3. SQA (Doodle Stick Figure in Cart) */}
                      <g stroke="#111315" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="85" cy="21" r="6" fill="#FFFFFF" />
                        <line x1="85" y1="27" x2="85" y2="41" />
                        <line x1="85" y1="32" x2="79" y2="36" />
                        {/* Magnifying glass / check arm */}
                        <line x1="85" y1="32" x2="93" y2="28" />
                        <circle cx="95" cy="26" r="2.5" fill="#FFFFFF" strokeWidth="1.3" />
                      </g>

                      {/* Cart Body (Black & White Doodle Wagon) */}
                      <rect
                        x="13"
                        y="39"
                        width="86"
                        height="21"
                        rx="3"
                        fill="#FFFFFF"
                        stroke="#111315"
                        strokeWidth="2.2"
                      />
                      <line x1="13" y1="47" x2="99" y2="47" stroke="#111315" strokeWidth="1.4" />
                      <line x1="42" y1="39" x2="42" y2="60" stroke="#111315" strokeWidth="1.3" />
                      <line x1="70" y1="39" x2="70" y2="60" stroke="#111315" strokeWidth="1.3" />

                      {/* Rotating Cart Wheels */}
                      {[27, 83].map((wx) => (
                        <g key={wx} transform={`translate(${wx}, 66)`}>
                          <motion.g
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                          >
                            <circle cx="0" cy="0" r="6.5" fill="#FFFFFF" stroke="#111315" strokeWidth="2.1" />
                            <line x1="-5.5" y1="0" x2="5.5" y2="0" stroke="#111315" strokeWidth="1.3" />
                            <line x1="0" y1="-5.5" x2="0" y2="5.5" stroke="#111315" strokeWidth="1.3" />
                          </motion.g>
                        </g>
                      ))}

                      {/* Rope Tied from Cart Front to Product Manager's Hands */}
                      <path
                        d="M99 49 Q116 53 136 42"
                        stroke="#111315"
                        strokeWidth="2"
                        strokeLinecap="round"
                        fill="none"
                      />

                      {/* 4. Product Manager Pulling the Rope (Leaning Forward + Walking Legs) */}
                      <g stroke="#111315" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                        {/* Head */}
                        <circle cx="155" cy="21" r="6.5" fill="#FFFFFF" />
                        {/* Torso leaning forward right */}
                        <line x1="154" y1="28" x2="149" y2="48" />
                        {/* Arms reaching back to grip & pull the rope */}
                        <line x1="152" y1="33" x2="136" y2="42" />
                        <line x1="152" y1="35" x2="139" y2="45" />
                        {/* Animated Walking Stick Legs */}
                        <motion.line
                          x1="149"
                          y1="48"
                          y2="71"
                          animate={{ x2: [141, 159, 141] }}
                          transition={{ duration: 0.75, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <motion.line
                          x1="149"
                          y1="48"
                          y2="71"
                          animate={{ x2: [159, 141, 159] }}
                          transition={{ duration: 0.75, repeat: Infinity, ease: "easeInOut" }}
                        />
                      </g>
                    </svg>
                  </motion.div>
                </div>

                {/* Pipeline Nodes & Track Line */}
                <div className="relative flex items-center justify-between gap-2 px-2 md:px-8">
                  {/* Full-Width Track from first node center to last node center */}
                  <div className="pointer-events-none absolute inset-x-16 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-black/[0.08]">
                    {/* Traveling progress signal synced with PM pulling the cart */}
                    <motion.div
                      animate={{
                        left: ["-18%", "100%"],
                        backgroundColor: ["#00D664", "#2563EB", "#F97316", "#00D664"],
                      }}
                      transition={{
                        left: { duration: 6.5, repeat: Infinity, ease: "linear" },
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
