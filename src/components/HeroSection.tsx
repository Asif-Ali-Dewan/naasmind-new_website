import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { HeroLogo3D } from "@/components/HeroLogo3D"
import { isLightColor, useThemeColors } from "@/context/ThemeColorContext"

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

function easeSinusoidal(t: number): number {
  return 0.5 * (1 - Math.cos(Math.PI * t))
}

interface HeroCopyColumnProps {
  variant: "light" | "accent"
  accentColor: string
  wordIdx: number
  isAccentLight: boolean
}

function HeroCopyColumn({
  variant,
  accentColor,
  wordIdx,
  isAccentLight,
}: HeroCopyColumnProps) {
  const isAccentLayer = variant === "accent"
  const useDarkInk = !isAccentLayer || isAccentLight

  const headingColor = useDarkInk ? "text-[#111315]" : "text-white"
  const bodyColor = useDarkInk ? "text-[#525860]" : "text-white/80"
  const mutedColor = useDarkInk ? "text-[#525860]" : "text-white/75"
  const dividerColor = useDarkInk ? "bg-black/15" : "bg-white/25"

  const focusWordColor = !isAccentLayer
    ? accentColor === "#14161A"
      ? "#111315"
      : accentColor === "#00D664"
        ? "#059669"
        : accentColor
    : isAccentLight
      ? "#111315"
      : "#00EA6A"

  return (
    <div className="lg:col-span-6">
      <h1
        className={`text-5xl leading-[0.98] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-[74px] ${headingColor}`}
      >
        {isAccentLayer ? "Built Bold" : "Crafting Bold"}
        <br />
        <span className="relative inline-block min-w-[8ch]" style={{ color: focusWordColor }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={`${variant}-${ROTATING_FOCUS[wordIdx]}`}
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
      </h1>

      <p className={`mt-6 max-w-md text-base leading-relaxed ${bodyColor}`}>
        A multidisciplinary product studio turning complex ideas into fast mobile apps,
        human-centered UI, and tactile 3D motion.
      </p>

      {/* Dual CTAs */}
      <div className="mt-8 flex flex-wrap items-center gap-3.5">
        <a
          href="#contact"
          data-cursor="Start"
          className={`group inline-flex h-13 items-center gap-2 rounded-full pl-6 pr-5 text-sm font-semibold transition-transform duration-150 active:scale-[0.96] ${
            isAccentLayer && !isAccentLight
              ? "bg-white text-[#111315] hover:bg-[#00EA6A]"
              : isAccentLayer && isAccentLight
                ? "bg-[#111315] text-white hover:bg-[#111315]/90"
                : "bg-[#00D664] text-[#111315] hover:bg-[#00EA6A]"
          }`}
        >
          <span>Start a Project</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        <a
          href="#flagship"
          data-cursor="Scroll"
          className={`group inline-flex h-13 items-center gap-2 rounded-full pl-6 pr-5 text-sm font-semibold transition-transform duration-150 active:scale-[0.96] ${
            useDarkInk
              ? "surface-card bg-white text-[#111315] hover:bg-[#111315] hover:text-white"
              : "border border-white/25 bg-white/10 text-white backdrop-blur-xs hover:bg-white hover:text-[#111315]"
          }`}
        >
          <span>Explore Key Brands</span>
          <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
        </a>
      </div>

      {/* Editorial Proof Metrics */}
      <div className={`mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs ${mutedColor}`}>
        <div className="flex items-center gap-1.5">
          <span className={`font-mono font-bold ${headingColor}`}>60+</span>
          <span>Shipped Products</span>
        </div>
        <span className={`h-3 w-px ${dividerColor}`} />
        <div className="flex items-center gap-1.5">
          <span className={`font-mono font-bold ${headingColor}`}>4.9/5</span>
          <span>Client Rating</span>
        </div>
        <span className={`h-3 w-px ${dividerColor}`} />
        <div className="flex items-center gap-1.5">
          <span className={`font-mono font-bold ${headingColor}`}>60fps</span>
          <span>Native &amp; 3D Craft</span>
        </div>
      </div>
    </div>
  )
}

/**
 * Vectorized 4-piece Naasmind mark rendered inside the pendulum bob.
 */
function PendulumLogoMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <polygon
        points="6,6.4 8.2,6.4 16.4,14.6 11.8,19.2 6,13.4"
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <polygon
        points="6,17.4 6,26 14.6,26"
        fill="#22C55E"
        stroke="#22C55E"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <polygon
        points="25,6 26,6 26,13.2 15.8,23.4 12.2,19.8 25,7"
        fill="#00EA6A"
        stroke="#00EA6A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <polygon
        points="16,26 26,26 26,16"
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function HeroSection() {
  const [wordIdx, setWordIdx] = useState(0)
  const liveTime = useLiveClock()
  const { colors, accentColor } = useThemeColors()
  const isAccentLight = isLightColor(accentColor)

  const sectionRef = useRef<HTMLElement>(null)
  const accentLayerRef = useRef<HTMLDivElement>(null)
  const pendulumArmRef = useRef<HTMLDivElement>(null)
  const sizeRef = useRef({ w: 1440, h: 760 })
  const phaseStartRef = useRef<number | null>(null)
  const prevAccentRef = useRef(accentColor)

  useEffect(() => {
    const id = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % ROTATING_FOCUS.length)
    }, 2600)
    return () => clearInterval(id)
  }, [])

  // Trigger a fresh slow color-wipe swing whenever user switches theme dot
  useEffect(() => {
    if (prevAccentRef.current !== accentColor) {
      prevAccentRef.current = accentColor
      // Jump to start of forward swing (1.8s into cycle) so user immediately sees the new color wipe
      phaseStartRef.current = performance.now() - 1800
    }
  }, [accentColor])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const updateSize = () => {
      const rect = section.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        sizeRef.current = { w: rect.width, h: rect.height }
        if (pendulumArmRef.current) {
          pendulumArmRef.current.style.height = `${rect.height * 1.44}px`
        }
      }
    }

    updateSize()
    const ro = new ResizeObserver(updateSize)
    ro.observe(section)

    let rafId = 0
    // Slow, graceful pendulum cycle (13.6s total)
    const PAUSE_LIGHT_MS = 1800
    const SWING_FWD_END = 6600 // 4.8s slow forward sweep
    const PAUSE_ACCENT_END = 8600 // 2.0s calm pause
    const SWING_BACK_END = 13400 // 4.8s slow return sweep
    const CYCLE_MS = 13600

    const tick = (now: number) => {
      if (phaseStartRef.current === null) {
        phaseStartRef.current = now
      }

      const elapsed = (now - phaseStartRef.current) % CYCLE_MS
      const { w, h } = sizeRef.current

      // Pivot sits at (0.5 * w, -0.75 * h)
      const minTan = (0.62 * w) / (0.75 * h)
      const maxAngleRad = Math.atan(Math.max(1.08, minTan))

      let theta = -maxAngleRad
      if (elapsed < PAUSE_LIGHT_MS) {
        theta = -maxAngleRad
      } else if (elapsed < SWING_FWD_END) {
        const p = (elapsed - PAUSE_LIGHT_MS) / (SWING_FWD_END - PAUSE_LIGHT_MS)
        theta = -maxAngleRad + easeSinusoidal(p) * (2 * maxAngleRad)
      } else if (elapsed < PAUSE_ACCENT_END) {
        theta = maxAngleRad
      } else if (elapsed < SWING_BACK_END) {
        const p = (elapsed - PAUSE_ACCENT_END) / (SWING_BACK_END - PAUSE_ACCENT_END)
        theta = maxAngleRad - easeSinusoidal(p) * (2 * maxAngleRad)
      } else {
        theta = -maxAngleRad
      }

      const tanTheta = Math.tan(theta)
      const xTopPct = 50 + ((0.75 * h * tanTheta) / w) * 100
      const xBottomPct = 50 + ((1.75 * h * tanTheta) / w) * 100

      if (accentLayerRef.current) {
        accentLayerRef.current.style.clipPath = `polygon(0% 0%, ${xTopPct.toFixed(3)}% 0%, ${xBottomPct.toFixed(3)}% 100%, 0% 100%)`
      }

      if (pendulumArmRef.current) {
        const deg = (-theta * 180) / Math.PI
        pendulumArmRef.current.style.transform = `translateX(-50%) rotate(${deg.toFixed(3)}deg)`
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[calc(100vh-5rem)] flex-col justify-between overflow-hidden pt-10 pb-8 transition-colors duration-300 md:pt-16"
      style={{ backgroundColor: colors.hero }}
    >
      {/* ==================== BASE LIGHT LAYER ==================== */}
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
          <HeroCopyColumn
            variant="light"
            accentColor={accentColor}
            wordIdx={wordIdx}
            isAccentLight={isAccentLight}
          />
          <div className="hidden lg:col-span-6 lg:block" />
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-10 w-full max-w-7xl border-t border-black/[0.08] px-6 pt-5 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#525860]">
          <span>Dhaka, Bangladesh · Saitama, Japan</span>
          <span className="tabular-nums text-[#111315]">{liveTime}</span>
        </div>
      </div>

      {/* ==================== SYNCED ACCENT PENDULUM WIPE LAYER ==================== */}
      <div
        ref={accentLayerRef}
        className="absolute inset-0 z-10 flex flex-col justify-between pt-10 pb-8 transition-colors duration-300 md:pt-16"
        style={{
          backgroundColor: accentColor,
          clipPath: "polygon(0% 0%, -50% 0%, -50% 100%, 0% 100%)",
        }}
      >
        {/* Subtle Matching Architectural Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: isAccentLight
              ? "linear-gradient(to right, rgba(17,19,21,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,21,0.05) 1px, transparent 1px)"
              : "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <HeroCopyColumn
              variant="accent"
              accentColor={accentColor}
              wordIdx={wordIdx}
              isAccentLight={isAccentLight}
            />
            <div className="hidden lg:col-span-6 lg:block" />
          </div>
        </div>

        <div
          className={`relative z-10 mx-auto mt-10 w-full max-w-7xl border-t px-6 pt-5 lg:px-10 ${
            isAccentLight ? "border-black/[0.08]" : "border-white/20"
          }`}
        >
          <div
            className={`flex flex-wrap items-center justify-between gap-4 font-mono text-xs ${
              isAccentLight ? "text-[#111315]/80" : "text-white/80"
            }`}
          >
            <span>Dhaka, Bangladesh · Saitama, Japan</span>
            <span className={`tabular-nums ${isAccentLight ? "text-[#111315]" : "text-white"}`}>
              {liveTime}
            </span>
          </div>
        </div>
      </div>

      {/* ==================== RIGHT-SIDE 3D LOGO (SINGLE PERSISTENT CANVAS) ==================== */}
      <div className="pointer-events-none relative z-20 mx-auto mt-6 w-full max-w-7xl px-6 lg:absolute lg:inset-x-0 lg:top-16 lg:bottom-20 lg:mt-0 lg:flex lg:items-center lg:px-10">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="hidden lg:col-span-6 lg:block" />
          <div className="pointer-events-auto lg:col-span-6">
            <HeroLogo3D />
          </div>
        </div>
      </div>

      {/* ==================== VECTORIZED ROPE & BLACK SQUARE NAASMIND BOB ==================== */}
      <div
        ref={pendulumArmRef}
        className="pointer-events-none absolute -top-[75%] left-1/2 z-30 origin-top"
        style={{
          width: "6px",
          height: "144%",
          transform: "translateX(-50%) rotate(52deg)",
        }}
      >
        {/* Vectorized Braided Rope SVG */}
        <svg
          width="6"
          height="100%"
          className="mx-auto block h-full w-[5px] drop-shadow-[0_2px_4px_rgba(0,0,0,0.22)]"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="hero-rope-weave"
              width="6"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <rect width="6" height="10" fill="#27272A" />
              <path
                d="M0 0 L6 5 M0 5 L6 10"
                stroke="#71717A"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M0 2 L6 7"
                stroke="#D4D4D8"
                strokeWidth="0.7"
                strokeOpacity="0.65"
              />
            </pattern>
          </defs>
          <rect x="0.5" y="0" width="4" height="100%" rx="2" fill="url(#hero-rope-weave)" />
        </svg>

        {/* Rope Knot + Metallic Clasp + Black Square Logo Box */}
        <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 translate-y-1/2 flex-col items-center">
          {/* Rope Knot Collar */}
          <div className="h-2.5 w-3.5 rounded-sm border border-black/40 bg-[#3F3F46] shadow-xs" />
          {/* Metallic Eyelet Ring */}
          <div className="-my-1 h-3.5 w-3.5 rounded-full border-[2.5px] border-[#CBD5E1] bg-[#111315] shadow-sm" />
          {/* Weighted Black Square Logo Box */}
          <div
            className="flex h-20 w-20 items-center justify-center rounded-[22px] border border-white/20 bg-[#0B0D0F] p-4 sm:h-24 sm:w-24"
            style={{
              boxShadow:
                "0 24px 48px -8px rgba(11,13,15,0.55), inset 0 1px 0 rgba(255,255,255,0.2)",
            }}
          >
            <PendulumLogoMark />
          </div>
        </div>
      </div>
    </section>
  )
}
