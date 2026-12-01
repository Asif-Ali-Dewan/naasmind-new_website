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

interface GlassBubble {
  x: number
  y: number
  r: number
  vy: number
  vx: number
  swayAmp: number
  swayFreq: number
  phase: number
  tintRgb: string
  alpha: number
  popping: boolean
  popProgress: number
  droplets: Array<{
    angle: number
    speed: number
    size: number
  }>
}

const BUBBLE_TINTS = [
  "0, 214, 100", // Naasmind Emerald
  "255, 255, 255", // Pure Crystal
  "125, 211, 252", // Soft Sky Refraction
  "167, 243, 208", // Mint Caustic
]

function createGlassBubble(w: number, h: number, spawnAtBottom: boolean): GlassBubble {
  const isCompact = w < 640
  const r = isCompact ? 13 + Math.random() * 20 : 16 + Math.random() * 28
  const x = r + 16 + Math.random() * Math.max(40, w - (r + 16) * 2)
  const y = spawnAtBottom
    ? h + r + Math.random() * 140
    : h * 0.18 + Math.random() * h * 0.85

  return {
    x,
    y,
    r,
    vy: -(22 + Math.random() * 28),
    vx: (Math.random() - 0.5) * 14,
    swayAmp: 10 + Math.random() * 18,
    swayFreq: 0.7 + Math.random() * 0.9,
    phase: Math.random() * Math.PI * 2,
    tintRgb: BUBBLE_TINTS[Math.floor(Math.random() * BUBBLE_TINTS.length)],
    alpha: 0.75 + Math.random() * 0.25,
    popping: false,
    popProgress: 0,
    droplets: Array.from({ length: 8 }, (_, idx) => ({
      angle: (idx / 8) * Math.PI * 2 + (Math.random() - 0.5) * 0.45,
      speed: 55 + Math.random() * 85,
      size: 1.4 + Math.random() * 2.2,
    })),
  }
}

function drawGlassBubble(
  ctx: CanvasRenderingContext2D,
  bubble: GlassBubble,
  isLight: boolean,
  timeSec: number
) {
  if (bubble.popping) {
    const p = Math.min(1, bubble.popProgress)
    const fade = Math.max(0, 1 - p)
    const easeOut = 1 - Math.pow(1 - p, 3)

    // Expanding thin glass shockwave ring
    ctx.save()
    ctx.beginPath()
    ctx.arc(bubble.x, bubble.y, bubble.r * (1 + easeOut * 0.65), 0, Math.PI * 2)
    ctx.strokeStyle = isLight
      ? `rgba(17, 19, 21, ${(0.22 * fade).toFixed(3)})`
      : `rgba(255, 255, 255, ${(0.38 * fade).toFixed(3)})`
    ctx.lineWidth = Math.max(0.5, 1.4 * fade)
    ctx.stroke()

    // Accent shimmer ring
    ctx.beginPath()
    ctx.arc(bubble.x, bubble.y, bubble.r * (0.88 + easeOut * 0.5), 0, Math.PI * 2)
    ctx.strokeStyle = `rgba(${bubble.tintRgb}, ${(0.45 * fade).toFixed(3)})`
    ctx.lineWidth = Math.max(0.5, 1.1 * fade)
    ctx.stroke()

    // Radial glass droplets bursting outward
    for (const d of bubble.droplets) {
      const dist = bubble.r * 0.65 + easeOut * d.speed * 0.55
      const dx = bubble.x + Math.cos(d.angle) * dist
      const dy = bubble.y + Math.sin(d.angle) * dist + easeOut * 14
      const dotRadius = Math.max(0.3, d.size * (1 - p * 0.65))

      ctx.beginPath()
      ctx.arc(dx, dy, dotRadius, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(255, 255, 255, ${(0.88 * fade).toFixed(3)})`
      ctx.fill()
      ctx.strokeStyle = `rgba(${bubble.tintRgb}, ${(0.55 * fade).toFixed(3)})`
      ctx.lineWidth = 0.75
      ctx.stroke()
    }
    ctx.restore()
    return
  }

  const { x, y, r, tintRgb, alpha } = bubble
  const pulse = 1 + Math.sin(timeSec * 2.1 + bubble.phase) * 0.018
  const rx = r * pulse
  const ry = r * (2 - pulse)

  ctx.save()
  ctx.translate(x, y)
  ctx.scale(rx / r, ry / r)

  // 1. Translucent refractive glass interior with off-center specular core
  const bodyGrad = ctx.createRadialGradient(-r * 0.34, -r * 0.36, r * 0.06, 0, 0, r)
  if (isLight) {
    bodyGrad.addColorStop(0, `rgba(255, 255, 255, ${(0.72 * alpha).toFixed(3)})`)
    bodyGrad.addColorStop(0.28, `rgba(255, 255, 255, ${(0.22 * alpha).toFixed(3)})`)
    bodyGrad.addColorStop(0.72, `rgba(${tintRgb}, ${(0.08 * alpha).toFixed(3)})`)
    bodyGrad.addColorStop(1, `rgba(${tintRgb}, ${(0.26 * alpha).toFixed(3)})`)
  } else {
    bodyGrad.addColorStop(0, `rgba(255, 255, 255, ${(0.48 * alpha).toFixed(3)})`)
    bodyGrad.addColorStop(0.32, `rgba(255, 255, 255, ${(0.1 * alpha).toFixed(3)})`)
    bodyGrad.addColorStop(0.76, `rgba(${tintRgb}, ${(0.1 * alpha).toFixed(3)})`)
    bodyGrad.addColorStop(1, `rgba(${tintRgb}, ${(0.3 * alpha).toFixed(3)})`)
  }

  ctx.beginPath()
  ctx.arc(0, 0, r, 0, Math.PI * 2)
  ctx.fillStyle = bodyGrad
  ctx.fill()

  // 2. Crisp glass Fresnel outer rim
  const rimGrad = ctx.createLinearGradient(-r, -r, r, r)
  if (isLight) {
    rimGrad.addColorStop(0, `rgba(255, 255, 255, ${(0.95 * alpha).toFixed(3)})`)
    rimGrad.addColorStop(0.45, `rgba(${tintRgb}, ${(0.36 * alpha).toFixed(3)})`)
    rimGrad.addColorStop(0.82, `rgba(17, 19, 21, ${(0.16 * alpha).toFixed(3)})`)
    rimGrad.addColorStop(1, `rgba(255, 255, 255, ${(0.75 * alpha).toFixed(3)})`)
  } else {
    rimGrad.addColorStop(0, `rgba(255, 255, 255, ${(0.85 * alpha).toFixed(3)})`)
    rimGrad.addColorStop(0.5, `rgba(${tintRgb}, ${(0.42 * alpha).toFixed(3)})`)
    rimGrad.addColorStop(1, `rgba(255, 255, 255, ${(0.6 * alpha).toFixed(3)})`)
  }
  ctx.strokeStyle = rimGrad
  ctx.lineWidth = 1.25
  ctx.stroke()

  // 3. Soft inner caustic bounce along bottom-right arc
  ctx.beginPath()
  ctx.arc(0, 0, r * 0.84, Math.PI * 0.08, Math.PI * 0.45)
  ctx.strokeStyle = `rgba(${tintRgb}, ${(0.45 * alpha).toFixed(3)})`
  ctx.lineWidth = Math.max(1.2, r * 0.075)
  ctx.lineCap = "round"
  ctx.stroke()

  // 4. Glossy top-left glass specular reflection arc + pinpoint glint
  ctx.save()
  ctx.rotate(-Math.PI / 4)
  ctx.beginPath()
  ctx.ellipse(0, -r * 0.56, r * 0.34, r * 0.13, 0, 0, Math.PI * 2)
  ctx.fillStyle = `rgba(255, 255, 255, ${(0.82 * alpha).toFixed(3)})`
  ctx.fill()
  ctx.restore()

  ctx.beginPath()
  ctx.arc(-r * 0.46, -r * 0.18, Math.max(1.1, r * 0.065), 0, Math.PI * 2)
  ctx.fillStyle = `rgba(255, 255, 255, ${(0.72 * alpha).toFixed(3)})`
  ctx.fill()

  ctx.restore()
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
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const accentLayerRef = useRef<HTMLDivElement>(null)
  const pendulumArmRef = useRef<HTMLDivElement>(null)
  const isHeroLightRef = useRef(isHeroLight)
  isHeroLightRef.current = isHeroLight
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
    const canvas = canvasRef.current
    if (!section) return

    const targetBubbleCount = () => (geomRef.current.w < 640 ? 11 : 18)
    const bubbles: GlassBubble[] = []
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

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

      if (canvas) {
        dpr = Math.min(window.devicePixelRatio || 1, 2)
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
      }

      if (bubbles.length === 0) {
        const count = w < 640 ? 11 : 18
        for (let i = 0; i < count; i++) {
          bubbles.push(createGlassBubble(w, h, false))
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

      // Glossy glass bubbles physics + exact collision against rope and hanging logo box
      const ctx = canvas?.getContext("2d")
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.clearRect(0, 0, w, h)

        const sinT = Math.sin(theta)
        const cosT = Math.cos(theta)
        const halfBox = w < 640 ? 32 : 40
        const boxDropEnd = ropeLen + (w < 640 ? 72 : 88)
        const timeSec = now / 1000
        const desiredCount = targetBubbleCount()

        while (!prefersReducedMotion && bubbles.length < desiredCount) {
          bubbles.push(createGlassBubble(w, h, true))
        }

        for (let i = bubbles.length - 1; i >= 0; i--) {
          const b = bubbles[i]

          if (b.popping) {
            b.popProgress += dt / 0.34
            b.x += b.vx * dt
            b.y += b.vy * dt
            b.vx *= 0.94
            b.vy *= 0.94
            if (b.popProgress >= 1) {
              bubbles.splice(i, 1)
              continue
            }
            drawGlassBubble(ctx, b, isHeroLightRef.current, timeSec)
            continue
          }

          if (!prefersReducedMotion) {
            b.y += b.vy * dt
            b.x +=
              (b.vx + Math.sin(timeSec * b.swayFreq + b.phase) * b.swayAmp) * dt
          }

          // Recycle smoothly once floated past the top edge
          if (b.y < -b.r - 20) {
            bubbles.splice(i, 1)
            continue
          }

          // Project bubble center into pendulum arm local frame:
          // along = distance down the arm from pivot, perp = signed lateral offset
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
            // Carry slight horizontal momentum from the swinging rope/logo strike
            b.vx = Math.max(-140, Math.min(140, omega * along * 0.14))
            b.vy *= 0.45
          }

          drawGlassBubble(ctx, b, isHeroLightRef.current, timeSec)
        }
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

      {/* ==================== GLOSSY GLASS BUBBLES OVERLAY ==================== */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      />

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
