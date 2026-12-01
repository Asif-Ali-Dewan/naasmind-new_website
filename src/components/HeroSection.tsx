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
    line1: "Software",
    line2: "Engineering.",
    description:
      "Clean, scalable web platforms and SaaS architectures built with React, Next.js, and modern cloud stacks.",
    tags: "Software Engineering · SaaS · Cloud Architecture",
  },
  {
    line1: "UI/UX &",
    line2: "Product Design.",
    description:
      "UX research, intuitive user flows, wireframes, and Figma design systems crafted for effortless clarity.",
    tags: "UI/UX Design · User Flows · Figma Design Systems",
  },
  {
    line1: "Mobile App",
    line2: "Development.",
    description:
      "Fast cross-platform iOS and Android applications built with Flutter for fluid 60fps mobile experiences.",
    tags: "Flutter · iOS & Android · Smart Mobility Apps",
  },
  {
    line1: "3D Motion &",
    line2: "Visual Craft.",
    description:
      "Expressive 2D & 3D animation, product modeling, and tactile micro-interactions that make brands memorable.",
    tags: "Motion & 3D · Lottie UI · Brand Storytelling",
  },
  {
    line1: "Applied AI &",
    line2: "Digital Growth.",
    description:
      "AI-powered workflows, WordPress ecosystems, and product research engineered to accelerate business scale.",
    tags: "Artificial Intelligence · WordPress · Digital Growth",
  },
]

interface HeroTextBlockProps {
  variant: "base" | "accent"
  isHeroLight: boolean
  swingTextColor: string
  slideIndex: number
}

function HeroTextBlock({
  variant,
  isHeroLight,
  swingTextColor,
  slideIndex,
}: HeroTextBlockProps) {
  const isAccent = variant === "accent"
  const headingColor = isAccent
    ? swingTextColor
    : isHeroLight
      ? "#14161A"
      : "#F3F1EC"
  const subClass = isHeroLight ? "text-[#525860]" : "text-white/75"
  const mutedClass = isHeroLight ? "text-[#868E96]" : "text-white/45"
  const tagColor = isAccent
    ? isHeroLight
      ? "#14161A"
      : "#F3F1EC"
    : swingTextColor
  const slide = HERO_SERVICE_SLIDES[slideIndex] ?? HERO_SERVICE_SLIDES[0]
  const slideNum = String(slideIndex + 1).padStart(2, "0")
  const totalNum = String(HERO_SERVICE_SLIDES.length).padStart(2, "0")

  return (
    <div className="mx-auto max-w-5xl pb-24 text-center sm:pb-28">
      <div className="inline-flex items-center justify-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase sm:text-xs">
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: swingTextColor }}
          aria-hidden="true"
        />
        <span style={{ color: tagColor }}>
          {slideNum} / {totalNum}
        </span>
        <span className={mutedClass} aria-hidden="true">
          —
        </span>
        <span className={subClass}>Naasmind Studio</span>
      </div>

      <h1
        className="mt-5 text-[42px] leading-[0.94] font-extrabold tracking-[-0.048em] min-[400px]:text-5xl sm:text-7xl md:text-[84px] lg:text-[98px] xl:text-[110px]"
        style={{ color: headingColor }}
      >
        {slide.line1}
        <br />
        {slide.line2}
      </h1>

      <p
        className={`mx-auto mt-6 max-w-2xl text-base leading-relaxed font-medium sm:mt-7 sm:text-lg md:text-[19px] ${subClass}`}
      >
        {slide.description}
      </p>

      <div className="mt-6 flex items-center justify-center gap-3 sm:mt-7">
        <span
          className="hidden h-px w-6 sm:inline-block"
          style={{ backgroundColor: tagColor, opacity: 0.4 }}
          aria-hidden="true"
        />
        <p
          className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase sm:text-xs"
          style={{ color: tagColor }}
        >
          {slide.tags}
        </p>
        <span
          className="hidden h-px w-6 sm:inline-block"
          style={{ backgroundColor: tagColor, opacity: 0.4 }}
          aria-hidden="true"
        />
      </div>
    </div>
  )
}

export function HeroSection() {
  const liveTime = useLiveClock()
  const { colors, accentColor } = useThemeColors()
  const isHeroLight = isLightColor(colors.hero)
  // Keep Hero background unified; swap text color between charcoal and vibrant logo green (or active preset accent).
  const swingTextColor = isHeroLight
    ? accentColor === "#14161A" || accentColor === "#00D664" || isLightColor(accentColor)
      ? "#00D664"
      : accentColor
    : "#00EA6A"
  // Left->Right reveals Accent (initially slide 1) over Base (initially slide 0);
  // Each turnaround updates the covered layer so the next swing wipes in the next service.
  const [lightSlideIndex, setLightSlideIndex] = useState(0)
  const [accentSlideIndex, setAccentSlideIndex] = useState(1)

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
  const halfSwingRef = useRef(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const updateGeometry = () => {
      const rect = section.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return

      const w = rect.width
      const h = rect.height
      const pivotY = -2.2 * h
      const boxOffset = w < 640 ? 40 : 48
      const boxFullDrop = w < 640 ? 72 : 88
      // Shorten rope so the bottom edge of the logo square touches ~100px above the bottom divider (green-dot level)
      const targetSquareBottomY = Math.max(h * 0.76, h - 168)
      const ropeLen = Math.max(h * 2.4, -pivotY + targetSquareBottomY - boxFullDrop)
      const boxCenterArm = ropeLen + boxOffset
      const boxHalfExtent = w < 640 ? 46 : 58
      // Keep the hanging logo square inside the screen while letting the wipe clear the centered text
      const maxHorizontalOffset = Math.max(24, Math.min(0.36 * w, w / 2 - boxHalfExtent - 20))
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
    const CYCLE_MS = 4600
    const HALF_CYCLE_MS = CYCLE_MS / 2

    const tick = (now: number) => {
      if (phaseStartRef.current === null) {
        phaseStartRef.current = now
      }

      const elapsed = now - phaseStartRef.current
      const halfIndex = Math.floor(elapsed / HALF_CYCLE_MS)
      if (halfIndex !== halfSwingRef.current) {
        halfSwingRef.current = halfIndex
        const count = HERO_SERVICE_SLIDES.length
        const nextRevealed = (halfIndex + 1) % count
        if (halfIndex % 2 === 1) {
          // Swinging Right -> Left: Accent covers text, so prepare Light behind it
          setLightSlideIndex(nextRevealed)
        } else {
          // Swinging Left -> Right: Light covers text, so prepare Accent behind it
          setAccentSlideIndex(nextRevealed)
        }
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
      className="relative flex min-h-[calc(100vh-5rem)] flex-col justify-between overflow-hidden pt-14 pb-8 transition-colors duration-300 md:pt-16"
      style={{ backgroundColor: colors.hero }}
    >
      {/* ==================== BASE TEXT LAYER ==================== */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: isHeroLight
            ? "linear-gradient(to right, rgba(17,19,21,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,21,0.04) 1px, transparent 1px)"
            : "linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 lg:px-10">
        <HeroTextBlock
          variant="base"
          isHeroLight={isHeroLight}
          swingTextColor={swingTextColor}
          slideIndex={lightSlideIndex}
        />
      </div>

      <div
        className={`relative z-10 mx-auto mt-6 w-full max-w-7xl border-t px-6 pt-5 lg:px-10 ${
          isHeroLight ? "border-black/[0.08]" : "border-white/15"
        }`}
      >
        <div
          className={`flex flex-wrap items-center justify-between gap-4 font-mono text-xs ${
            isHeroLight ? "text-[#525860]" : "text-white/75"
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: swingTextColor }}
              aria-hidden="true"
            />
            <span>Dhaka, Bangladesh · Global Remote</span>
          </span>

          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            {HERO_SERVICE_SLIDES.map((s, idx) => (
              <span
                key={s.line1}
                className="h-[2px] rounded-full transition-all duration-300"
                style={{
                  width: idx === lightSlideIndex ? "24px" : "8px",
                  backgroundColor:
                    idx === lightSlideIndex
                      ? swingTextColor
                      : isHeroLight
                        ? "rgba(17,19,21,0.16)"
                        : "rgba(255,255,255,0.25)",
                }}
              />
            ))}
          </div>

          <span
            className={`font-semibold tabular-nums ${isHeroLight ? "text-[#111315]" : "text-white"}`}
          >
            {liveTime}
          </span>
        </div>
      </div>

      {/* ==================== SYNCED ACCENT TEXT-COLOR WIPE LAYER (SAME BG) ==================== */}
      <div
        ref={accentLayerRef}
        className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between pt-14 pb-8 transition-colors duration-300 md:pt-16"
        style={{
          backgroundColor: colors.hero,
          clipPath: "polygon(0% 0%, 23% 0%, 6% 100%, 0% 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: isHeroLight
              ? "linear-gradient(to right, rgba(17,19,21,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,21,0.04) 1px, transparent 1px)"
              : "linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 lg:px-10">
          <HeroTextBlock
            variant="accent"
            isHeroLight={isHeroLight}
            swingTextColor={swingTextColor}
            slideIndex={accentSlideIndex}
          />
        </div>

        <div
          className={`relative z-10 mx-auto mt-6 w-full max-w-7xl border-t px-6 pt-5 lg:px-10 ${
            isHeroLight ? "border-black/[0.08]" : "border-white/15"
          }`}
        >
          <div
            className={`flex flex-wrap items-center justify-between gap-4 font-mono text-xs ${
              isHeroLight ? "text-[#525860]" : "text-white/75"
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: swingTextColor }}
                aria-hidden="true"
              />
              <span>Dhaka, Bangladesh · Global Remote</span>
            </span>

            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              {HERO_SERVICE_SLIDES.map((s, idx) => (
                <span
                  key={s.line1}
                  className="h-[2px] rounded-full transition-all duration-300"
                  style={{
                    width: idx === accentSlideIndex ? "24px" : "8px",
                    backgroundColor:
                      idx === accentSlideIndex
                        ? swingTextColor
                        : isHeroLight
                          ? "rgba(17,19,21,0.16)"
                          : "rgba(255,255,255,0.25)",
                  }}
                />
              ))}
            </div>

            <span
              className={`font-semibold tabular-nums ${isHeroLight ? "text-[#111315]" : "text-white"}`}
            >
              {liveTime}
            </span>
          </div>
        </div>
      </div>

      {/* ==================== CONTINUOUS SLIM BRAIDED ROPE & BLACK LOGO BOX ==================== */}
      <div
        ref={pendulumArmRef}
        className="pointer-events-none absolute left-1/2 z-30 origin-top"
        style={{
          top: "-220%",
          width: "4px",
          height: "305%",
          transform: "translateX(-50%) rotate(11deg)",
        }}
      >
        {/* Slim High-Contrast Vectorized Braided Rope */}
        <svg
          width="4"
          height="100%"
          className="mx-auto block h-full w-[4px]"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="hero-rope-weave"
              width="4"
              height="8"
              patternUnits="userSpaceOnUse"
            >
              <rect width="4" height="8" fill="#1E293B" />
              <path
                d="M0 0 L4 4 M0 4 L4 8"
                stroke="#64748B"
                strokeWidth="1"
                strokeLinecap="round"
              />
              <path
                d="M0 2 L4 6"
                stroke="#E2E8F0"
                strokeWidth="0.6"
                strokeOpacity="0.65"
              />
            </pattern>
          </defs>
          <rect
            x="0.75"
            y="0"
            width="2.5"
            height="100%"
            rx="1.25"
            fill="url(#hero-rope-weave)"
          />
        </svg>

        {/* Slim Clasp + Ring + Black Square Box with Vectorized Logo */}
        <div className="absolute top-full left-1/2 -mt-1.5 flex -translate-x-1/2 flex-col items-center">
          <div className="h-2 w-2.5 rounded-sm bg-[#1E293B]" />
          <div className="-my-1 h-3 w-3 rounded-full border-[1.5px] border-[#64748B] bg-[#F8FAFC]" />
          <div className="mt-0.5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-[#0B0D0F] p-3.5 shadow-lg sm:h-20 sm:w-20 sm:p-4">
            <PendulumLogoMark />
          </div>
        </div>
      </div>
    </section>
  )
}
