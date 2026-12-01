import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"
import { AtmosphericClouds } from "@/components/ui/atmospheric-clouds"
import { useThemeColors } from "@/context/ThemeColorContext"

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

export function FooterSection() {
  const wordmarkRef = useRef<HTMLDivElement>(null)
  const { colors } = useThemeColors()
  const { scrollYProgress } = useScroll({
    target: wordmarkRef,
    offset: ["start end", "end end"],
  })
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [48, 0])
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.7], [0.25, 1])

  return (
    <footer
      id="contact"
      className="w-full overflow-hidden text-[#0B1215] transition-colors duration-300"
      style={{ backgroundColor: colors.footer }}
    >
      <div className="mx-auto max-w-7xl px-6 pt-28 pb-10 lg:px-10">
        {/* Top Heroic CTA Band */}
        <BlurFade>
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
                in Dhaka and remote hubs are ready to ship.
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
        </BlurFade>

        {/* Multi-Column Directory & Global Studios */}
        <BlurFade delay={0.08} className="grid grid-cols-1 gap-12 border-t border-black/15 py-16 md:grid-cols-12">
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
              Studio Location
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
                  <div className="text-sm font-semibold text-[#0B1215]">Global Remote Hub</div>
                  <div className="mt-1 text-xs leading-relaxed text-[#0B1215]/85">
                    Collaborating asynchronously across Asia, Europe, and North America
                  </div>
                </div>
              </div>
            </div>
          </div>
        </BlurFade>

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

      {/* Giant Top-Colored, Bottom-Faded Floating Animated Shadow Wordmark + Full-Width Clouds */}
      <div ref={wordmarkRef} className="relative w-full pt-12 pb-2 select-none">
        <AtmosphericClouds />
        <div className="mx-auto w-full max-w-[1440px] px-4">
          <motion.div
            style={{ y: wordmarkY, opacity: wordmarkOpacity }}
            className="relative z-10 flex w-full items-end justify-center overflow-visible"
          >
            <div className="flex w-full justify-between">
              {LETTERS.map((letter, idx) => (
                <motion.span
                  key={idx}
                  initial={{ y: 60, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, margin: "-20px" }}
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
                  whileHover={{ y: -22, scale: 1.04 }}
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
    </footer>
  )
}
