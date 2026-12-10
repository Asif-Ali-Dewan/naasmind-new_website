import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"
import { AtmosphericClouds } from "@/components/ui/atmospheric-clouds"
import { useThemeColors } from "@/context/ThemeColorContext"
import { useContactSettings } from "@/hooks/useContactSettings"
import { useSupabaseTable } from "@/hooks/useSupabaseTable"

const DEFAULT_PRODUCT_LINKS = [
  { label: "UltraWash", href: "#projects" },
  { label: "EV Charging Station", href: "#projects" },
  { label: "MindBloom", href: "#projects" },
  { label: "FitHome", href: "#projects" },
  { label: "Fintrack", href: "#projects" },
  { label: "NPDF PDF", href: "#projects" },
  { label: "Tasbeeh Go", href: "#projects" },
  { label: "Volume Booster", href: "#projects" },
]

interface FooterProductRow {
  slug: string
  title: string
  details_url?: string | null
}

function mapFooterProductRow(row: FooterProductRow): { label: string; href: string } {
  const url = row.details_url?.trim()
  return {
    label: row.title,
    href: url || "#projects",
  }
}

const FOOTER_COLUMNS = [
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

interface SocialLinkItem {
  id: string
  label: string
  href: string
  iconPath: string
}

interface SocialLinkRow {
  id: string
  slug: string
  label: string
  href: string
  icon_key: string | null
  icon_path: string | null
}

const SOCIAL_ICON_PATHS: Record<string, string> = {
  linkedin:
    "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  instagram:
    "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  facebook: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
  x: "M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.89-6.4L6.47 22H3.36l7.24-8.28L2.8 2h6.4l4.42 5.84L18.9 2zm-1.1 18h1.73L8.27 3.9H6.42L17.8 20z",
  dribbble:
    "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.6 4.6a8.2 8.2 0 0 1 1.6 4.9c-1.8-.3-3.9-.3-6.1.1a24 24 0 0 0-1.1-2.5c2.2-.9 4.2-1.7 5.6-2.5zM12 3.8c1.9 0 3.7.7 5.1 1.8-1.3.7-3.1 1.5-5.1 2.2A36 36 0 0 0 9.6 4c.8-.1 1.6-.2 2.4-.2zM7.6 5.1A34 34 0 0 1 10 9c-2.6.7-5.1.8-6.2.8A8.2 8.2 0 0 1 7.6 5.1zM3.8 12v-.3c1.2 0 4.1-.1 7-.9.4.8.7 1.5 1 2.3-3.1.9-5.6 3.1-6.9 4.9A8.1 8.1 0 0 1 3.8 12zm8.2 8.2a8.2 8.2 0 0 1-5.1-1.8c1.1-1.6 3.4-3.6 6.4-4.4a28 28 0 0 1 1.6 5.6c-.9.4-1.9.6-2.9.6zm4.6-1.4a30 30 0 0 0-1.5-5.3c2-.3 3.8-.2 5.2.1a8.2 8.2 0 0 1-3.7 5.2z",
  youtube:
    "M21.8 8.001a2.75 2.75 0 0 0-1.94-1.94C18.14 5.6 12 5.6 12 5.6s-6.14 0-7.86.46A2.75 2.75 0 0 0 2.2 8a28.8 28.8 0 0 0-.45 4c0 1.38.15 2.75.45 4a2.75 2.75 0 0 0 1.94 1.94c1.72.46 7.86.46 7.86.46s6.14 0 7.86-.46A2.75 2.75 0 0 0 21.8 16c.3-1.25.45-2.62.45-4 0-1.38-.15-2.75-.45-4zM10 15V9l5.2 3L10 15z",
  github:
    "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.84c.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z",
  behance:
    "M9.4 11.4c.9-.5 1.4-1.3 1.4-2.3 0-1.9-1.4-2.8-3.7-2.8H2v11.4h5.3c2.5 0 4-1.2 4-3.3 0-1.5-.7-2.6-1.9-3zm-5-3.2h2.3c1 0 1.6.4 1.6 1.2s-.6 1.2-1.6 1.2H4.4V8.2zm2.5 7.5H4.4v-2.9h2.5c1.1 0 1.8.5 1.8 1.4 0 1-.7 1.5-1.8 1.5zM15.4 7.3h4.8v1.3h-4.8V7.3zm2.4 2.1c-2.6 0-4.3 1.8-4.3 4.3 0 2.6 1.6 4.2 4.3 4.2 1.9 0 3.3-.9 3.9-2.5h-2.1c-.3.5-.9.9-1.7.9-1.1 0-1.9-.6-2-1.8h6c.1-3-1.4-5.1-4.1-5.1zm-1.9 3.4c.2-1 .9-1.6 1.9-1.6s1.7.6 1.8 1.6h-3.7z",
  tiktok:
    "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.98a8.18 8.18 0 0 0 4.76 1.52V7.05a4.84 4.84 0 0 1-1-.36z",
  globe:
    "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.93 6h-3.17a14.6 14.6 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.93 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.82 2h3.17c.34 1.25.81 2.45 1.38 3.56A8.03 8.03 0 0 1 5.08 16zm3.17-8H5.08a8.03 8.03 0 0 1 4.55-3.56A14.6 14.6 0 0 0 8.25 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm.03 5.56c.57-1.11 1.04-2.31 1.38-3.56h3.17a8.03 8.03 0 0 1-4.55 3.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z",
}

const DEFAULT_SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/naasmindhq/",
    iconPath: SOCIAL_ICON_PATHS.linkedin,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/naasmind?lqvp=enNoaTZvNnE1MmNw",
    iconPath: SOCIAL_ICON_PATHS.instagram,
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/share/1DnEfHRDcx/",
    iconPath: SOCIAL_ICON_PATHS.facebook,
  },
  {
    id: "x",
    label: "X",
    href: "https://x.com/naasmind",
    iconPath: SOCIAL_ICON_PATHS.x,
  },
  {
    id: "dribbble",
    label: "Dribbble",
    href: "https://dribbble.com/naasmind-ltd",
    iconPath: SOCIAL_ICON_PATHS.dribbble,
  },
]

function mapSocialLinkRow(row: SocialLinkRow): SocialLinkItem {
  const key = (row.icon_key || row.slug || "").trim().toLowerCase()
  const resolvedPath =
    row.icon_path?.trim() || SOCIAL_ICON_PATHS[key] || SOCIAL_ICON_PATHS.globe
  return {
    id: row.slug || row.id,
    label: row.label,
    href: row.href,
    iconPath: resolvedPath,
  }
}

const LETTERS = "NAASMIND".split("")

export function FooterSection() {
  const wordmarkRef = useRef<HTMLDivElement>(null)
  const { colors } = useThemeColors()
  const contact = useContactSettings()
  const { items: socialLinks } = useSupabaseTable<SocialLinkRow, SocialLinkItem>({
    table: "social_links",
    orderBy: "sort_order",
    filterColumn: "is_active",
    fallbackData: DEFAULT_SOCIAL_LINKS,
    mapRow: mapSocialLinkRow,
  })
  const { items: productLinks } = useSupabaseTable<
    FooterProductRow,
    { label: string; href: string }
  >({
    table: "selected_works",
    select: "slug, title, details_url",
    orderBy: "sort_order",
    filterColumn: "is_published",
    fallbackData: DEFAULT_PRODUCT_LINKS,
    mapRow: mapFooterProductRow,
  })
  const columns = [{ heading: "Products", links: productLinks }, ...FOOTER_COLUMNS]
  const { scrollYProgress } = useScroll({
    target: wordmarkRef,
    offset: ["start end", "end end"],
  })
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [48, 0])
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.7], [0.25, 1])

  return (
    <footer
      id="contact"
      className="w-full overflow-hidden border-t border-black/[0.06] text-[#0B1215] transition-colors duration-300"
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
                href={`mailto:${contact.email}`}
                data-cursor="Email Us"
                className="group inline-flex h-14 items-center gap-2.5 rounded-full bg-[#0B1215] pl-7 pr-6 text-sm font-semibold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.96]"
              >
                <Mail className="h-4 w-4 text-[#38BDF8]" />
                <span>{contact.email}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={`https://wa.me/${contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="WhatsApp"
                aria-label={`Message ${contact.phoneDisplay} on WhatsApp`}
                className="group inline-flex h-14 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#0B1215] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.96]"
              >
                <MessageCircle className="h-4 w-4 text-[#00D664]" />
                <span>{contact.phoneDisplay}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </BlurFade>

        {/* Multi-Column Directory & Global Studios */}
        <BlurFade delay={0.08} className="grid grid-cols-1 gap-12 border-t border-black/15 py-16 md:grid-cols-12">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {columns.map((col) => (
              <div key={col.heading}>
                <div className="mb-5 font-mono text-xs font-semibold tracking-wider text-[#0B1215]/70 uppercase">
                  {col.heading}
                </div>
                <ul className="space-y-3 text-sm font-medium">
                  {col.links.map((link) => {
                    const isExternal = /^https?:\/\//i.test(link.href)
                    return (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          {...(isExternal
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                          className="text-[#0B1215]/90 transition-colors hover:text-white"
                        >
                          {link.label}
                        </a>
                      </li>
                    )
                  })}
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
                  <div className="text-sm font-semibold text-[#0B1215]">{contact.officeTitle}</div>
                  <div className="mt-1 text-xs leading-relaxed text-[#0B1215]/85">
                    {contact.officeAddress}
                  </div>
                </div>
              </div>
            </div>

            {contact.secondaryOfficeTitle && contact.secondaryOfficeAddress && (
              <div className="rounded-2xl bg-white/25 p-5 backdrop-blur-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1215]" />
                  <div>
                    <div className="text-sm font-semibold text-[#0B1215]">
                      {contact.secondaryOfficeTitle}
                    </div>
                    <div className="mt-1 text-xs leading-relaxed text-[#0B1215]/85">
                      {contact.secondaryOfficeAddress}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </BlurFade>

        {/* Bottom Copyright & Social Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-black/15 py-8 text-xs font-medium text-[#0B1215]/80 sm:flex-row">
          <span>
            © {new Date().getFullYear()} Naasmind Limited. Connecting Tech &amp; People.
          </span>
          <div className="flex flex-wrap items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.id}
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
