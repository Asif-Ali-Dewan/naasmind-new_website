import { type RefObject, useCallback, useEffect, useRef, useState } from "react"
import { motion, type MotionValue, useScroll, useTransform } from "motion/react"
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"
import { AtmosphericClouds } from "@/components/ui/atmospheric-clouds"
import { FooterCastles } from "@/components/ui/footer-castles"
import { useThemeColors } from "@/context/ThemeColorContext"

const DESKTOP_POINTER_QUERY = "(any-hover: hover) and (any-pointer: fine)"
const LENS_SIZE = 152
const LENS_RADIUS = LENS_SIZE / 2
const MAGNIFY_ZOOM = 2.45

const FOOTER_COLUMNS = [
  {
    heading: "Products",
    links: [
      { label: "UltraWash", href: "#flagship" },
      { label: "FinTrust", href: "#flagship" },
      { label: "FitHome", href: "#flagship" },
      { label: "EV Charge", href: "#flagship" },
      { label: "BahonX", href: "#projects" },
      { label: "TravelMate", href: "#projects" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Mobile App Development", href: "#bento" },
      { label: "UI/UX & Product Design", href: "#bento" },
      { label: "Motion & 3D Modeling", href: "#bento" },
      { label: "Web & SaaS Platforms", href: "#projects" },
      { label: "WordPress Ecosystems", href: "#projects" },
      { label: "Digital Growth", href: "#impact" },
    ],
  },
  {
    heading: "Studio",
    links: [
      { label: "Key Brands", href: "#flagship" },
      { label: "Selected Work", href: "#projects" },
      { label: "How We Work", href: "#bento" },
      { label: "Global Culture", href: "#culture" },
      { label: "Client Voices", href: "#impact" },
      { label: "Career", href: "#career" },
      { label: "Policy", href: "#policy" },
      { label: "naasmind.com", href: "https://www.naasmind.com/", external: true },
    ],
  },
]

const LETTERS = "NAASMIND".split("")

interface FooterBodyProps {
  uidPrefix: string
  wordmarkRef?: RefObject<HTMLDivElement | null>
  wordmarkY: MotionValue<number>
  wordmarkOpacity: MotionValue<number>
  isClone?: boolean
}

function FooterBody({
  uidPrefix,
  wordmarkRef,
  wordmarkY,
  wordmarkOpacity,
  isClone = false,
}: FooterBodyProps) {
  const ctaContent = (
    <div className="flex flex-col justify-between gap-10 pb-16 md:flex-row md:items-end">
      <div>
        <span className="inline-block rounded-full bg-[#0B1215] px-4 py-1.5 text-xs font-semibold text-[#38BDF8]">
                Start a project
              </span>
              <h2 className="mt-5 text-5xl leading-[1.02] font-semibold tracking-tight text-[#0B1215] md:text-7xl">
                Let&apos;s build
                <br />
                what&apos;s next.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#0B1215]/80">
                Tell us what you&apos;re building. Our engineering, design, and 3D motion teams
                in Dhaka and Tokyo are ready to ship.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="mailto:info@naasmind.com"
                data-cursor="Email Us"
                className="group inline-flex h-14 items-center gap-2.5 rounded-full bg-[#0B1215] pl-7 pr-6 text-sm font-semibold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.96]"
              >
                <Mail className="h-4 w-4 text-[#38BDF8]" />
                <span>info@naasmind.com</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="tel:+8801772337656"
                className="inline-flex h-14 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#0B1215] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.96]"
              >
                <Phone className="h-4 w-4" />
                <span>+880 1772 337656</span>
              </a>
            </div>
          </div>
  )

  return (
    <>
      <div className="mx-auto max-w-7xl px-6 pt-28 pb-10 lg:px-10">
        {/* Top Heroic CTA Band */}
        {isClone ? ctaContent : <BlurFade>{ctaContent}</BlurFade>}

        {/* Multi-Column Directory & Global Studios */}
        <div className="grid grid-cols-1 gap-12 border-t border-black/15 py-16 md:grid-cols-12">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <div className="mb-5 font-mono text-xs font-semibold tracking-wider text-[#0B1215]/70 uppercase">
                  {col.heading}
                </div>
                <ul className="space-y-3 text-sm font-medium">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noreferrer" : undefined}
                        className="text-[#0B1215]/90 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Studio Locations */}
          <div className="space-y-6 md:col-span-5">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#0B1215]/70 uppercase">
              Global Studios
            </div>

            <div className="rounded-2xl bg-white/25 p-5 backdrop-blur-xs">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1215]" />
                <div>
                  <div className="text-sm font-semibold text-[#0B1215]">Dhaka Studio</div>
                  <div className="mt-1 text-xs leading-relaxed text-[#0B1215]/85">
                    7th Floor, Flat 7/A (South), 1281 Begum Rokeya Avenue, Mirpur, Dhaka,
                    Bangladesh
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/25 p-5 backdrop-blur-xs">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1215]" />
                <div>
                  <div className="text-sm font-semibold text-[#0B1215]">Japan Studio</div>
                  <div className="mt-1 text-xs leading-relaxed text-[#0B1215]/85">
                    11-2-905 Hikonari Sanchomu, Misato-shi, Saitama, Japan
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Social Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-black/15 py-8 text-xs font-medium text-[#0B1215]/80 sm:flex-row">
          <span>
            © {new Date().getFullYear()} Naasmind Limited. Connecting Tech &amp; People.
          </span>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://www.naasmind.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              Website
            </a>
            <a href="mailto:info@naasmind.com" className="hover:text-white">
              Email
            </a>
            <a href="#career" className="hover:text-white">
              Career
            </a>
            <a href="#policy" className="hover:text-white">
              Policy
            </a>
            <a href="#flagship" className="hover:text-white">
              Work
            </a>
            <a href="#" className="hover:text-white">
              Back to top
            </a>
          </div>
        </div>
      </div>

      {/* Giant Top-Colored, Bottom-Faded Floating Wordmark + Clouds + Miniature Castles */}
      <div ref={wordmarkRef} className="relative w-full pt-12 pb-2 select-none">
        <AtmosphericClouds uidPrefix={uidPrefix} />
        <FooterCastles uidPrefix={uidPrefix} />
        <div className="mx-auto w-full max-w-[1440px] px-4">
          <motion.div
            style={{ y: wordmarkY, opacity: wordmarkOpacity }}
            className="relative z-10 flex w-full items-end justify-center overflow-visible"
          >
            <div className="flex w-full justify-between">
              {LETTERS.map((letter, idx) => (
                <motion.span
                  key={idx}
                  initial={isClone ? false : { y: 60, opacity: 0 }}
                  whileInView={isClone ? undefined : { y: 0, opacity: 1 }}
                  viewport={isClone ? undefined : { once: true, margin: "-20px" }}
                  animate={{
                    y: [0, -14, 0],
                  }}
                  transition={{
                    y: {
                      duration: 3.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.16,
                    },
                    opacity: {
                      duration: 0.6,
                      delay: idx * 0.045,
                    },
                  }}
                  whileHover={isClone ? undefined : { y: -22, scale: 1.04 }}
                  className="inline-block text-[15.5vw] leading-[0.82] font-bold tracking-[-0.06em] lg:text-[185px]"
                  style={{
                    backgroundImage:
                      "linear-gradient(to bottom, #0B1215 0%, rgba(11,18,21,0.58) 52%, rgba(56,189,248,0) 96%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    filter: "drop-shadow(0px -6px 18px rgba(11,18,21,0.12))",
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  )
}

export function FooterSection() {
  const footerRef = useRef<HTMLElement>(null)
  const wordmarkRef = useRef<HTMLDivElement>(null)
  const lensRef = useRef<HTMLDivElement>(null)
  const mirrorRef = useRef<HTMLDivElement>(null)
  const pointerClientRef = useRef<{ x: number; y: number } | null>(null)
  const rafRef = useRef(0)

  const [isFinePointer, setIsFinePointer] = useState(false)
  const [isLensActive, setIsLensActive] = useState(false)
  const [hoveredCastle, setHoveredCastle] = useState<"17th-century" | "animated" | null>(null)

  const { colors } = useThemeColors()
  const { scrollYProgress } = useScroll({
    target: wordmarkRef,
    offset: ["start end", "end end"],
  })
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [48, 0])
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.7], [0.25, 1])

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_POINTER_QUERY)
    const update = () => {
      setIsFinePointer(mq.matches)
      if (!mq.matches) setIsLensActive(false)
    }
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  const syncLensTransform = useCallback(() => {
    rafRef.current = 0
    const footer = footerRef.current
    const lens = lensRef.current
    const mirror = mirrorRef.current
    const pt = pointerClientRef.current
    if (!footer || !lens || !mirror || !pt) return

    const rect = footer.getBoundingClientRect()
    const x = pt.x - rect.left
    const y = pt.y - rect.top

    lens.style.transform = `translate3d(${(x - LENS_RADIUS).toFixed(2)}px, ${(y - LENS_RADIUS).toFixed(2)}px, 0)`
    mirror.style.width = `${rect.width.toFixed(1)}px`
    mirror.style.transform = `translate3d(${(LENS_RADIUS - x * MAGNIFY_ZOOM).toFixed(2)}px, ${(LENS_RADIUS - y * MAGNIFY_ZOOM).toFixed(2)}px, 0) scale(${MAGNIFY_ZOOM})`
  }, [])

  const scheduleSync = useCallback(() => {
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(syncLensTransform)
    }
  }, [syncLensTransform])

  useEffect(() => {
    if (!isFinePointer || !isLensActive) return
    const onScroll = () => scheduleSync()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [isFinePointer, isLensActive, scheduleSync])

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!isFinePointer || e.pointerType === "touch") return
    pointerClientRef.current = { x: e.clientX, y: e.clientY }
    if (!isLensActive) setIsLensActive(true)

    const target = e.target as HTMLElement | null
    const castleEl = target?.closest("[data-castle]") as HTMLElement | null
    const nextCastle = (castleEl?.getAttribute("data-castle") as "17th-century" | "animated" | null) ?? null
    setHoveredCastle((prev) => (prev === nextCastle ? prev : nextCastle))

    scheduleSync()
  }

  const handlePointerLeave = () => {
    setIsLensActive(false)
    setHoveredCastle(null)
    pointerClientRef.current = null
  }

  return (
    <footer
      ref={footerRef}
      id="contact"
      data-custom-cursor-zone="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative w-full overflow-hidden text-[#0B1215] transition-colors duration-300 ${
        isFinePointer ? "cursor-none [&_a]:cursor-none [&_button]:cursor-none" : ""
      }`}
      style={{ backgroundColor: colors.footer }}
    >
      <FooterBody
        uidPrefix="main"
        wordmarkRef={wordmarkRef}
        wordmarkY={wordmarkY}
        wordmarkOpacity={wordmarkOpacity}
      />

      {/* Footer-Only iPhone Liquid Glass Optical Magnifier Cursor (2.45x Real Zoom) */}
      {isFinePointer && (
        <div
          ref={lensRef}
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 left-0 z-50 transition-opacity duration-200 ${
            isLensActive ? "opacity-100" : "opacity-0"
          }`}
          style={{
            width: `${LENS_SIZE}px`,
            height: `${LENS_SIZE}px`,
          }}
        >
          {/* Scaled Liquid Glass Loupe Body */}
          <div
            className={`relative h-full w-full rounded-full transition-transform duration-200 ease-out ${
              hoveredCastle ? "scale-110" : "scale-100"
            }`}
            style={{
              boxShadow:
                "0 24px 52px -12px rgba(11, 18, 21, 0.42), 0 6px 18px rgba(11, 18, 21, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.55)",
            }}
          >
            {/* Crystal-Clear Magnified Optical Interior */}
            <div
              className="relative h-full w-full overflow-hidden rounded-full"
              style={{ backgroundColor: colors.footer }}
            >
              <div
                ref={mirrorRef}
                className="pointer-events-none absolute top-0 left-0 origin-top-left select-none"
                style={{ willChange: "transform" }}
              >
                <FooterBody
                  uidPrefix="zoom"
                  wordmarkY={wordmarkY}
                  wordmarkOpacity={wordmarkOpacity}
                  isClone
                />
              </div>

              {/* Liquid Glass Curved Specular Reflection & Prismatic Rim Refraction */}
              <div
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(125% 115% at 24% 18%, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0.14) 28%, rgba(255,255,255,0) 56%), linear-gradient(320deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 34%)",
                  boxShadow:
                    "inset 0 2px 5px rgba(255,255,255,0.92), inset 0 -3px 8px rgba(15,23,42,0.24), inset 0 0 0 2px rgba(255,255,255,0.58)",
                }}
              />
            </div>

            {/* Frosted Glass Bezel Ring */}
            <div
              className="pointer-events-none absolute -inset-[3px] rounded-full border border-white/60 backdrop-blur-[1.5px]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.06) 45%, rgba(148,163,184,0.18) 100%)",
                WebkitMask:
                  "radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))",
                mask: "radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))",
              }}
            />

            {/* Liquid Glass Loupe Handle at Bottom-Right */}
            <div
              className="pointer-events-none absolute -right-4 -bottom-4 h-4 w-9 origin-left rotate-45 rounded-full border border-white/75 backdrop-blur-md"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(226,232,240,0.42) 55%, rgba(148,163,184,0.48) 100%)",
                boxShadow: "0 8px 18px rgba(11, 18, 21, 0.28), inset 0 1px 1px rgba(255,255,255,0.9)",
              }}
            />

            {/* Micro Discovery Pill Badge on Castle Hover */}
            {hoveredCastle && (
              <div
                className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-full border border-white/65 px-3 py-1 font-mono text-[10px] font-semibold whitespace-nowrap text-[#0B1215] backdrop-blur-md"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0.52) 100%)",
                  boxShadow: "0 6px 16px rgba(11, 18, 21, 0.16), inset 0 1px 1px rgba(255,255,255,0.9)",
                }}
              >
                {hoveredCastle === "17th-century"
                  ? "17th C. Château · 2.45×"
                  : "Storybook Sky Castle · 2.45×"}
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  )
}
