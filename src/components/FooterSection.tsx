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
      { label: "Our Teams", href: "#team" },
      { label: "How We Work", href: "#bento" },
      { label: "Client Voices", href: "#impact" },
      { label: "Career", href: "#career" },
      { label: "Policy", href: "#policy" },
    ],
  },
]

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/naasmind",
    iconPath:
      "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/naasmind",
    iconPath:
      "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/naasmind",
    iconPath:
      "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
  },
  {
    label: "X",
    href: "https://x.com/naasmind",
    iconPath:
      "M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.89-6.4L6.47 22H3.36l7.24-8.28L2.8 2h6.4l4.42 5.84L18.9 2zm-1.1 18h1.73L8.27 3.9H6.42L17.8 20z",
  },
  {
    label: "Dribbble",
    href: "https://dribbble.com/naasmind",
    iconPath:
      "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.6 4.6a8.2 8.2 0 0 1 1.6 4.9c-1.8-.3-3.9-.3-6.1.1a24 24 0 0 0-1.1-2.5c2.2-.9 4.2-1.7 5.6-2.5zM12 3.8c1.9 0 3.7.7 5.1 1.8-1.3.7-3.1 1.5-5.1 2.2A36 36 0 0 0 9.6 4c.8-.1 1.6-.2 2.4-.2zM7.6 5.1A34 34 0 0 1 10 9c-2.6.7-5.1.8-6.2.8A8.2 8.2 0 0 1 7.6 5.1zM3.8 12v-.3c1.2 0 4.1-.1 7-.9.4.8.7 1.5 1 2.3-3.1.9-5.6 3.1-6.9 4.9A8.1 8.1 0 0 1 3.8 12zm8.2 8.2a8.2 8.2 0 0 1-5.1-1.8c1.1-1.6 3.4-3.6 6.4-4.4a28 28 0 0 1 1.6 5.6c-.9.4-1.9.6-2.9.6zm4.6-1.4a30 30 0 0 0-1.5-5.3c2-.3 3.8-.2 5.2.1a8.2 8.2 0 0 1-3.7 5.2z",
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
          <div className="flex flex-wrap items-center gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/30 px-3.5 py-1.5 text-xs font-semibold text-[#0B1215] backdrop-blur-xs transition-all duration-150 hover:bg-[#0B1215] hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
                  <path d={social.iconPath} />
                </svg>
                <span>{social.label}</span>
              </a>
            ))}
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
