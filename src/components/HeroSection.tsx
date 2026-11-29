import { useEffect, useRef, useState } from "react"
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

function easeInOutSine(t: number): number {
  return 0.5 * (1 - Math.cos(Math.PI * t))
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
        fill="#E2E8F0"
        stroke="#E2E8F0"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <polygon
        points="6,17.4 6,26 14.6,26"
        fill="#15803D"
        stroke="#15803D"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <polygon
        points="25,6 26,6 26,13.2 15.8,23.4 12.2,19.8 25,7"
        fill="#16A34A"
        stroke="#16A34A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <polygon
        points="16,26 26,26 26,16"
        fill="#E2E8F0"
        stroke="#E2E8F0"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

interface HeroTextBlockProps {
  variant: "light" | "accent"
  isAccentLight: boolean
}

function HeroTextBlock({ variant, isAccentLight }: HeroTextBlockProps) {
  const isAccent = variant === "accent"
  const useDarkInk = !isAccent || isAccentLight

  const kickerClass = useDarkInk ? "text-[#525860]" : "text-white/65"
  const headingClass = useDarkInk ? "text-[#14161A]" : "text-[#F3F1EC]"
  const subClass = useDarkInk ? "text-[#525860]" : "text-white/75"
  const listClass = useDarkInk ? "text-[#14161A]/80" : "text-white/85"

  return (
    <div className="mx-auto max-w-5xl text-center">
      {!isAccent ? (
        <>
          <p className={`font-mono text-xs font-semibold tracking-[0.18em] uppercase ${kickerClass}`}>
            What We Do &amp; Who We Serve
          </p>
          <h1
            className={`mt-5 text-4xl leading-[1.02] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-[76px] ${headingClass}`}
          >
            Digital products, mobile apps
            <br />
            and 3D systems built to scale.
          </h1>
          <p className={`mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:text-lg ${subClass}`}>
            We partner with ambitious startups, fintech pioneers, and global enterprises across
            Dhaka, Tokyo, and beyond—turning complex workflows into fast, human-centered software.
          </p>
          <p className={`mt-7 font-mono text-xs tracking-wide ${listClass}`}>
            Mobile Apps · SaaS Platforms · UI/UX Systems · Motion &amp; 3D
          </p>
        </>
      ) : (
        <>
          <p className={`font-mono text-xs font-semibold tracking-[0.18em] uppercase ${kickerClass}`}>
            Products &amp; Craft We Provide
          </p>
          <h1
            className={`mt-5 text-4xl leading-[1.02] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-[76px] ${headingClass}`}
          >
            From on-demand platforms
            <br />
            to real-time enterprise tools.
          </h1>
          <p className={`mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:text-lg ${subClass}`}>
            End-to-end delivery spanning iOS &amp; Android apps, multi-vendor dashboards, smart
            mobility maps, interactive 3D brand assets, and scalable web architecture.
          </p>
          <p className={`mt-7 font-mono text-xs tracking-wide ${listClass}`}>
            On-Demand Apps · Fintech SaaS · Smart Mobility · Custom Engineering
          </p>
        </>
      )}
    </div>
  )
}

export function HeroSection() {
  const liveTime = useLiveClock()
  const { colors, accentColor } = useThemeColors()
  const isAccentLight = isLightColor(accentColor)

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
  const prevAccentRef = useRef(accentColor)

  // Sync smoothly to newly picked color
  useEffect(() => {
    if (prevAccentRef.current !== accentColor) {
      prevAccentRef.current = accentColor
      phaseStartRef.current = performance.now() - 1800
    }
  }, [accentColor])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const updateGeometry = () => {
      const rect = section.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return

      const w = rect.width
      const h = rect.height
      const pivotY = -1.65 * h
      const ropeLen = 2.38 * h // Long rope so black square glides through the lower-center Hero
      const maxAngle = Math.atan2(0.62 * w, -pivotY)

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
    const PAUSE_LIGHT_MS = 1800
    const SWING_FWD_END = 6600 // 4.8s slow smooth forward sweep
    const PAUSE_ACCENT_END = 8600 // 2.0s calm pause
    const SWING_BACK_END = 13400 // 4.8s slow smooth return sweep
    const CYCLE_MS = 13600

    const tick = (now: number) => {
      if (phaseStartRef.current === null) {
        phaseStartRef.current = now
      }

      const elapsed = (now - phaseStartRef.current) % CYCLE_MS
      const { w, h, pivotY, maxAngle } = geomRef.current

      let theta = -maxAngle
      if (elapsed < PAUSE_LIGHT_MS) {
        theta = -maxAngle
      } else if (elapsed < SWING_FWD_END) {
        const p = (elapsed - PAUSE_LIGHT_MS) / (SWING_FWD_END - PAUSE_LIGHT_MS)
        theta = -maxAngle + easeInOutSine(p) * (2 * maxAngle)
      } else if (elapsed < PAUSE_ACCENT_END) {
        theta = maxAngle
      } else if (elapsed < SWING_BACK_END) {
        const p = (elapsed - PAUSE_ACCENT_END) / (SWING_BACK_END - PAUSE_ACCENT_END)
        theta = maxAngle - easeInOutSine(p) * (2 * maxAngle)
      } else {
        theta = -maxAngle
      }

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
        <HeroTextBlock variant="light" isAccentLight={isAccentLight} />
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
          clipPath: "polygon(0% 0%, -50% 0%, -50% 100%, 0% 100%)",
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
          <HeroTextBlock variant="accent" isAccentLight={isAccentLight} />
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
          height: "238%",
          transform: "translateX(-50%) rotate(35deg)",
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
