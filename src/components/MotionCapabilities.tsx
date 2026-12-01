import { useState } from "react"
import { motion } from "motion/react"
import {
  ArrowUpRight,
  Code2,
  Compass,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"
import { isLightColor, useThemeColors } from "@/context/ThemeColorContext"

interface PipelineStage {
  id: string
  step: string
  label: string
  detail: string
  stack: string
  metric: string
  color: string
  glow: string
  icon: typeof Layers
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "design",
    step: "01",
    label: "UI Design",
    detail: "Design tokens, component architecture & interactive Figma prototypes.",
    stack: "Figma · Design Tokens",
    metric: "Pixel Precise",
    color: "#00D664",
    glow: "rgba(0, 214, 100, 0.35)",
    icon: Layers,
  },
  {
    id: "engineering",
    step: "02",
    label: "Engineering",
    detail: "Type-safe React, Next.js & Postgres APIs engineered for calm reliability.",
    stack: "React · Next.js · Supabase",
    metric: "Type-Safe Core",
    color: "#38BDF8",
    glow: "rgba(56, 189, 248, 0.35)",
    icon: Code2,
  },
  {
    id: "mobile",
    step: "03",
    label: "Mobile & Web",
    detail: "Fluid 60fps cross-platform iOS, Android & responsive web experiences.",
    stack: "Flutter · Tailwind · Edge",
    metric: "60fps Native",
    color: "#FB923C",
    glow: "rgba(251, 146, 60, 0.35)",
    icon: Smartphone,
  },
  {
    id: "scale",
    step: "04",
    label: "Launch & Scale",
    detail: "Real-time telemetry, SEO structure, and rapid post-launch iteration.",
    stack: "CI/CD · Analytics · Cloud",
    metric: "99.9% Uptime",
    color: "#F472B6",
    glow: "rgba(244, 114, 182, 0.35)",
    icon: Zap,
  },
]

const VALUE_PILLARS = [
  {
    num: "01",
    title: "Discipline",
    tagline: "Architecture before pixels.",
    description:
      "Every button, route, and schema is backed by strict code standards, reusable tokens, and predictable state.",
    badge: "System Craft",
    accent: "#00D664",
    accentDark: "#047857",
    surfaceBg: "linear-gradient(145deg, #ECFDF5 0%, #DCFCE7 100%)",
    borderColor: "rgba(0, 214, 100, 0.28)",
    icon: ShieldCheck,
  },
  {
    num: "02",
    title: "Perspective",
    tagline: "Clarity through user eyes.",
    description:
      "We challenge assumptions early with research, tactile flows, and inclusive layouts across mobile and desktop.",
    badge: "Human-First UX",
    accent: "#2563EB",
    accentDark: "#1D4ED8",
    surfaceBg: "linear-gradient(145deg, #EFF6FF 0%, #E0E7FF 100%)",
    borderColor: "rgba(37, 99, 235, 0.24)",
    icon: Compass,
  },
  {
    num: "03",
    title: "Growth",
    tagline: "Built to compound over time.",
    description:
      "Modular stacks designed so your product team ships features faster without rewriting foundations.",
    badge: "Built To Scale",
    accent: "#F97316",
    accentDark: "#C2410C",
    surfaceBg: "linear-gradient(145deg, #FFF7ED 0%, #FFE4E6 100%)",
    borderColor: "rgba(249, 115, 22, 0.26)",
    icon: TrendingUp,
  },
] as const

export function MotionCapabilities() {
  const { colors } = useThemeColors()
  const isLight = isLightColor(colors.motion)
  const [activeStageIdx, setActiveStageIdx] = useState(0)
  const activeStage = PIPELINE_STAGES[activeStageIdx] ?? PIPELINE_STAGES[0]

  return (
    <section
      id="bento"
      className="py-24 transition-colors duration-300 md:py-32"
      style={{ backgroundColor: colors.motion }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Editorial Split Header */}
        <BlurFade className="mb-12 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider uppercase">
              <span className="h-2 w-2 rounded-full bg-[#00D664]" />
              <span style={{ color: isLight ? "#047857" : "#00EA6A" }}>
                What Value Means To Us
              </span>
            </div>
            <h2
              className="mt-3 text-4xl leading-[1.02] font-bold tracking-[-0.04em] sm:text-5xl lg:text-[56px]"
              style={{ color: isLight ? "#111315" : "#F8FAFC" }}
            >
              Discipline,
              <br />
              Perspective, Growth.
            </h2>
          </div>

          <div className="max-w-sm lg:pb-1">
            <p
              className="text-sm leading-relaxed sm:text-base"
              style={{ color: isLight ? "#525860" : "rgba(248,250,252,0.75)" }}
            >
              Every interface we ship balances expressive motion with calm, predictable usability.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[10px] font-semibold tracking-wider uppercase">
              <span className="rounded-full bg-[#DCFCE7] px-2.5 py-1 text-[#047857]">Design</span>
              <span className="rounded-full bg-[#DBEAFE] px-2.5 py-1 text-[#1D4ED8]">Engineering</span>
              <span className="rounded-full bg-[#FFEDD5] px-2.5 py-1 text-[#C2410C]">Mobile</span>
              <span className="rounded-full bg-[#FCE7F3] px-2.5 py-1 text-[#BE185D]">Motion &amp; 3D</span>
            </div>
          </div>
        </BlurFade>

        {/* Top Showcase Grid: Interactive Dark Pipeline (7 cols) + Vivid Gradient Motion Lab (5 cols) */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Interactive Dark Full-Stack Pipeline Card */}
          <BlurFade delay={0.04} className="lg:col-span-7">
            <div
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-[#111315] p-6 text-white shadow-lg sm:p-8"
              style={{
                backgroundImage: `radial-gradient(75% 80% at 15% 0%, ${activeStage.glow} 0%, transparent 55%), radial-gradient(60% 70% at 95% 100%, rgba(99, 102, 241, 0.22) 0%, transparent 60%)`,
              }}
            >
              {/* Top Meta */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full transition-colors duration-300"
                    style={{ backgroundColor: activeStage.color }}
                  />
                  <span className="font-mono text-xs font-semibold tracking-wider text-white/90 uppercase">
                    Full-Stack Product Pipeline
                  </span>
                </div>
                <span
                  className="rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors duration-300"
                  style={{
                    backgroundColor: `${activeStage.color}22`,
                    color: activeStage.color,
                  }}
                >
                  {activeStage.metric}
                </span>
              </div>

              {/* Interactive Multi-Color Connected Pipeline */}
              <div className="relative z-10 my-8">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {PIPELINE_STAGES.map((stage, idx) => {
                    const Icon = stage.icon
                    const isActive = idx === activeStageIdx
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => setActiveStageIdx(idx)}
                        onMouseEnter={() => setActiveStageIdx(idx)}
                        className={`group relative flex cursor-pointer flex-col items-start rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                          isActive
                            ? "border-white/25 bg-white/[0.1] shadow-md"
                            : "border-white/[0.08] bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]"
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          <span
                            className="flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105"
                            style={{
                              backgroundColor: isActive ? stage.color : `${stage.color}22`,
                              color: isActive ? "#111315" : stage.color,
                            }}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="font-mono text-[10px] font-semibold text-white/45">
                            {stage.step}
                          </span>
                        </div>

                        <span className="mt-3 text-xs font-semibold text-white sm:text-[13px]">
                          {stage.label}
                        </span>

                        {isActive && (
                          <motion.span
                            layoutId="pipeline-active-bar"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="mt-2 h-[2px] w-full rounded-full"
                            style={{ backgroundColor: stage.color }}
                          />
                        )}
                      </button>
                    )
                  })}
                </div>

                {/* Live Spectrum Progress Line */}
                <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    animate={{
                      width: `${((activeStageIdx + 1) / PIPELINE_STAGES.length) * 100}%`,
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                    className="h-full rounded-full"
                    style={{
                      backgroundImage:
                        "linear-gradient(90deg, #00D664 0%, #38BDF8 40%, #FB923C 75%, #F472B6 100%)",
                    }}
                  />
                </div>
              </div>

              {/* Active Stage Readout */}
              <div className="relative z-10 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-end">
                <p className="max-w-md text-xs leading-relaxed text-white/75 sm:text-sm">
                  {activeStage.detail}
                </p>
                <span className="shrink-0 font-mono text-[11px] font-medium text-white/60">
                  {activeStage.stack}
                </span>
              </div>
            </div>
          </BlurFade>

          {/* Vivid Gradient Motion & 3D Craft Card */}
          <BlurFade delay={0.1} className="lg:col-span-5">
            <div
              className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-3xl p-6 text-white shadow-lg sm:p-8"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #059669 0%, #0284C7 48%, #6366F1 100%)",
              }}
            >
              {/* Soft decorative ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#00EA6A]/35 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[#F472B6]/30 blur-3xl"
              />

              {/* Top Row */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] font-semibold tracking-wide text-white uppercase backdrop-blur-xs">
                  <Sparkles className="h-3.5 w-3.5 text-[#A7F3D0]" />
                  Motion &amp; 3D
                </span>
                <span className="font-mono text-xs font-semibold text-white/80">120Hz Ready</span>
              </div>

              {/* Layered Kinetic Orbital Graphic */}
              <div className="relative z-10 my-6 flex items-center justify-center">
                <div className="relative flex h-40 w-40 items-center justify-center">
                  {/* Outer Ring */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-full border border-dashed border-white/40"
                  >
                    <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#00EA6A] shadow-[0_0_12px_#00EA6A]" />
                    <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#FDE047]" />
                  </motion.div>

                  {/* Middle Counter-Rotating Ring */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-5 rounded-full border border-white/25"
                  >
                    <span className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#F472B6]" />
                  </motion.div>

                  {/* Floating Translucent Core Card */}
                  <motion.div
                    animate={{ y: [-4, 4, -4], rotate: [-4, 4, -4] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/40 bg-white/20 shadow-xl backdrop-blur-md"
                  >
                    <Sparkles className="h-7 w-7 text-white" />
                  </motion.div>
                </div>
              </div>

              {/* Bottom Caption */}
              <div className="relative z-10 flex items-end justify-between gap-4 border-t border-white/20 pt-5">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-white">
                    Interactive Storytelling
                  </h3>
                  <p className="mt-1 text-xs text-white/80">
                    Spatial UI · Blender 3D · Lottie &amp; WebGL Physics
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-white/85" />
              </div>
            </div>
          </BlurFade>
        </div>

        {/* Bottom 3 Vivid Value Pillars: Discipline · Perspective · Growth */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {VALUE_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon
            return (
              <BlurFade key={pillar.title} delay={0.14 + idx * 0.05}>
                <div
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7"
                  style={{
                    backgroundImage: pillar.surfaceBg,
                    borderColor: pillar.borderColor,
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-2xl text-white shadow-xs transition-transform duration-300 group-hover:scale-105"
                      style={{ backgroundColor: pillar.accent }}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className="rounded-full bg-white/80 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase"
                      style={{ color: pillar.accentDark }}
                    >
                      {pillar.num} · {pillar.badge}
                    </span>
                  </div>

                  <div className="mt-6">
                    <h3 className="text-2xl font-bold tracking-tight text-[#111315]">
                      {pillar.title}
                    </h3>
                    <p
                      className="mt-1 text-xs font-semibold"
                      style={{ color: pillar.accentDark }}
                    >
                      {pillar.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#374151]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </BlurFade>
            )
          })}
        </div>
      </div>
    </section>
  )
}
