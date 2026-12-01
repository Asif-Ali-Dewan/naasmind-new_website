import { useRef } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "motion/react"
import { ArrowUpRight, Asterisk, Sparkles } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"
import { NumberTicker } from "@/components/ui/number-ticker"
import { useThemeColors } from "@/context/ThemeColorContext"

const STORY_WORDS =
  "For over a decade, Naasmind has focused on solving real problems with thoughtful engineering, clean design, and products that scale with your ambitions.".split(
    " "
  )

function Word({
  word,
  progress,
  range,
}: {
  word: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.3, 1])
  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block text-[#111315]">
      {word}
    </motion.span>
  )
}

export function ScrollRevealStory() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { colors } = useThemeColors()
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  })

  return (
    <section
      ref={containerRef}
      data-cursor-color="#111315"
      className="py-24 transition-colors duration-300 md:py-36"
      style={{ backgroundColor: colors.story }}
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <p className="text-3xl leading-[1.24] font-semibold tracking-tight md:text-5xl">
          {STORY_WORDS.map((word, i) => {
            const start = i / STORY_WORDS.length
            const end = start + 1 / STORY_WORDS.length
            return (
              <span key={i} className="inline-flex items-center">
                <Word word={word} progress={scrollYProgress} range={[start, end]} />
                {i === 6 && (
                  <span className="mr-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#111315] text-white">
                    <Asterisk className="h-4 w-4" />
                  </span>
                )}
                {i === 14 && (
                  <span className="mr-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#F43F5E]">
                    <Sparkles className="h-4 w-4" />
                  </span>
                )}
              </span>
            )
          })}
        </p>

        <BlurFade delay={0.12} className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-black/15 pt-10">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-[#111315] px-6 py-3.5 text-sm font-semibold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.96]"
          >
            <span>About us</span>
            <ArrowUpRight className="h-4 w-4 text-[#00EA6A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <div className="flex flex-wrap gap-10">
            <div>
              <div className="text-3xl font-bold text-[#111315]">
                <NumberTicker value={60} />+
              </div>
              <div className="text-xs font-semibold text-[#111315]/75">Projects</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#111315]">
                <NumberTicker value={15} />+
              </div>
              <div className="text-xs font-semibold text-[#111315]/75">Countries</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#111315]">
                <NumberTicker value={98} />%
              </div>
              <div className="text-xs font-semibold text-[#111315]/75">Retention</div>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
