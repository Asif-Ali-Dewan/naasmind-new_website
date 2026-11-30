import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { isLightColor, useThemeColors } from "@/context/ThemeColorContext"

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

/**
 * Darker-toned vectorized 4-piece Naasmind mark inside the hanging black square.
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

interface HeroServiceSlide {
  line1: string
  line2: string
  description: string
  tags: string
}

const HERO_SERVICE_SLIDES: HeroServiceSlide[] = [
  {
    line1: "Mobile Apps &",
    line2: "Flutter Craft.",
    description:
      "Fast iOS and Android apps built with Flutter, engineered for smooth 60fps performance and everyday usability.",
    tags: "Flutter · iOS & Android · Smart Mobility · Native UX",
  },
  {
    line1: "Design Systems &",
    line2: "Human UI/UX.",
    description:
      "UX research, user flows, wireframes, and scalable Figma systems that turn complex products into calm interfaces.",
    tags: "UX Research · User Flows · Prototypes · Design Systems",
  },
  {
    line1: "SaaS Platforms,",
    line2: "Web & Applied AI.",
    description:
      "Scalable React, Next.js, WordPress, and AI-powered web platforms architected end to end for long-term growth.",
    tags: "Software Engineering · React & Next.js · SaaS · Applied AI",
  },
  {
    line1: "3D Motion &",
    line2: "Digital Growth.",
    description:
      "Interactive 2D & 3D visuals, Lottie micro-interactions, and tactile storytelling crafted to stand out and convert.",
    tags: "Motion & 3D · Lottie UI · Brand Storytelling · Digital Growth",
  },
]

interface HeroTextBlockProps {
  variant: "light" | "accent"
  isAccentLight: boolean
  slideIndex: number
}

function HeroTextBlock({ variant, isAccentLight, slideIndex }: HeroTextBlockProps) {
  const isAccent = variant === "accent"
  const useDarkInk = !isAccent || isAccentLight

  const headingClass = useDarkInk ? "text-[#14161A]" : "text-[#F3F1EC]"
  const subClass = useDarkInk ? "text-[#525860]" : "text-white/75"
  const tagClass = useDarkInk ? "text-[#14161A]/75" : "text-white/65"
  const slide = HERO_SERVICE_SLIDES[slideIndex] ?? HERO_SERVICE_SLIDES[0]

  return (
    <div className="mx-auto max-w-4xl text-center">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={slideIndex}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: "easeInOut" }}
        >
          <h1
            className={`text-4xl leading-[1.03] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-[74px] ${headingClass}`}
          >
            {slide.line1}
            <br />
            {slide.line2}
          </h1>
          <p className={`mx-auto mt-5 max-w-xl text-sm leading-relaxed sm:text-base ${subClass}`}>
            {slide.description}
          </p>
          <p className={`mt-5 font-mono text-[11px] tracking-wide uppercase sm:text-xs ${tagClass}`}>
            {slide.tags}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export function HeroSection() {
  const liveTime = useLiveClock()
  const { colors, accentColor } = useThemeColors()
  const isAccentLight = isLightColor(accentColor)
  const [slideIndex, setSlideIndex] = useState(0)

  const sectionRef = useRef<HTMLElement>(null)
  const accentLayerRef = useRef<HTMLDivElement>(null)
  const pendulumArmRef = useRef<HTMLDivElement>(null)
  const geomRef = useRef({
    w: 1440,
    h: 760,
    pivotY: -1254,
    ropeLen: 1850,
    maxAngle: 0.6,
  })
  const phaseStartRef = useRef<number | null>(null)
  const slideIndexRef = useRef(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const updateGeometry = () => {
      const rect = section.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return

      const w = rect.width
      const h = rect.height
      const pivotY = -1.65 * h
      // Keep rope end + hanging square cleanly within vertical viewport height
      const ropeLen = Math.max(h * 1.9, Math.min(2.2 * h, -pivotY + h - 165))
      const boxCenterArm = ropeLen + (w < 640 ? 44 : 54)
      const boxHalfExtent = w < 640 ? 46 : 58
      // Constrain swing inside the visual screen so the square never clips or exits the frame
      const maxHorizontalOffset = Math.max(24, Math.min(0.28 * w, w / 2 - boxHalfExtent - 32))
      const maxAngle = Math.asin(Math.min(0.45, maxHorizontalOffset / boxCenterArm))

      geomRef.current = { w, h, pivotY, ropeLen, maxAngle }

      if (pendulumArmRef.current) {
        pendulumArmRef.current.style.top = `${pivotY.toFixed(1)}px`
        pendulumArmRef.current.style.height = `${ropeLen.toFixed(1)}px`
      }
    }

    updateGeometry()
    const ro = new ResizeObserver(updateGeometry)
    ro.observe(section)

    let rafId = 0
    const CYCLE_MS = 4400
    const HALF_CYCLE_MS = CYCLE_MS / 2

    const tick = (now: number) => {
      if (phaseStartRef.current === null) {
        phaseStartRef.current = now
      }

      const elapsed = now - phaseStartRef.current
      const nextSlideIndex = Math.floor(elapsed / HALF_CYCLE_MS) % HERO_SERVICE_SLIDES.length
      if (nextSlideIndex !== slideIndexRef.current) {
        slideIndexRef.current = nextSlideIndex
        setSlideIndex(nextSlideIndex)
      }

      const phase = ((elapsed % CYCLE_MS) / CYCLE_MS) * Math.PI * 2
      const { w, h, pivotY, maxAngle } = geomRef.current
      // Continuous smooth harmonic pendulum motion with zero pause at turnarounds
      const theta = -maxAngle * Math.cos(phase)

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
      className="relative flex min-h-[calc(100vh-5rem)] flex-col justify-between overflow-hidden pt-16 pb-8 transition-colors duration-300 md:pt-20"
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
        <HeroTextBlock variant="light" isAccentLight={isAccentLight} slideIndex={slideIndex} />
      </div>

      <div className="relative z-10 mx-auto mt-10 w-full max-w-7xl border-t border-black/[0.08] px-6 pt-5 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#525860]">
          <span>Dhaka, Bangladesh · Saitama, Japan</span>
          <span className="tabular-nums text-[#111315]">{liveTime}</span>
        </div>
      </div>

      {/* ==================== SYNCED ACCENT CONTINUOUS PENDULUM WIPE LAYER ==================== */}
      <div
        ref={accentLayerRef}
        className="absolute inset-0 z-10 flex flex-col justify-between pt-16 pb-8 transition-colors duration-300 md:pt-20"
        style={{
          backgroundColor: accentColor,
          clipPath: "polygon(0% 0%, 29% 0%, 16% 100%, 0% 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: isAccentLight
              ? "linear-gradient(to right, rgba(17,19,21,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,21,0.05) 1px, transparent 1px)"
              : "linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 lg:px-10">
          <HeroTextBlock variant="accent" isAccentLight={isAccentLight} slideIndex={slideIndex} />
        </div>

        <div
          className={`relative z-10 mx-auto mt-10 w-full max-w-7xl border-t px-6 pt-5 lg:px-10 ${
            isAccentLight ? "border-black/[0.08]" : "border-white/15"
          }`}
        >
          <div
            className={`flex flex-wrap items-center justify-between gap-4 font-mono text-xs ${
              isAccentLight ? "text-[#111315]/80" : "text-white/75"
            }`}
          >
            <span>Dhaka, Bangladesh · Saitama, Japan</span>
            <span className={`tabular-nums ${isAccentLight ? "text-[#111315]" : "text-white"}`}>
              {liveTime}
            </span>
          </div>
        </div>
      </div>

      {/* ==================== CONTINUOUS LONG VECTORIZED ROPE & BLACK LOGO BOX ==================== */}
      <div
        ref={pendulumArmRef}
        className="pointer-events-none absolute -top-[165%] left-1/2 z-30 origin-top"
        style={{
          width: "6px",
          height: "220%",
          transform: "translateX(-50%) rotate(13.5deg)",
        }}
      >
        {/* Vectorized Braided Rope */}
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

        {/* Eyelet Ring + Black Square Box with Darker Vectorized Logo */}
        <div className="absolute top-full left-1/2 -mt-2 flex -translate-x-1/2 flex-col items-center">
          <div className="h-2.5 w-3 rounded-sm bg-[#334155]" />
          <div className="-my-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#CBD5E1] bg-[#111315]" />
          <div className="mt-1 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-[#0B0D0F] p-3.5 sm:h-20 sm:w-20 sm:p-4">
            <PendulumLogoMark />
          </div>
        </div>
      </div>
    </section>
  )
}
