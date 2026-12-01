import { Fragment, useEffect, useRef, useState } from "react"
import { isLightColor, useThemeColors } from "@/context/ThemeColorContext"
import { HERO_TOOLS, HeroToolIconSymbols } from "@/components/HeroToolIcons"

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

export const HERO_GLASS_BUBBLE_CONFIG = {
  desktopCount: 6,
  mobileCount: 4,
  minRadius: 28,
  maxRadius: 48,
  mobileMinRadius: 22,
  mobileMaxRadius: 34,
  minSpeed: 20,
  maxSpeed: 38,
  popDurationSec: 0.42,
} as const

const FALLING_ICON_POOL_SIZE = 10

interface VectorGlassBubble {
  x: number
  y: number
  r: number
  vy: number
  vx: number
  swayAmp: number
  swayFreq: number
  phase: number
  paletteIdx: number
  toolId: string
  active: boolean
  popping: boolean
  popProgress: number
  droplets: Array<{
    angle: number
    speed: number
    size: number
  }>
}

interface FallingToolIcon {
  active: boolean
  toolId: string
  x: number
  y: number
  scale: number
  vx: number
  vy: number
  rot: number
  spin: number
}

function setSvgUseHref(el: SVGUseElement | null, toolId: string) {
  if (!el) return
  const ref = `#tool-icon-${toolId}`
  el.setAttribute("href", ref)
  el.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", ref)
}

const VECTOR_BUBBLE_PALETTES = [
  {
    id: "emerald",
    primary: "#00D664",
    secondary: "#38BDF8",
    caustic: "#00EA6A",
  },
  {
    id: "sky",
    primary: "#38BDF8",
    secondary: "#A78BFA",
    caustic: "#7DD3FC",
  },
  {
    id: "mint",
    primary: "#10B981",
    secondary: "#6EE7B7",
    caustic: "#00D664",
  },
  {
    id: "pearl",
    primary: "#94A3B8",
    secondary: "#00EA6A",
    caustic: "#E2E8F0",
  },
] as const

const DROPLET_ANGLES = [0, 0.78, 1.57, 2.36, 3.14, 3.93, 4.71, 5.5]

function spawnVectorBubble(
  slotIndex: number,
  totalSlots: number,
  w: number,
  h: number,
  spawnAtBottom: boolean,
  toolId: string
): VectorGlassBubble {
  const isCompact = w < 640
  const minR = isCompact
    ? HERO_GLASS_BUBBLE_CONFIG.mobileMinRadius
    : HERO_GLASS_BUBBLE_CONFIG.minRadius
  const maxR = isCompact
    ? HERO_GLASS_BUBBLE_CONFIG.mobileMaxRadius
    : HERO_GLASS_BUBBLE_CONFIG.maxRadius
  const r = minR + Math.random() * (maxR - minR)

  // Spread horizontally across evenly spaced lanes so the few bubbles never clump
  const laneWidth = Math.max(60, (w - r * 2 - 48) / Math.max(1, totalSlots))
  const laneX = 24 + r + laneWidth * slotIndex + laneWidth * (0.2 + Math.random() * 0.6)
  const x = Math.max(r + 16, Math.min(w - r - 16, laneX))
  const y = spawnAtBottom
    ? h + r + 24 + Math.random() * 140
    : h * 0.2 + ((slotIndex + Math.random() * 0.65) / Math.max(1, totalSlots)) * (h * 0.78)

  return {
    x,
    y,
    r,
    vy: -(
      HERO_GLASS_BUBBLE_CONFIG.minSpeed +
      Math.random() * (HERO_GLASS_BUBBLE_CONFIG.maxSpeed - HERO_GLASS_BUBBLE_CONFIG.minSpeed)
    ),
    vx: (Math.random() - 0.5) * 10,
    swayAmp: 10 + Math.random() * 14,
    swayFreq: 0.65 + Math.random() * 0.65,
    phase: Math.random() * Math.PI * 2,
    paletteIdx: slotIndex % VECTOR_BUBBLE_PALETTES.length,
    toolId,
    active: true,
    popping: false,
    popProgress: 0,
    droplets: DROPLET_ANGLES.map((baseAngle) => ({
      angle: baseAngle + (Math.random() - 0.5) * 0.35,
      speed: 52 + Math.random() * 68,
      size: 4 + Math.random() * 4.5,
    })),
  }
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
  const slide = HERO_SERVICE_SLIDES[slideIndex] ?? HERO_SERVICE_SLIDES[0]

  return (
    <div className="mx-auto max-w-5xl pb-24 text-center sm:pb-28">
      <h1
        className="text-[44px] leading-[0.94] font-extrabold tracking-[-0.048em] min-[400px]:text-5xl sm:text-7xl md:text-[86px] lg:text-[102px] xl:text-[114px]"
        style={{ color: headingColor }}
      >
        {slide.line1}
        <br />
        {slide.line2}
      </h1>

      <p
        className={`mx-auto mt-6 max-w-2xl text-base leading-relaxed font-medium sm:mt-7 sm:text-lg md:text-[20px] ${subClass}`}
      >
        {slide.description}
      </p>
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
  const bubblesSvgRef = useRef<SVGSVGElement>(null)
  const orbGroupRefs = useRef<(SVGGElement | null)[]>([])
  const orbIconUseRefs = useRef<(SVGUseElement | null)[]>([])
  const popGroupRefs = useRef<(SVGGElement | null)[]>([])
  const popRingOuterRefs = useRef<(SVGCircleElement | null)[]>([])
  const popRingInnerRefs = useRef<(SVGCircleElement | null)[]>([])
  const dropletRefs = useRef<(SVGCircleElement | null)[][]>([])
  const fallingGroupRefs = useRef<(SVGGElement | null)[]>([])
  const fallingIconUseRefs = useRef<(SVGUseElement | null)[]>([])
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

    const totalSlots = HERO_GLASS_BUBBLE_CONFIG.desktopCount
    const bubbles: VectorGlassBubble[] = []
    const fallingIcons: FallingToolIcon[] = Array.from(
      { length: FALLING_ICON_POOL_SIZE },
      () => ({
        active: false,
        toolId: HERO_TOOLS[0].id,
        x: 0,
        y: 0,
        scale: 1,
        vx: 0,
        vy: 0,
        rot: 0,
        spin: 0,
      })
    )
    let toolCursor = 0
    const nextToolId = () => {
      const id = HERO_TOOLS[toolCursor % HERO_TOOLS.length].id
      toolCursor += 1
      return id
    }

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

      if (bubblesSvgRef.current) {
        bubblesSvgRef.current.setAttribute("viewBox", `0 0 ${w.toFixed(1)} ${h.toFixed(1)}`)
      }

      if (bubbles.length === 0) {
        for (let i = 0; i < totalSlots; i++) {
          const toolId = nextToolId()
          bubbles.push(spawnVectorBubble(i, totalSlots, w, h, false, toolId))
          setSvgUseHref(orbIconUseRefs.current[i], toolId)
        }
      }
    }

    updateGeometry()
    const ro = new ResizeObserver(updateGeometry)
    ro.observe(section)

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let rafId = 0
    let lastFrameTime: number | null = null
    const CYCLE_MS = 4600
    const HALF_CYCLE_MS = CYCLE_MS / 2

    const tick = (now: number) => {
      if (phaseStartRef.current === null) {
        phaseStartRef.current = now
      }
      const dt = lastFrameTime === null ? 0.016 : Math.min(0.05, (now - lastFrameTime) / 1000)
      lastFrameTime = now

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
      const { w, h, pivotY, ropeLen, maxAngle } = geomRef.current
      // Continuous smooth harmonic pendulum motion with zero pause at turnarounds
      const theta = -maxAngle * Math.cos(phase)
      const omega = maxAngle * ((Math.PI * 2) / (CYCLE_MS / 1000)) * Math.sin(phase)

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

      // Pure vector 3D glass bubbles physics + exact collision against rope & logo box
      const sinT = Math.sin(theta)
      const cosT = Math.cos(theta)
      const halfBox = w < 640 ? 32 : 40
      const boxDropEnd = ropeLen + (w < 640 ? 72 : 88)
      const timeSec = now / 1000
      const visibleLimit =
        w < 640 ? HERO_GLASS_BUBBLE_CONFIG.mobileCount : HERO_GLASS_BUBBLE_CONFIG.desktopCount

      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i]
        const orbEl = orbGroupRefs.current[i]
        const popEl = popGroupRefs.current[i]

        if (i >= visibleLimit) {
          if (orbEl) orbEl.setAttribute("opacity", "0")
          if (popEl) popEl.setAttribute("opacity", "0")
          continue
        }

        if (b.popping) {
          b.popProgress += dt / HERO_GLASS_BUBBLE_CONFIG.popDurationSec
          b.x += b.vx * dt
          b.y += b.vy * dt
          b.vx *= 0.94
          b.vy *= 0.94

          if (b.popProgress >= 1) {
            const toolId = nextToolId()
            bubbles[i] = spawnVectorBubble(i, visibleLimit, w, h, true, toolId)
            setSvgUseHref(orbIconUseRefs.current[i], toolId)
            if (popEl) popEl.setAttribute("opacity", "0")
            continue
          }

          const p = Math.min(1, b.popProgress)
          const easeOut = 1 - Math.pow(1 - p, 3)
          const fade = Math.max(0, 1 - p)
          const scale = b.r / 100

          if (orbEl) orbEl.setAttribute("opacity", "0")
          if (popEl) {
            popEl.setAttribute(
              "transform",
              `translate(${b.x.toFixed(2)} ${b.y.toFixed(2)}) scale(${scale.toFixed(4)})`
            )
            popEl.setAttribute("opacity", fade.toFixed(3))
          }
          const outerRing = popRingOuterRefs.current[i]
          const innerRing = popRingInnerRefs.current[i]
          if (outerRing) outerRing.setAttribute("r", (100 + easeOut * 68).toFixed(1))
          if (innerRing) innerRing.setAttribute("r", (86 + easeOut * 50).toFixed(1))

          const slotDroplets = dropletRefs.current[i]
          if (slotDroplets) {
            for (let dIdx = 0; dIdx < b.droplets.length; dIdx++) {
              const d = b.droplets[dIdx]
              const dotEl = slotDroplets[dIdx]
              if (!dotEl) continue
              const dist = 78 + easeOut * d.speed * 1.4
              const dx = Math.cos(d.angle) * dist
              const dy = Math.sin(d.angle) * dist + easeOut * 28
              dotEl.setAttribute("cx", dx.toFixed(1))
              dotEl.setAttribute("cy", dy.toFixed(1))
              dotEl.setAttribute("r", Math.max(1.2, d.size * (1 - p * 0.55)).toFixed(2))
            }
          }
          continue
        }

        if (!prefersReducedMotion) {
          b.y += b.vy * dt
          b.x += (b.vx + Math.sin(timeSec * b.swayFreq + b.phase) * b.swayAmp) * dt
        }

        if (b.y < -b.r - 24) {
          const toolId = nextToolId()
          bubbles[i] = spawnVectorBubble(i, visibleLimit, w, h, true, toolId)
          setSvgUseHref(orbIconUseRefs.current[i], toolId)
          continue
        }

        // Exact collision check in rotated pendulum arm space
        const dx = b.x - w / 2
        const dy = b.y - pivotY
        const along = dx * sinT + dy * cosT
        const perp = dx * cosT - dy * sinT

        const hitsRope =
          along >= 0 &&
          along <= ropeLen &&
          Math.abs(perp) <= b.r + 3

        const hitsClasp =
          along >= ropeLen - 6 &&
          along <= ropeLen + 10 &&
          Math.abs(perp) <= b.r + 7

        const clampedPerp = Math.max(-halfBox, Math.min(halfBox, perp))
        const clampedAlong = Math.max(ropeLen + 6, Math.min(boxDropEnd, along))
        const boxDistSq =
          (perp - clampedPerp) * (perp - clampedPerp) +
          (along - clampedAlong) * (along - clampedAlong)
        const hitsLogoBox = boxDistSq <= b.r * b.r

        if (hitsRope || hitsClasp || hitsLogoBox) {
          b.popping = true
          b.popProgress = 0
          const strikeVx = Math.max(-130, Math.min(130, omega * along * 0.14))
          b.vx = strikeVx
          b.vy *= 0.45

          // Release the tool icon from inside the popped bubble so it falls under gravity
          const freeIdx = fallingIcons.findIndex((f) => !f.active)
          if (freeIdx !== -1) {
            const slot = fallingIcons[freeIdx]
            slot.active = true
            slot.toolId = b.toolId
            slot.x = b.x
            slot.y = b.y
            slot.scale = (b.r / 100) * 1.05
            slot.vx = strikeVx * 0.72 + (Math.random() - 0.5) * 28
            slot.vy = -42
            slot.rot = Math.sin(timeSec * b.swayFreq + b.phase) * 6
            slot.spin = (strikeVx >= 0 ? 1 : -1) * (55 + Math.random() * 85)
            setSvgUseHref(fallingIconUseRefs.current[freeIdx], b.toolId)
          }
        }

        // Subtle 3D breathing & tilt deformation
        const pulse = 1 + Math.sin(timeSec * 1.9 + b.phase) * 0.024
        const tiltDeg = Math.sin(timeSec * b.swayFreq + b.phase) * 6
        const sx = (b.r / 100) * pulse
        const sy = (b.r / 100) * (2 - pulse)

        if (popEl) popEl.setAttribute("opacity", "0")
        if (orbEl) {
          orbEl.setAttribute(
            "transform",
            `translate(${b.x.toFixed(2)} ${b.y.toFixed(2)}) rotate(${tiltDeg.toFixed(2)}) scale(${sx.toFixed(4)} ${sy.toFixed(4)})`
          )
          orbEl.setAttribute("opacity", "1")
        }
      }

      // Gravity physics for icons released from popped bubbles
      const GRAVITY = 560
      for (let fIdx = 0; fIdx < fallingIcons.length; fIdx++) {
        const f = fallingIcons[fIdx]
        const fEl = fallingGroupRefs.current[fIdx]
        if (!fEl) continue

        if (!f.active) {
          fEl.setAttribute("opacity", "0")
          continue
        }

        f.vy += GRAVITY * dt
        f.x += f.vx * dt
        f.y += f.vy * dt
        f.rot += f.spin * dt

        const fadeDist = Math.max(0, Math.min(1, (h + 20 - f.y) / 80))
        if (f.y > h + 40 || fadeDist <= 0.01) {
          f.active = false
          fEl.setAttribute("opacity", "0")
          continue
        }

        fEl.setAttribute(
          "transform",
          `translate(${f.x.toFixed(2)} ${f.y.toFixed(2)}) rotate(${f.rot.toFixed(1)}) scale(${f.scale.toFixed(4)})`
        )
        fEl.setAttribute("opacity", fadeDist.toFixed(3))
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
          <span>Dhaka, Bangladesh · Global Remote</span>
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
            <span>Dhaka, Bangladesh · Global Remote</span>
            <span
              className={`font-semibold tabular-nums ${isHeroLight ? "text-[#111315]" : "text-white"}`}
            >
              {liveTime}
            </span>
          </div>
        </div>
      </div>

      {/* ==================== VECTOR 3D GLOSSY GLASS BUBBLES OVERLAY ==================== */}
      <svg
        ref={bubblesSvgRef}
        aria-hidden="true"
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid meet"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
      >
        <defs>
          <radialGradient id="glass-orb-depth-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#111315" stopOpacity={isHeroLight ? "0.11" : "0.3"} />
            <stop offset="65%" stopColor="#111315" stopOpacity={isHeroLight ? "0.04" : "0.1"} />
            <stop offset="100%" stopColor="#111315" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="glass-specular-fade" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {VECTOR_BUBBLE_PALETTES.map((pal) => (
            <Fragment key={pal.id}>
              {/* 3D spherical dielectric glass body shading */}
              <radialGradient
                id={`glass-body-${pal.id}`}
                cx="50%"
                cy="50%"
                r="50%"
                fx="31%"
                fy="27%"
              >
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
                <stop offset="18%" stopColor="#FFFFFF" stopOpacity="0.28" />
                <stop offset="56%" stopColor={pal.secondary} stopOpacity="0.06" />
                <stop offset="82%" stopColor={pal.primary} stopOpacity="0.18" />
                <stop offset="94%" stopColor={pal.secondary} stopOpacity="0.32" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.65" />
              </radialGradient>

              {/* 3D iridescent Fresnel edge gradient */}
              <linearGradient
                id={`glass-rim-${pal.id}`}
                x1="14%"
                y1="10%"
                x2="86%"
                y2="90%"
              >
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="38%" stopColor={pal.primary} stopOpacity="0.58" />
                <stop offset="72%" stopColor={pal.secondary} stopOpacity="0.48" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.88" />
              </linearGradient>

              {/* Bottom-right caustic bounce highlight */}
              <linearGradient
                id={`glass-caustic-${pal.id}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor={pal.caustic} stopOpacity="0" />
                <stop offset="50%" stopColor={pal.caustic} stopOpacity="0.65" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.85" />
              </linearGradient>
            </Fragment>
          ))}

          {/* Customizable pure-vector tool/tech-stack icons */}
          <HeroToolIconSymbols isLight={isHeroLight} />
        </defs>

        {Array.from({ length: HERO_GLASS_BUBBLE_CONFIG.desktopCount }, (_, idx) => {
          const pal = VECTOR_BUBBLE_PALETTES[idx % VECTOR_BUBBLE_PALETTES.length]
          return (
            <g key={`glass-slot-${idx}`}>
              {/* Floating 3D Glass Orb (100-unit local sphere space) */}
              <g
                ref={(el) => {
                  orbGroupRefs.current[idx] = el
                }}
                opacity="0"
              >
                {/* Soft 3D drop shadow floating behind orb */}
                <ellipse
                  cx="14"
                  cy="26"
                  rx="98"
                  ry="90"
                  fill="url(#glass-orb-depth-shadow)"
                />

                {/* Translucent 3D refractive glass sphere body + Fresnel rim */}
                <circle
                  cx="0"
                  cy="0"
                  r="100"
                  fill={`url(#glass-body-${pal.id})`}
                  stroke={`url(#glass-rim-${pal.id})`}
                  strokeWidth="3.2"
                />

                {/* Crisp inner dark/light contour ring for 3D edge thickness */}
                <circle
                  cx="0"
                  cy="0"
                  r="96"
                  fill="none"
                  stroke={isHeroLight ? "#111315" : "#FFFFFF"}
                  strokeOpacity={isHeroLight ? "0.08" : "0.18"}
                  strokeWidth="1.5"
                />

                {/* Tech-Stack Tool Vector Icon Suspended Inside the 3D Glass Orb */}
                <g opacity="0.94">
                  <circle
                    cx="0"
                    cy="0"
                    r="56"
                    fill="#FFFFFF"
                    fillOpacity={isHeroLight ? "0.42" : "0.14"}
                  />
                  <use
                    ref={(el) => {
                      orbIconUseRefs.current[idx] = el
                    }}
                    href={`#tool-icon-${HERO_TOOLS[idx % HERO_TOOLS.length].id}`}
                    x="-44"
                    y="-44"
                    width="88"
                    height="88"
                  />
                </g>

                {/* Curved upper-left 3D glossy reflection crescent */}
                <path
                  d="M -68 -24 C -62 -62, -26 -82, 16 -78 C -16 -64, -44 -42, -52 -10 Z"
                  fill="url(#glass-specular-fade)"
                />

                {/* Sharp specular catchlight + tiny twin lens glint */}
                <ellipse
                  cx="-40"
                  cy="-46"
                  rx="24"
                  ry="11"
                  transform="rotate(-36 -40 -46)"
                  fill="#FFFFFF"
                  fillOpacity="0.92"
                />
                <circle cx="-58" cy="-14" r="6.5" fill="#FFFFFF" fillOpacity="0.78" />
                <circle cx="48" cy="-58" r="5" fill="#FFFFFF" fillOpacity="0.55" />

                {/* Internal caustic light focusing at bottom-right rim */}
                <path
                  d="M 16 82 A 84 84 0 0 0 82 16"
                  fill="none"
                  stroke={`url(#glass-caustic-${pal.id})`}
                  strokeWidth="10"
                  strokeLinecap="round"
                />
              </g>

              {/* Vector Pop Burst (expanding concentric shockwave + 8 droplets) */}
              <g
                ref={(el) => {
                  popGroupRefs.current[idx] = el
                }}
                opacity="0"
              >
                <circle
                  ref={(el) => {
                    popRingOuterRefs.current[idx] = el
                  }}
                  cx="0"
                  cy="0"
                  r="100"
                  fill="none"
                  stroke={`url(#glass-rim-${pal.id})`}
                  strokeWidth="3.5"
                />
                <circle
                  ref={(el) => {
                    popRingInnerRefs.current[idx] = el
                  }}
                  cx="0"
                  cy="0"
                  r="86"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.75"
                  strokeWidth="2"
                />
                {DROPLET_ANGLES.map((_, dIdx) => (
                  <circle
                    key={`drop-${idx}-${dIdx}`}
                    ref={(el) => {
                      if (!dropletRefs.current[idx]) dropletRefs.current[idx] = []
                      dropletRefs.current[idx][dIdx] = el
                    }}
                    cx="0"
                    cy="0"
                    r="5"
                    fill="#FFFFFF"
                    fillOpacity="0.92"
                    stroke={pal.primary}
                    strokeWidth="1.6"
                  />
                ))}
              </g>
            </g>
          )
        })}

        {/* Falling Tech-Stack Vector Icons Released When Bubbles Pop */}
        {Array.from({ length: FALLING_ICON_POOL_SIZE }, (_, fIdx) => (
          <g
            key={`falling-icon-slot-${fIdx}`}
            ref={(el) => {
              fallingGroupRefs.current[fIdx] = el
            }}
            opacity="0"
          >
            <circle
              cx="0"
              cy="0"
              r="54"
              fill="#FFFFFF"
              fillOpacity={isHeroLight ? "0.75" : "0.18"}
              stroke={isHeroLight ? "#111315" : "#FFFFFF"}
              strokeOpacity="0.08"
              strokeWidth="2"
            />
            <use
              ref={(el) => {
                fallingIconUseRefs.current[fIdx] = el
              }}
              href={`#tool-icon-${HERO_TOOLS[0].id}`}
              x="-42"
              y="-42"
              width="84"
              height="84"
            />
          </g>
        ))}
      </svg>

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
