import { useRef } from "react"
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"
import { PirateCaptainWheel } from "@/components/PirateCaptainWheel"
import { useThemeColors } from "@/context/ThemeColorContext"
import { useSupabaseTable } from "@/hooks/useSupabaseTable"

interface KeyBrandRow {
  id: string
  index_label: string
  title: string
  category: string
  year: string
  description: string
  stat: string
  bg: string
  accent: string
  accent_text: string
  image_url: string
}

function mapKeyBrandRow(row: KeyBrandRow): WheelProject {
  return {
    index: row.index_label,
    title: row.title,
    category: row.category,
    year: row.year,
    description: row.description,
    stat: row.stat,
    bg: row.bg,
    accent: row.accent,
    accentText: row.accent_text,
    image: row.image_url,
  }
}

interface WheelProject {
  index: string
  title: string
  category: string
  year: string
  description: string
  stat: string
  bg: string
  accent: string
  accentText: string
  image: string
}

const WHEEL_PROJECTS: WheelProject[] = [
  {
    index: "01",
    title: "UltraWash",
    category: "On-Demand App",
    year: "2026",
    description: "Multi-store laundry pickup, live rider tracking & vendor suite.",
    stat: "140+ Stores",
    bg: "#DCFCE7",
    accent: "#00D664",
    accentText: "#111315",
    image: "/images/project-mobile.jpg",
  },
  {
    index: "02",
    title: "FinTrust",
    category: "Fintech SaaS",
    year: "2026",
    description: "Real-time treasury telemetry, multi-currency cards & instant payouts.",
    stat: "1.8s Transfers",
    bg: "#DBEAFE",
    accent: "#2563EB",
    accentText: "#FFFFFF",
    image: "/images/project-dashboard.jpg",
  },
  {
    index: "03",
    title: "FitHome",
    category: "Health & 3D Motion",
    year: "2025",
    description: "Adaptive home workouts powered by 3D form guides & wearable sync.",
    stat: "92% Retention",
    bg: "#FFEDD5",
    accent: "#F97316",
    accentText: "#FFFFFF",
    image: "/images/hero-studio.jpg",
  },
  {
    index: "04",
    title: "EV Charge",
    category: "Smart Mobility",
    year: "2025",
    description: "Live charging station map, smart routing & instant slot booking.",
    stat: "140+ Cities",
    bg: "#ECFEFF",
    accent: "#0891B2",
    accentText: "#FFFFFF",
    image: "/images/studio-culture.jpg",
  },
  {
    index: "05",
    title: "BahonX",
    category: "Logistics SaaS",
    year: "2025",
    description: "Automated dispatch, fleet routing & instant proof of delivery.",
    stat: "38% Faster",
    bg: "#F3E8FF",
    accent: "#6366F1",
    accentText: "#FFFFFF",
    image: "/images/project-dashboard.jpg",
  },
  {
    index: "06",
    title: "TravelMate",
    category: "Travel Experience",
    year: "2024",
    description: "Visual itinerary builder with one-tap stays and flight sync.",
    stat: "60fps Fluid",
    bg: "#FFE4E6",
    accent: "#F43F5E",
    accentText: "#FFFFFF",
    image: "/images/project-mobile.jpg",
  },
]

const ANGLE_STEP = 28 // degrees between cards on the half-wheel
const WHEEL_RADIUS = 760

function WheelCard({
  item,
  idx,
  wheelAngle,
}: {
  item: WheelProject
  idx: number
  wheelAngle: MotionValue<number>
}) {
  const baseAngle = idx * ANGLE_STEP

  const x = useTransform(wheelAngle, (deg) => {
    const rad = ((baseAngle + deg) * Math.PI) / 180
    return Math.sin(rad) * WHEEL_RADIUS
  })

  const y = useTransform(wheelAngle, (deg) => {
    const rad = ((baseAngle + deg) * Math.PI) / 180
    return (1 - Math.cos(rad)) * WHEEL_RADIUS
  })

  const rotate = useTransform(wheelAngle, (deg) => {
    return (baseAngle + deg) * 0.65
  })

  const scale = useTransform(wheelAngle, (deg) => {
    const dist = Math.abs(baseAngle + deg)
    return Math.max(0.84, 1 - (dist / 90) * 0.14)
  })

  const opacity = useTransform(wheelAngle, (deg) => {
    const dist = Math.abs(baseAngle + deg)
    if (dist > 82) return 0
    if (dist > 55) return Math.max(0.15, 1 - (dist - 55) / 27)
    return 1
  })

  const zIndex = useTransform(wheelAngle, (deg) => {
    const dist = Math.abs(baseAngle + deg)
    return Math.round(50 - dist)
  })

  return (
    <motion.div
      style={{
        x,
        y,
        rotate,
        scale,
        opacity,
        zIndex,
        backgroundColor: item.bg,
      }}
      data-cursor="View"
      data-cursor-color={item.accent}
      className="surface-card group absolute top-2 left-1/2 w-[300px] -translate-x-1/2 overflow-hidden rounded-3xl p-4 sm:w-[380px] md:w-[430px] md:p-5"
    >
      {/* Top Meta Row */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-bold"
            style={{ backgroundColor: item.accent, color: item.accentText }}
          >
            {item.index}
          </span>
          <span className="font-mono text-[11px] font-semibold tracking-wider text-[#111315]/75 uppercase">
            {item.category}
          </span>
        </div>

        <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#111315] shadow-xs">
          {item.stat}
        </span>
      </div>

      {/* Rectangular Project Preview Image */}
      <div className="h-36 w-full overflow-hidden rounded-2xl bg-white outline-1 outline-black/10 sm:h-40 md:h-44">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Bottom Title & Action */}
      <div className="mt-4 flex items-end justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold tracking-tight text-[#111315]">
            {item.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#111315]/80">
            {item.description}
          </p>
        </div>

        <a
          href="#projects"
          aria-label={`Explore ${item.title}`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#111315] text-white transition-transform duration-150 hover:scale-105 active:scale-[0.96]"
        >
          <ArrowUpRight className="h-4 w-4 text-[#00EA6A]" />
        </a>
      </div>
    </motion.div>
  )
}

export function FlagshipSpotlight() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { colors } = useThemeColors()
  const { items: brands } = useSupabaseTable<KeyBrandRow, WheelProject>({
    table: "key_brands",
    orderBy: "sort_order",
    filterColumn: "is_published",
    fallbackData: WHEEL_PROJECTS,
    mapRow: mapKeyBrandRow,
  })
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  })

  // Horizontal touch swipe offset combined cleanly with vertical scroll progress
  const swipeDelta = useMotionValue(0)
  const swipeDeltaRef = useRef(0)
  const touchStateRef = useRef<{
    startX: number
    startY: number
    lastDx: number
    startDelta: number
    isHorizontal: boolean | null
  } | null>(null)

  const combinedProgress = useTransform(
    [scrollYProgress, swipeDelta],
    ([scrollVal, swipeVal]: number[]) => Math.max(0, Math.min(1, scrollVal + swipeVal))
  )

  const smoothProgress = useSpring(combinedProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.45,
  })

  const maxAngle = -(Math.max(brands.length - 1, 0) * ANGLE_STEP)
  const wheelAngle = useTransform(smoothProgress, [0, 1], [0, maxAngle])

  const cardCount = brands.length
  const step = cardCount > 1 ? 1 / (cardCount - 1) : 0

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1 || step === 0) return
    const t = e.touches[0]
    touchStateRef.current = {
      startX: t.clientX,
      startY: t.clientY,
      lastDx: 0,
      startDelta: swipeDeltaRef.current,
      isHorizontal: null,
    }
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const state = touchStateRef.current
    if (!state || e.touches.length !== 1 || step === 0) return
    const t = e.touches[0]
    const dx = t.clientX - state.startX
    const dy = t.clientY - state.startY
    state.lastDx = dx

    if (state.isHorizontal === null) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return
      state.isHorizontal = Math.abs(dx) > Math.abs(dy)
    }

    if (!state.isHorizontal) return

    const s = scrollYProgress.get()
    const raw = state.startDelta + (-dx / 220) * step
    const clamped = Math.max(-s, Math.min(1 - s, raw))
    swipeDelta.set(clamped)
  }

  const handleTouchEnd = () => {
    const state = touchStateRef.current
    touchStateRef.current = null
    if (!state || !state.isHorizontal || step === 0) return

    const s = scrollYProgress.get()
    const startCombined = Math.max(0, Math.min(1, s + state.startDelta))
    const currentCombined = Math.max(0, Math.min(1, s + swipeDelta.get()))

    let targetIndex: number
    if (state.lastDx < -32) {
      targetIndex = Math.min(cardCount - 1, Math.round(startCombined / step) + 1)
    } else if (state.lastDx > 32) {
      targetIndex = Math.max(0, Math.round(startCombined / step) - 1)
    } else {
      targetIndex = Math.round(currentCombined / step)
    }

    const snappedDelta = targetIndex * step - s
    swipeDeltaRef.current = snappedDelta
    swipeDelta.set(snappedDelta)
  }

  return (
    <section
      id="flagship"
      ref={sectionRef}
      className="relative h-[320vh] transition-colors duration-300"
      style={{ backgroundColor: colors.flagship }}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden pt-[76px] pb-3">
        {/* Header */}
        <BlurFade className="mx-auto flex w-full max-w-7xl items-end justify-between px-6 lg:px-10">
          <div>
            <span className="inline-block rounded-full bg-[#111315] px-4 py-1.5 font-mono text-xs font-semibold text-[#00EA6A]">
              Portfolio
            </span>
            <h2 className="mt-2.5 text-4xl font-bold tracking-[-0.04em] text-[#111315] md:text-6xl">
              Key Brands.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-medium text-[#525860] sm:text-xs">
              <span className="sm:hidden">Swipe or scroll</span>
              <span className="hidden sm:inline">Scroll to rotate wheel</span>
            </span>
            <div className="hidden h-1.5 w-28 overflow-hidden rounded-full bg-black/10 sm:block">
              <motion.div
                style={{ scaleX: smoothProgress }}
                className="h-full origin-left rounded-full bg-[#00D664]"
              />
            </div>
          </div>
        </BlurFade>

        {/* Half-Wheel Circular Stage (supports vertical scroll + horizontal touch swipe) */}
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          className="relative mx-auto mt-3 w-full max-w-7xl flex-1 touch-pan-y select-none"
        >
          {/* Subtle Dashed Half-Wheel Arc Guide */}
          <div
            className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 rounded-full border border-dashed border-black/10"
            style={{
              width: `${WHEEL_RADIUS * 2}px`,
              height: `${WHEEL_RADIUS * 2}px`,
            }}
          />

          {brands.map((item, idx) => (
            <WheelCard
              key={`${item.index}-${item.title}`}
              item={item}
              idx={idx}
              wheelAngle={wheelAngle}
            />
          ))}

          {/* Vectorized Pirate Captain Steering the Wheel */}
          <div className="pointer-events-none absolute bottom-0 left-1/2 z-[60] -translate-x-1/2">
            <PirateCaptainWheel smoothProgress={smoothProgress} />
          </div>
        </div>
      </div>
    </section>
  )
}
