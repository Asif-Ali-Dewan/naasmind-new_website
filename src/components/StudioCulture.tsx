import { motion } from "motion/react"
import { ArrowUpRight, Globe2, Layers, Sparkles, Users } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"
import { NumberTicker } from "@/components/ui/number-ticker"
import { useThemeColors } from "@/context/ThemeColorContext"

export function StudioCulture() {
  const { colors } = useThemeColors()
  return (
    <section
      id="culture"
      className="py-24 transition-colors duration-300 md:py-32"
      style={{ backgroundColor: colors.culture }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Ollyo ref_3 Photo-Backed Checkerboard Stats Bento */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <BlurFade className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl bg-[#111315] p-8 text-white lg:col-span-6">
            <img
              src="/images/studio-culture.jpg"
              alt="Naasmind Studio"
              className="absolute inset-0 h-full w-full object-cover opacity-55"
            />
            <div className="relative z-10 max-w-sm">
              <h2 className="text-4xl leading-[1.05] font-bold tracking-tight md:text-5xl">
                We&apos;ve Been Around for a While
              </h2>
            </div>
            <p className="relative z-10 max-w-sm text-sm leading-relaxed text-white/85">
              Every number tells a story of growth, collaboration, and products that shape digital
              experiences worldwide.
            </p>
          </BlurFade>

          {/* Checkerboard Stat Tiles */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <BlurFade delay={0.06} className="h-full">
            <motion.div
              whileHover={{ y: -4 }}
              className="flex h-full flex-col justify-between rounded-3xl bg-[#146EF5] p-6 text-white"
            >
              <Users className="h-6 w-6" />
              <div>
                <div className="text-4xl font-bold tracking-tight md:text-5xl">
                  <NumberTicker value={60} />+
                </div>
                <div className="mt-1 text-xs font-semibold text-white/85">Products Shipped</div>
              </div>
            </motion.div>
            </BlurFade>

            <BlurFade delay={0.12} className="h-full">
            <motion.div
              whileHover={{ y: -4 }}
              className="surface-card flex h-full flex-col justify-between rounded-3xl bg-white p-6 text-[#111315]"
            >
              <Sparkles className="h-6 w-6 text-[#14161A]" />
              <div>
                <div className="text-4xl font-bold tracking-tight md:text-5xl">
                  <NumberTicker value={15} />+
                </div>
                <div className="mt-1 text-xs font-medium text-[#525860]">Countries Reached</div>
              </div>
            </motion.div>
            </BlurFade>

            <BlurFade delay={0.18} className="h-full">
            <motion.div
              whileHover={{ y: -4 }}
              className="surface-card flex h-full flex-col justify-between rounded-3xl bg-white p-6 text-[#111315]"
            >
              <Globe2 className="h-6 w-6 text-[#146EF5]" />
              <div>
                <div className="text-4xl font-bold tracking-tight md:text-5xl">
                  <NumberTicker value={98} />%
                </div>
                <div className="mt-1 text-xs font-medium text-[#525860]">Client Retention</div>
              </div>
            </motion.div>
            </BlurFade>

            <BlurFade delay={0.24} className="h-full">
            <motion.div
              whileHover={{ y: -4 }}
              className="flex h-full flex-col justify-between rounded-3xl bg-[#14161A] p-6 text-white"
            >
              <Layers className="h-6 w-6 text-[#146EF5]" />
              <div>
                <div className="text-4xl font-bold tracking-tight md:text-5xl">
                  <NumberTicker value={100} />%
                </div>
                <div className="mt-1 text-xs font-semibold text-white/80">Dhaka Studio &amp; Remote</div>
              </div>
            </motion.div>
            </BlurFade>
          </div>
        </div>

        {/* Ollyo ref_3 Monumental "every day, for years." Band */}
        <BlurFade delay={0.1} className="mt-20 rounded-3xl bg-white p-8 text-center md:p-14">
          <h3 className="text-4xl font-bold tracking-[-0.04em] text-[#111315] md:text-6xl">
            every day, for years.
          </h3>
          <p className="mx-auto mt-4 max-w-md text-sm text-[#525860]">
            We don&apos;t build tools to impress. We build tools to perform. Reliable software
            creates value quietly.
          </p>
          <a
            href="#contact"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#111315] px-6 py-3 text-xs font-semibold text-white transition-transform duration-150 hover:bg-[#047857] active:scale-[0.96]"
          >
            <span>Join or partner with us</span>
            <ArrowUpRight className="h-4 w-4 text-[#00EA6A]" />
          </a>
        </BlurFade>
      </div>
    </section>
  )
}
