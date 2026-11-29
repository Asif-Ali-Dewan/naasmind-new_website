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

interface DoodlePipelineCrewProps {
  strokeColor?: string
  duration?: number
}

/**
 * Pure vectorized, transparent-background black-and-white doodle SVG:
 * Product Manager pulling a wheeled cart carrying UI/UX, Developer, and SQA.
 */
function DoodlePipelineCrew({
  strokeColor = "#111315",
  duration = 7.2,
}: DoodlePipelineCrewProps) {
  return (
    <motion.div
      animate={{
        left: ["2%", "21%", "40%", "59%", "78%"],
        y: [8, -7, 6, -8, 2],
        rotate: [-7, -11, 6, -11, 0],
        opacity: [0, 1, 1, 1, 0],
      }}
      transition={{
        left: { duration, repeat: Infinity, ease: "linear", times: [0, 0.25, 0.5, 0.75, 1] },
        y: { duration, repeat: Infinity, ease: "easeInOut", times: [0, 0.25, 0.5, 0.75, 1] },
        rotate: { duration, repeat: Infinity, ease: "easeInOut", times: [0, 0.25, 0.5, 0.75, 1] },
        opacity: {
          duration,
          repeat: Infinity,
          times: [0, 0.08, 0.5, 0.9, 1],
        },
      }}
      className="absolute top-0 w-[116px] origin-bottom sm:w-[128px]"
    >
      <svg
        viewBox="0 0 196 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
        aria-label="Black outline doodle Product Manager pulling hard on a rope with UI/UX, Developer, and SQA in a cart across hills"
      >
        {/* Role Labels */}
        <text x="27" y="9" textAnchor="middle" fill={strokeColor} fontSize="7" fontWeight="700" fontFamily="monospace">
          UI/UX
        </text>
        <text x="56" y="9" textAnchor="middle" fill={strokeColor} fontSize="7" fontWeight="700" fontFamily="monospace">
          DEV
        </text>
        <text x="85" y="9" textAnchor="middle" fill={strokeColor} fontSize="7" fontWeight="700" fontFamily="monospace">
          SQA
        </text>
        <text x="163" y="10" textAnchor="middle" fill={strokeColor} fontSize="7.5" fontWeight="700" fontFamily="monospace">
          PM
        </text>

        {/* Cart + Team Slight Bump Motion */}
        <motion.g
          animate={{ y: [0, -1, 0.5, -1, 0] }}
          transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* 1. UI/UX Designer */}
          <g stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="27" cy="22" r="5.8" fill="none" />
            <line x1="27" y1="28" x2="27" y2="40" />
            <line x1="27" y1="33" x2="20" y2="28" />
            <line x1="27" y1="33" x2="33" y2="37" />
          </g>

          {/* 2. Developer */}
          <g stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="56" cy="21" r="5.8" fill="none" />
            <path d="M50 21 C50 14 62 14 62 21" strokeWidth="1.5" />
            <line x1="56" y1="27" x2="56" y2="40" />
            <line x1="56" y1="33" x2="50" y2="38" />
            <line x1="56" y1="33" x2="62" y2="38" />
          </g>

          {/* 3. SQA */}
          <g stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="85" cy="22" r="5.8" fill="none" />
            <line x1="85" y1="28" x2="85" y2="40" />
            <line x1="85" y1="33" x2="79" y2="37" />
            <line x1="85" y1="33" x2="93" y2="29" />
            <circle cx="95" cy="27" r="2.4" fill="none" strokeWidth="1.5" />
          </g>

          {/* Cart Frame (Transparent, Open Outline) */}
          <rect
            x="13"
            y="40"
            width="86"
            height="20"
            rx="3"
            fill="none"
            stroke={strokeColor}
            strokeWidth="2.4"
          />
          <line x1="13" y1="48" x2="99" y2="48" stroke={strokeColor} strokeWidth="1.4" />
        </motion.g>

        {/* Rotating Cart Wheels (Transparent) */}
        {[27, 83].map((wx) => (
          <g key={wx} transform={`translate(${wx}, 67)`}>
            <motion.g
              animate={{ rotate: 360 }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
            >
              <circle cx="0" cy="0" r="6.5" fill="none" stroke={strokeColor} strokeWidth="2.3" />
              <line x1="-5.5" y1="0" x2="5.5" y2="0" stroke={strokeColor} strokeWidth="1.4" />
              <line x1="0" y1="-5.5" x2="0" y2="5.5" stroke={strokeColor} strokeWidth="1.4" />
            </motion.g>
          </g>
        ))}

        {/* Taut Strained Rope (straight under heavy tension!) */}
        <line
          x1="99"
          y1="50"
          x2="139"
          y2="45"
          stroke={strokeColor}
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* 4. Product Manager Leaning Steeply Forward & Pulling Hard */}
        <motion.g
          animate={{ rotate: [0, -3.5, 0, -3.5, 0] }}
          transition={{ duration: 0.75, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "152px", originY: "71px" }}
          stroke={strokeColor}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Head pitched forward */}
          <circle cx="164" cy="24" r="6.2" fill="none" />
          {/* Determined Effort Brow / Eye */}
          <path d="M165 22 L167.5 23.5 L165 24.5" strokeWidth="1.4" />

          {/* Animated Sweat Drops Popping from Effort */}
          <motion.path
            d="M173 17 Q175 19.5 173 21"
            strokeWidth="1.4"
            animate={{ opacity: [0, 1, 0], y: [0, -2, -4] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "easeOut" }}
          />
          <motion.path
            d="M175 23 Q177.5 25 175.5 27"
            strokeWidth="1.3"
            animate={{ opacity: [0, 1, 0], x: [0, 2, 4] }}
            transition={{ duration: 0.9, delay: 0.35, repeat: Infinity, ease: "easeOut" }}
          />

          {/* Steeply Leaning Torso */}
          <line x1="161" y1="30" x2="147" y2="50" />

          {/* Both Arms Reaching Back & Gripping Rope Tightly */}
          <line x1="156" y1="35" x2="139" y2="45" />
          <line x1="154" y1="37" x2="142" y2="46" />

          {/* Heavy Strained Pulling Leg Stride */}
          <motion.path
            d="M147 50 L156 61 L161 72"
            fill="none"
            animate={{
              d: [
                "M147 50 L158 60 L163 72",
                "M147 50 L141 62 L134 72",
                "M147 50 L158 60 L163 72",
              ],
            }}
            transition={{ duration: 0.75, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M147 50 L140 62 L135 72"
            fill="none"
            animate={{
              d: [
                "M147 50 L141 62 L134 72",
                "M147 50 L158 60 L163 72",
                "M147 50 L141 62 L134 72",
              ],
            }}
            transition={{ duration: 0.75, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.g>
      </svg>
    </motion.div>
  )
}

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
        <div className="grid grid-cols-1 gap-5 md:grid-cols-6 md:auto-rows-[240px]">
          {/* Bento 1 (4x1): Complete Full-Width Animated Design-to-Code Pipeline */}
          <BlurFade delay={0.04} className="md:col-span-4">
            <div className="surface-card flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-[#F6F8F7] p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#047857]">
                  Full-Stack Product Pipeline
                </span>
                <span className="font-mono text-xs text-[#525860]">60fps Native</span>
              </div>

              {/* Compact Doodle Cart & PM Pulling Stage + Wavy Step Track */}
              <div className="relative my-1 flex flex-col justify-end pt-12 sm:pt-14">
                {/* Small Transparent Vectorized Doodle Crew */}
                <div className="pointer-events-none absolute inset-x-4 top-0 h-[56px] sm:inset-x-8">
                  <DoodlePipelineCrew />
                </div>

                {/* Pipeline Nodes & Ups-and-Downs Wavy Track */}
                <div className="relative flex items-center justify-between gap-2 px-2 md:px-8">
                  {/* Wavy Ups-and-Downs Track SVG matching the journey */}
                  <svg
                    viewBox="0 0 400 28"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-x-14 top-1/2 h-7 w-[calc(100%-7rem)] -translate-y-1/2"
                    aria-hidden="true"
                  >
                    <path
                      d="M 0 18 Q 50 3, 100 14 T 200 16 T 300 4 T 400 15"
                      fill="none"
                      stroke="rgba(17,19,21,0.12)"
                      strokeWidth="2.5"
                      strokeDasharray="4 4"
                      strokeLinecap="round"
                    />
                    <motion.path
                      d="M 0 18 Q 50 3, 100 14 T 200 16 T 300 4 T 400 15"
                      fill="none"
                      stroke="#00D664"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: [0, 1] }}
                      transition={{ duration: 7.2, repeat: Infinity, ease: "linear" }}
                    />
                  </svg>

                  {PIPELINE_STEPS.map((step, i) => {
                    const Icon = step.icon
                    return (
                      <motion.div
                        key={step.label}
                        whileHover={{ y: -4 }}
                        animate={{
                          y: i === 1 ? -4 : i === 2 ? 2 : 0,
                          boxShadow: [
                            "0px 2px 6px rgba(17,19,21,0.05)",
                            `0px 6px 20px ${step.color}33`,
                            "0px 2px 6px rgba(17,19,21,0.05)",
                          ],
                        }}
                        transition={{
                          boxShadow: {
                            duration: 7.2,
                            repeat: Infinity,
                            delay: i * 2.3,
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
