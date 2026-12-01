import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

import { BlurFade } from "@/components/ui/blur-fade";
import { isLightColor, useThemeColors } from "@/context/ThemeColorContext";

interface PillarCard {
  index: string;
  label: string;
  title: string;
  description: string;
  capability: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  border: string;
}

const PILLARS: PillarCard[] = [
  {
    index: "01",
    label: "Discipline",
    title: "Built to hold up in production.",
    description:
      "Clear visual hierarchy, measured motion timing, and clean engineering without unnecessary noise.",
    capability: "UI Design · Engineering",
    surface: "#F5EDE2",
    text: "#1D1815",
    muted: "#5E5148",
    accent: "#D85134",
    border: "#E6DACB",
  },
  {
    index: "02",
    label: "Perspective",
    title: "Designed around real human clarity.",
    description:
      "Every screen is shaped for fast comprehension across mobile, desktop, and interactive 3D moments.",
    capability: "Mobile & Web · Motion",
    surface: "#DE5436",
    text: "#FFF9F3",
    muted: "#FCE3D9",
    accent: "#F7C572",
    border: "#C94629",
  },
  {
    index: "03",
    label: "Growth",
    title: "Systems that evolve with your product.",
    description:
      "Modular components and dependable pipelines so your team can ship faster after launch.",
    capability: "Architecture · Scale",
    surface: "#1F1A17",
    text: "#F7F1E8",
    muted: "#B8ABA0",
    accent: "#E9A84C",
    border: "#2E2723",
  },
];

const STACK_ITEMS = ["Flutter", "React", "Next.js", "WordPress", "Motion & 3D"];

export function MotionCapabilities() {
  const { colors } = useThemeColors();
  const isLightBg = isLightColor(colors.motion);

  return (
    <section
      id="bento"
      style={{ backgroundColor: colors.motion }}
      className="relative px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Minimal Editorial Header */}
        <BlurFade inView>
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p
                className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ color: isLightBg ? "#C84B31" : "#F5B895" }}
              >
                What Value Means To Us
              </p>
              <h2
                className={`text-4xl font-semibold tracking-tight sm:text-5xl ${
                  isLightBg ? "text-[#1D1815]" : "text-white"
                }`}
              >
                Discipline,
                <br />
                Perspective, Growth.
              </h2>
            </div>

            <p
              className={`max-w-sm text-sm leading-relaxed sm:text-base ${
                isLightBg ? "text-[#5C5047]" : "text-white/75"
              }`}
            >
              Every interface we ship balances expressive motion with calm,
              predictable usability.
            </p>
          </div>
        </BlurFade>

        {/* Three Solid Warm Blocks */}
        <BlurFade delay={0.08} inView>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <motion.article
                key={pillar.index}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                style={{
                  backgroundColor: pillar.surface,
                  borderColor: pillar.border,
                  color: pillar.text,
                }}
                className="group flex min-h-[296px] flex-col justify-between rounded-2xl border p-7 sm:p-8"
              >
                <div>
                  <div className="mb-10 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: pillar.accent }}
                      />
                      <span
                        className="font-mono text-xs font-semibold uppercase tracking-[0.14em]"
                        style={{ color: pillar.muted }}
                      >
                        {pillar.index} / {pillar.label}
                      </span>
                    </div>

                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: pillar.muted }}
                    />
                  </div>

                  <h3 className="mb-3 text-2xl font-semibold leading-snug tracking-tight">
                    {pillar.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: pillar.muted }}
                  >
                    {pillar.description}
                  </p>
                </div>

                <div
                  className="mt-10 border-t pt-4 font-mono text-xs tracking-wide"
                  style={{
                    borderColor: pillar.border,
                    color: pillar.muted,
                  }}
                >
                  {pillar.capability}
                </div>
              </motion.article>
            ))}
          </div>
        </BlurFade>

        {/* Quiet Single-Line Stack Footer */}
        <BlurFade delay={0.14} inView>
          <div
            style={{
              backgroundColor: isLightBg ? "#FAF4EB" : "#1F1A17",
              borderColor: isLightBg ? "#E8DDD0" : "#2E2723",
              color: isLightBg ? "#1D1815" : "#F7F1E8",
            }}
            className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border px-7 py-5 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: "#DE5436" }}
              />
              <span className="text-sm font-medium">
                Full-Stack Product Pipeline
              </span>
              <span
                className="hidden font-mono text-xs sm:inline"
                style={{ color: isLightBg ? "#6E6055" : "#B8ABA0" }}
              >
                — 60fps Native Delivery
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {STACK_ITEMS.map((item) => (
                <span
                  key={item}
                  className="font-mono text-xs font-medium"
                  style={{ color: isLightBg ? "#5E5148" : "#C9BCB0" }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
