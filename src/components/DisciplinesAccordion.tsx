import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Minus, Plus } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"
import { isLightColor, useThemeColors } from "@/context/ThemeColorContext"

const DISCIPLINES = [
  {
    num: "01",
    title: "Brand Identity",
    duration: "6–10 weeks",
    summary:
      "Visual systems, typography, and brand guidelines built to stand apart in crowded markets.",
    deliverables: ["Identity Systems", "Typography & Color", "Design Guidelines", "Launch Assets"],
  },
  {
    num: "02",
    title: "Websites & Digital",
    duration: "8–14 weeks",
    summary:
      "High-performance marketing sites, SaaS platforms, and WordPress ecosystems engineered for speed.",
    deliverables: ["React & Next.js", "WordPress Systems", "Design Systems", "CMS Architecture"],
  },
  {
    num: "03",
    title: "Motion & 3D",
    duration: "3–8 weeks",
    summary:
      "Logos that move, 3D product renders, and 60fps micro-interactions that make launches feel alive.",
    deliverables: ["Motion Identity", "3D & CGI Modeling", "Product Films", "Social Motion Kits"],
  },
  {
    num: "04",
    title: "Mobile & SaaS Apps",
    duration: "4–12 weeks",
    summary:
      "Native-feel Flutter and React Native apps with real-time dashboards and seamless UX.",
    deliverables: ["iOS & Android", "Admin Consoles", "API Integration", "App Store Launch"],
  },
]

function DisciplinePreview({ num }: { num: string }) {
  if (num === "01") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-[#101216] p-5 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#00D664] font-mono text-xs font-bold text-[#111315]">
              N
            </span>
            <span className="font-mono text-[11px] tracking-wider text-white/60 uppercase">
              Brand System v2.0
            </span>
          </div>
          <span className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[10px] text-white/70">
            Geist · Mono
          </span>
        </div>

        <div className="grid grid-cols-12 items-end gap-3">
          <div className="col-span-7 rounded-xl border border-white/10 bg-[#181B22] p-3.5">
            <div className="text-4xl font-extrabold tracking-tight text-white">Aa</div>
            <div className="mt-1 font-mono text-[10px] text-white/55">
              Display &amp; Editorial Hierarchy
            </div>
          </div>
          <div className="col-span-5 grid grid-cols-3 gap-2">
            <div className="h-14 rounded-lg bg-[#14161A] ring-1 ring-white/15" />
            <div className="h-14 rounded-lg bg-[#00D664]" />
            <div className="h-14 rounded-lg bg-[#146EF5]" />
          </div>
        </div>
      </div>
    )
  }

  if (num === "02") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-[#101216] p-5 text-white">
        <div className="flex items-center justify-between rounded-t-xl border border-white/10 bg-[#181B22] px-3.5 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
          </div>
          <span className="font-mono text-[10px] text-white/50">app.naasmind.com</span>
          <span className="h-2 w-2 rounded-full bg-[#00D664]" />
        </div>

        <div className="flex-1 rounded-b-xl border-x border-b border-white/10 bg-[#14171D] p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="h-2 w-20 rounded-full bg-[#00D664]" />
              <div className="mt-2.5 text-sm font-semibold text-white">
                Web &amp; SaaS Platform
              </div>
              <div className="mt-1 text-[11px] text-white/55">99 Lighthouse · Edge SSR</div>
            </div>
            <span className="rounded-full bg-[#146EF5] px-3 py-1 font-mono text-[10px] font-semibold text-white">
              Live
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="h-10 rounded-lg border border-white/10 bg-white/[0.04] p-2">
              <div className="h-1.5 w-8 rounded-full bg-white/40" />
              <div className="mt-2 h-1.5 w-12 rounded-full bg-[#00D664]/80" />
            </div>
            <div className="h-10 rounded-lg border border-white/10 bg-white/[0.04] p-2">
              <div className="h-1.5 w-10 rounded-full bg-white/40" />
              <div className="mt-2 h-1.5 w-9 rounded-full bg-[#146EF5]/80" />
            </div>
            <div className="h-10 rounded-lg border border-white/10 bg-white/[0.04] p-2">
              <div className="h-1.5 w-7 rounded-full bg-white/40" />
              <div className="mt-2 h-1.5 w-11 rounded-full bg-white/70" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (num === "03") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-[#101216] p-5 text-white">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] tracking-wider text-white/60 uppercase">
            Motion Timeline · 60fps
          </span>
          <span className="rounded-full bg-[#00D664]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#00EA6A]">
            3D &amp; Lottie
          </span>
        </div>

        {/* Clean 3D / Bezier Motion Graph */}
        <svg viewBox="0 0 320 96" className="h-24 w-full" fill="none" aria-hidden="true">
          <line x1="0" y1="76" x2="320" y2="76" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <path
            d="M16 74 C88 74, 108 16, 176 24 C228 30, 256 64, 304 18"
            stroke="#00D664"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M16 74 C96 50, 148 58, 208 40 C252 28, 276 42, 304 38"
            stroke="#146EF5"
            strokeWidth="2"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          <circle cx="176" cy="24" r="5" fill="#00EA6A" />
          <circle cx="304" cy="18" r="4" fill="#FFFFFF" />
        </svg>

        <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-white/50">
          <span>00.0s</span>
          <span>ease(0.22, 1, 0.36, 1)</span>
          <span>02.4s</span>
        </div>
      </div>
    )
  }

  return (
    <div className="relative flex h-full w-full items-center justify-between gap-4 bg-[#101216] p-5 text-white">
      <div className="flex h-full flex-1 flex-col justify-between rounded-xl border border-white/10 bg-[#181B22] p-3.5">
        <div className="flex items-center justify-between">
          <span className="h-2 w-2 rounded-full bg-[#00D664]" />
          <span className="font-mono text-[10px] text-white/50">iOS · Android</span>
        </div>
        <div>
          <div className="text-xs font-semibold text-white">Flutter Native UI</div>
          <div className="mt-1 font-mono text-[10px] text-[#00EA6A]">Realtime Sync</div>
        </div>
        <div className="space-y-1.5">
          <div className="h-2 w-full rounded-full bg-white/15" />
          <div className="h-2 w-3/4 rounded-full bg-[#146EF5]/70" />
        </div>
      </div>

      <div className="flex h-full w-28 flex-col justify-between rounded-2xl border border-white/20 bg-[#14161A] p-3">
        <div className="mx-auto h-1 w-8 rounded-full bg-white/25" />
        <div className="space-y-2">
          <div className="h-8 rounded-lg bg-[#00D664]/20 ring-1 ring-[#00D664]/40" />
          <div className="h-5 rounded-lg bg-white/10" />
          <div className="h-5 rounded-lg bg-[#146EF5]/30" />
        </div>
        <div className="mx-auto h-1 w-6 rounded-full bg-white/20" />
      </div>
    </div>
  )
}

export function DisciplinesAccordion() {
  const [openNum, setOpenNum] = useState<string>("")
  const { colors } = useThemeColors()
  const isLight = isLightColor(colors.disciplines)

  return (
    <section
      data-cursor-color={isLight ? "#111315" : "#FFFFFF"}
      className={`py-24 transition-colors duration-300 md:py-32 ${isLight ? "text-[#111315]" : "text-white"
        }`}
      style={{ backgroundColor: colors.disciplines }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <BlurFade className="mb-16 max-w-2xl">
          <h2
            className={`text-4xl font-semibold tracking-tight md:text-6xl ${isLight ? "text-[#111315]" : "text-white"
              }`}
          >
            Four disciplines, one studio.
          </h2>
          <p className={`mt-4 text-base ${isLight ? "text-[#525860]" : "text-white/80"}`}>
            Most projects combine two or three of them, with the same dedicated team from the
            first workshop to launch.
          </p>
        </BlurFade>

        <div
          className={`divide-y border-y ${isLight
            ? "divide-black/10 border-black/10"
            : "divide-white/20 border-white/20"
            }`}
        >
          {DISCIPLINES.map((item, idx) => {
            const isOpen = openNum === item.num
            return (
              <BlurFade key={item.num} delay={idx * 0.06} className="py-6 md:py-8">
                <div className="flex w-full items-center justify-between gap-4 text-left">
                  <div className="flex items-baseline gap-6 md:gap-10">
                    <span
                      className={`font-mono text-xs font-semibold ${isLight ? "text-[#525860]" : "text-white/70"
                        }`}
                    >
                      {item.num}
                    </span>
                    <span
                      className={`text-2xl font-semibold tracking-tight md:text-4xl ${isLight ? "text-[#111315]" : "text-white"
                        }`}
                    >
                      {item.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-6">
                    <span
                      className={`hidden font-mono text-xs sm:inline-block ${isLight ? "text-[#525860]" : "text-white/80"
                        }`}
                    >
                      {item.duration}
                    </span>
                    <button
                      type="button"
                      onClick={() => setOpenNum(isOpen ? "" : item.num)}
                      aria-expanded={isOpen}
                      aria-label={isOpen ? `Collapse ${item.title}` : `Expand ${item.title}`}
                      className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors ${isLight
                        ? "border-black/20 text-[#111315] hover:bg-[#111315] hover:text-white"
                        : "border-white/30 text-white hover:bg-white hover:text-[#14161A]"
                        }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 grid grid-cols-1 items-center gap-8 pl-0 md:grid-cols-12 md:pl-16">
                        <div className="md:col-span-6">
                          <p
                            className={`text-base leading-relaxed ${isLight ? "text-[#525860]" : "text-white/90"
                              }`}
                          >
                            {item.summary}
                          </p>
                          <div className="mt-6 grid grid-cols-2 gap-3">
                            {item.deliverables.map((del) => (
                              <div
                                key={del}
                                className={`flex items-center gap-2 text-xs font-medium ${isLight ? "text-[#111315]" : "text-white/85"
                                  }`}
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-[#00EA6A]" />
                                <span>{del}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="md:col-span-6">
                          <div
                            className={`h-52 w-full overflow-hidden rounded-2xl outline-1 md:h-64 ${isLight
                              ? "bg-black/5 outline-black/10"
                              : "bg-white/10 outline-white/25"
                              }`}
                          >
                            <DisciplinePreview num={item.num} />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </BlurFade>
            )
          })}
        </div>
      </div>
    </section>
  )
}
