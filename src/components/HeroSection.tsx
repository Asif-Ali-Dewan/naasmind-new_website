import { useCallback, useEffect, useRef, useState } from "react"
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

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

function easeInOutSine(t: number): number {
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
    : accentColor === "#F43F5E"
      ? "#FDE047"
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
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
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
 * Vectorized 4-piece Naasmind mark rendered inside the black square box.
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

type PendulumMode = "initial-swing" | "hooked" | "dispatch-and-reswing"

export function HeroSection() {
  const [wordIdx, setWordIdx] = useState(0)
  const [isHooked, setIsHooked] = useState(false)
  const liveTime = useLiveClock()
  const { colors, accentColor } = useThemeColors()
  const isAccentLight = isLightColor(accentColor)

  const sectionRef = useRef<HTMLElement>(null)
  const hookRef = useRef<HTMLButtonElement>(null)
  const accentLayerRef = useRef<HTMLDivElement>(null)
  const pendulumArmRef = useRef<HTMLDivElement>(null)
  const geomRef = useRef({
    w: 1440,
    h: 760,
    pivotY: -1254,
    ropeLen: 1779,
    hookAngle: 0.385,
    startAngle: -0.62,
  })
  const animStateRef = useRef<{
    mode: PendulumMode
    startTime: number
  }>({
    mode: "initial-swing",
    startTime: 0,
  })
  const prevAccentRef = useRef(accentColor)

  useEffect(() => {
    const id = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % ROTATING_FOCUS.length)
    }, 2600)
    return () => clearInterval(id)
  }, [])

  const triggerDispatchAndReswing = useCallback(() => {
    setIsHooked(false)
    animStateRef.current = {
      mode: "dispatch-and-reswing",
      startTime: performance.now(),
    }
  }, [])

  // Re-run swing smoothly whenever user switches theme color dot
  useEffect(() => {
    if (prevAccentRef.current !== accentColor) {
      prevAccentRef.current = accentColor
      triggerDispatchAndReswing()
    }
  }, [accentColor, triggerDispatchAndReswing])

  const updateGeometry = useCallback(() => {
    const section = sectionRef.current
    const hookBtn = hookRef.current
    if (!section) return

    const sRect = section.getBoundingClientRect()
    if (sRect.width <= 0 || sRect.height <= 0) return

    const w = sRect.width
    const h = sRect.height
    const pivotX = 0.5 * w
    const pivotY = -1.65 * h

    // Measure actual hook catch bowl in DOM (x=38%, y=62% inside the 56x56 hook SVG)
    let hookX = w - (w < 640 ? 28 : 42)
    let hookY = 0.78 * h
    if (hookBtn) {
      const hRect = hookBtn.getBoundingClientRect()
      hookX = hRect.left - sRect.left + hRect.width * 0.39
      hookY = hRect.top - sRect.top + hRect.height * 0.6
    }

    const dx = hookX - pivotX
    const dy = hookY - pivotY
    const ropeLen = Math.hypot(dx, dy)
    const hookAngle = Math.atan2(dx, dy)
    const startAngle = -Math.atan2(0.58 * w, -pivotY)

    geomRef.current = { w, h, pivotY, ropeLen, hookAngle, startAngle }

    if (pendulumArmRef.current) {
      pendulumArmRef.current.style.top = `${pivotY.toFixed(1)}px`
      pendulumArmRef.current.style.height = `${ropeLen.toFixed(1)}px`
    }
  }, [])

  // Keep geometry synced even on HMR or layout shifts
  useEffect(() => {
    updateGeometry()
  })

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    updateGeometry()
    const ro = new ResizeObserver(updateGeometry)
    ro.observe(section)

    animStateRef.current = {
      mode: "initial-swing",
      startTime: performance.now(),
    }

    let rafId = 0

    // Timing constants (ms)
    const INITIAL_HOLD = 650
    const SWING_IN_DURATION = 3400 // Slow, smooth single swing across the hero
    const DISPATCH_BACK_DURATION = 2200 // Smooth release back to left
    const DISPATCH_PAUSE = 350

    const applyTheta = (theta: number) => {
      const { w, h, pivotY } = geomRef.current
      const tanTheta = Math.tan(theta)
      const xTopPct = 50 + ((-pivotY * tanTheta) / w) * 100
      const xBottomPct = 50 + (((h - pivotY) * tanTheta) / w) * 100

      if (accentLayerRef.current) {
        accentLayerRef.current.style.clipPath = `polygon(0% 0%, ${xTopPct.toFixed(3)}% 0%, ${xBottomPct.toFixed(3)}% 100%, 0% 100%)`
      }

      if (pendulumArmRef.current) {
        const deg = (-theta * 180) / Math.PI
        pendulumArmRef.current.style.transform = `translateX(-50%) rotate(${deg.toFixed(3)}deg)`
      }
    }

    const tick = (now: number) => {
      const state = animStateRef.current
      const { startAngle, hookAngle } = geomRef.current
      const elapsed = now - state.startTime

      if (state.mode === "initial-swing") {
        if (elapsed < INITIAL_HOLD) {
          applyTheta(startAngle)
        } else if (elapsed < INITIAL_HOLD + SWING_IN_DURATION) {
          const p = (elapsed - INITIAL_HOLD) / SWING_IN_DURATION
          const theta = startAngle + easeOutCubic(p) * (hookAngle - startAngle)
          applyTheta(theta)
        } else {
          applyTheta(hookAngle)
          state.mode = "hooked"
          setIsHooked(true)
        }
      } else if (state.mode === "dispatch-and-reswing") {
        if (elapsed < DISPATCH_BACK_DURATION) {
          const p = elapsed / DISPATCH_BACK_DURATION
          const theta = hookAngle - easeInOutSine(p) * (hookAngle - startAngle)
          applyTheta(theta)
        } else if (elapsed < DISPATCH_BACK_DURATION + DISPATCH_PAUSE) {
          applyTheta(startAngle)
        } else if (
          elapsed <
          DISPATCH_BACK_DURATION + DISPATCH_PAUSE + SWING_IN_DURATION
        ) {
          const p =
            (elapsed - DISPATCH_BACK_DURATION - DISPATCH_PAUSE) / SWING_IN_DURATION
          const theta = startAngle + easeOutCubic(p) * (hookAngle - startAngle)
          applyTheta(theta)
        } else {
          applyTheta(hookAngle)
          state.mode = "hooked"
          setIsHooked(true)
        }
      } else {
        // Hooked & resting calmly
        applyTheta(hookAngle)
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
    }
  }, [updateGeometry])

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

      {/* ==================== RIGHT-BOTTOM DETAILED ANCHOR HOOK ==================== */}
      <button
        ref={hookRef}
        type="button"
        onClick={triggerDispatchAndReswing}
        aria-label="Release rope from hook and replay pendulum swing"
        title={isHooked ? "Click hook to release & replay" : "Swinging to hook..."}
        className="group absolute top-[78%] right-[28px] z-40 flex h-13 w-13 translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 active:scale-95 sm:right-[42px]"
      >
        {/* Subtle pulse ring when hooked */}
        {isHooked && (
          <span className="absolute inset-1.5 animate-ping rounded-full bg-[#00D664]/25" />
        )}

        {/* Detailed Vectorized Rigging Anchor Hook (catch centered at 28,28) */}
        <svg
          viewBox="0 0 56 56"
          className="relative z-10 h-12 w-12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hookMetal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F1F5F9" />
              <stop offset="50%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            <linearGradient id="plateDark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#27272A" />
              <stop offset="100%" stopColor="#09090B" />
            </linearGradient>
          </defs>

          {/* Machined Wall Mounting Plate */}
          <rect
            x="29"
            y="10"
            width="20"
            height="36"
            rx="6"
            fill="url(#plateDark)"
            stroke="#FFFFFF"
            strokeOpacity="0.35"
            strokeWidth="1.4"
          />
          <rect
            x="31.5"
            y="12.5"
            width="15"
            height="31"
            rx="4"
            stroke="#52525B"
            strokeWidth="0.9"
          />
          {/* Top & Bottom Mounting Hex Bolts */}
          <circle cx="39" cy="17" r="2.3" fill="#CBD5E1" stroke="#09090B" strokeWidth="0.9" />
          <path d="M37.8 17 L40.2 17" stroke="#334155" strokeWidth="1" />
          <circle cx="39" cy="39" r="2.3" fill="#CBD5E1" stroke="#09090B" strokeWidth="0.9" />
          <path d="M37.8 39 L40.2 39" stroke="#334155" strokeWidth="1" />

          {/* Central Swivel Collar & Status Pin */}
          <circle cx="39" cy="28" r="5.5" fill="#18181B" stroke="#94A3B8" strokeWidth="1.4" />
          <circle cx="39" cy="28" r="2.2" fill={isHooked ? "#00EA6A" : "#F59E0B"} />

          {/* Forged Steel Hook Shank & J-Catch centered around (24, 28) */}
          <path
            d="M34 28 L22 28 C16.5 28 14 31.2 14 35.5 C14 40 17.5 43 22 43 C26.2 43 29 40.5 29.6 36.8"
            stroke="#09090B"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d="M34 28 L22 28 C16.5 28 14 31.2 14 35.5 C14 40 17.5 43 22 43 C26.2 43 29 40.5 29.6 36.8"
            stroke="url(#hookMetal)"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          {/* Specular Ridge along Hook */}
          <path
            d="M33 27 L22 27 C17.5 27 15.2 29.8 15 33.5"
            stroke="#FFFFFF"
            strokeOpacity="0.65"
            strokeWidth="1"
            strokeLinecap="round"
          />
          {/* Carabiner Spring Latch Gate */}
          <path
            d="M29.4 36.5 L26 29.5"
            stroke="#CBD5E1"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="29.6" cy="36.6" r="1.8" fill="#E2E8F0" stroke="#09090B" strokeWidth="0.9" />
        </svg>
      </button>

      {/* ==================== LONG VECTORIZED ROPE & BLACK SQUARE LOGO BOX ==================== */}
      <div
        ref={pendulumArmRef}
        className="pointer-events-none absolute -top-[165%] left-1/2 z-30 origin-top"
        style={{
          width: "6px",
          height: "245%",
          transform: "translateX(-50%) rotate(34deg)",
        }}
      >
        {/* Clean Vectorized Braided Rope (No Blurry Shadows) */}
        <svg
          width="6"
          height="100%"
          className="mx-auto block h-full w-[4.5px]"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="hero-rope-weave"
              width="6"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <rect width="6" height="10" fill="#1F2937" />
              <path
                d="M0 0 L6 5 M0 5 L6 10"
                stroke="#64748B"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M0 2 L6 7"
                stroke="#E2E8F0"
                strokeWidth="0.6"
                strokeOpacity="0.6"
              />
            </pattern>
          </defs>
          <rect x="0.75" y="0" width="3" height="100%" rx="1.5" fill="url(#hero-rope-weave)" />
        </svg>

        {/* Eyelet Ring + Crisp Black Square Naasmind Logo Box hanging from the hook point */}
        <div className="absolute top-full left-1/2 -mt-2 flex -translate-x-1/2 flex-col items-center">
          {/* Rope Knot Collar */}
          <div className="h-2.5 w-3 rounded-sm bg-[#334155]" />
          {/* Metal Ring Centered Right at the Hook Point */}
          <div className="-my-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#CBD5E1] bg-[#111315]" />
          {/* Crisp Black Square Box with Vectorized Logo */}
          <div className="mt-1 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-[#0B0D0F] p-3 sm:h-16 sm:w-16 sm:p-3.5">
            <PendulumLogoMark />
          </div>
        </div>
      </div>
    </section>
  )
}
