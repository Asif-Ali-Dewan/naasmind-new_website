import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import {
  ArrowLeft,
  Box,
  Briefcase,
  Building,
  Building2,
  Camera,
  Car,
  ChevronDown,
  Code2,
  Dumbbell,
  Gamepad2,
  HeartHandshake,
  HeartPulse,
  Landmark,
  Rocket,
  Scale,
  Shirt,
  ShoppingCart,
  Smartphone,
  Sprout,
  Truck,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react"
import { NAASMIND_PROJECTS, type ProjectItem } from "@/data/projects"
import { ProjectPreviewArt } from "@/components/ProjectPreviewArt"
import { BlurFade } from "@/components/ui/blur-fade"
import { MAGIC_MOVE_SPRING, MagicMoveProvider } from "@/components/ui/magic-move"
import { useThemeColors } from "@/context/ThemeColorContext"
import { useSupabaseTable } from "@/hooks/useSupabaseTable"

interface SelectedWorkRow {
  id: string
  slug: string
  index_label: string
  title: string
  category: string
  tagline: string
  year: string
  metric: string
  metric_label: string
  accent: string
  surface_tint: string
  stack: string[] | null
  deliverables: string[] | null
  preview_type: ProjectItem["previewType"]
  image_url: string | null
}

function mapSelectedWorkRow(row: SelectedWorkRow): ProjectItem {
  return {
    id: row.slug || row.id,
    index: row.index_label,
    title: row.title,
    category: row.category,
    tagline: row.tagline,
    year: row.year,
    metric: row.metric,
    metricLabel: row.metric_label,
    accent: row.accent,
    surfaceTint: row.surface_tint,
    stack: row.stack ?? [],
    deliverables: row.deliverables ?? [],
    previewType: row.preview_type || "laundry",
    imageUrl: row.image_url,
  }
}

function ProjectVisualStage({
  project,
  tall = false,
}: {
  project: ProjectItem
  tall?: boolean
}) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-black/[0.06] p-4 sm:p-5 ${
        tall ? "h-64 sm:h-72" : "h-56 sm:h-64"
      }`}
      style={{ backgroundColor: project.surfaceTint }}
    >
      {/* Architectural solid accent backdrop & stepped corner squares */}
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-[58%] w-[46%] rounded-tl-2xl opacity-95 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        style={{ backgroundColor: project.accent }}
      />
      <div
        className="pointer-events-none absolute right-[46%] bottom-[16%] h-6 w-6 opacity-90"
        style={{ backgroundColor: project.accent }}
      />
      <div
        className="pointer-events-none absolute right-[40%] bottom-[58%] h-5 w-5 opacity-40"
        style={{ backgroundColor: project.accent }}
      />

      {/* Floating crisp preview frame */}
      <div className="relative z-10 h-full w-full overflow-hidden rounded-xl bg-white p-1.5 shadow-[0_18px_42px_-14px_rgba(17,19,21,0.18)] ring-1 ring-black/[0.06] transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:scale-[1.015]">
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={project.title}
            loading="lazy"
            className="h-full w-full rounded-lg object-cover"
          />
        ) : (
          <ProjectPreviewArt project={project} expanded />
        )}
      </div>
    </div>
  )
}

function WideProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem
  onSelect: (project: ProjectItem) => void
}) {
  return (
    <motion.article
      onClick={() => onSelect(project)}
      data-cursor="Inspect"
      whileHover={{ y: -3 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="surface-card group cursor-pointer overflow-hidden rounded-3xl bg-white p-6 sm:p-8 lg:p-9"
    >
      <span className="block font-mono text-xs font-semibold text-[#868E96]">
        {project.index}
      </span>

      <div className="mt-5 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span
              className="h-3 w-3 shrink-0 rounded-sm"
              style={{ backgroundColor: project.accent }}
            />
            <h3 className="text-2xl font-semibold tracking-tight text-[#111315] sm:text-3xl">
              {project.title}
            </h3>
          </div>

          <div className="mt-2 font-mono text-xs text-[#868E96]">
            {project.category} · {project.year}
          </div>

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#525860]">
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span
              className="inline-flex items-center rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold"
              style={{
                backgroundColor: project.surfaceTint,
                color: project.accent,
              }}
            >
              {project.metric} {project.metricLabel}
            </span>
            {project.deliverables[0] && (
              <span className="text-xs font-medium text-[#525860]">
                {project.deliverables[0]}
              </span>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <ProjectVisualStage project={project} tall />
        </div>
      </div>
    </motion.article>
  )
}

interface IndustryItem {
  label: string
  icon: LucideIcon
  accent: string
}

const INDUSTRY_EXPERTISES: IndustryItem[] = [
  { label: "Finance & Banking", icon: Landmark, accent: "#00D664" },
  { label: "E-commerce", icon: ShoppingCart, accent: "#146EF5" },
  { label: "Telecom", icon: Smartphone, accent: "#00D664" },
  { label: "Real Estate", icon: Building2, accent: "#146EF5" },
  { label: "Software", icon: Code2, accent: "#00D664" },
  { label: "Health & Fitness", icon: HeartPulse, accent: "#146EF5" },
  { label: "Automotive", icon: Car, accent: "#00D664" },
  { label: "Photo & Video", icon: Camera, accent: "#146EF5" },
  { label: "Business", icon: Briefcase, accent: "#00D664" },
  { label: "Startup", icon: Rocket, accent: "#146EF5" },
  { label: "AR / VR", icon: Box, accent: "#00D664" },
  { label: "Legal Services", icon: Scale, accent: "#146EF5" },
  { label: "Non-profit", icon: HeartHandshake, accent: "#00D664" },
  { label: "Govt. & Public Sector", icon: Building, accent: "#146EF5" },
  { label: "Sports & Fitness", icon: Dumbbell, accent: "#00D664" },
  { label: "Gaming", icon: Gamepad2, accent: "#146EF5" },
  { label: "Fashion & Apparel", icon: Shirt, accent: "#00D664" },
  { label: "Energy & Utilities", icon: Zap, accent: "#146EF5" },
  { label: "Agriculture", icon: Sprout, accent: "#00D664" },
  { label: "Logistics", icon: Truck, accent: "#146EF5" },
]

interface ProjectShowcaseProps {
  onBackHome?: () => void
}

export function ProjectShowcase({ onBackHome }: ProjectShowcaseProps) {
  const { items: projects } = useSupabaseTable<SelectedWorkRow, ProjectItem>({
    table: "selected_works",
    orderBy: "sort_order",
    filterColumn: "is_published",
    fallbackData: NAASMIND_PROJECTS,
    mapRow: mapSelectedWorkRow,
  })
  const [showAll, setShowAll] = useState(false)
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)
  const { colors } = useThemeColors()

  useEffect(() => {
    if (!activeProject || projects.length === 0) return
    const updatedActive = projects.find((p) => p.id === activeProject.id) ?? null
    setActiveProject(updatedActive)
  }, [projects])

  const visibleProjects = showAll ? projects : projects.slice(0, 3)
  const featuredProject = visibleProjects[0] ?? null
  const gridProjects = visibleProjects.slice(1)

  return (
    <div className="min-h-screen">
      <section
        id="projects"
        className="pt-28 pb-24 transition-colors duration-300 md:pt-32 md:pb-28"
        style={{ backgroundColor: colors.projects }}
      >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {onBackHome && (
          <div className="mb-10">
            <button
              type="button"
              onClick={onBackHome}
              className="surface-card inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#111315] transition-transform duration-150 hover:-translate-x-0.5 active:scale-[0.97]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Studio</span>
            </button>
          </div>
        )}

        <BlurFade className="mb-12 border-b border-black/[0.08] pb-6">
          <h2 className="text-4xl font-semibold tracking-tight text-[#111315] md:text-6xl">
            Selected work
          </h2>
        </BlurFade>

        <MagicMoveProvider>
          <div className="space-y-6">
            {/* Full-Width Staggered Lead Card (01) */}
            {featuredProject && (
              <BlurFade delay={0}>
                <WideProjectCard project={featuredProject} onSelect={setActiveProject} />
              </BlurFade>
            )}

            {/* 2-Column Editorial Project Cards (02 & 03 initially, 04+ on See more) */}
            {gridProjects.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {gridProjects.map((project, idx) => {
                  const isOddTrailing =
                    gridProjects.length % 2 === 1 && idx === gridProjects.length - 1
                  return isOddTrailing ? (
                    <BlurFade
                      key={project.id}
                      delay={0.08 + idx * 0.05}
                      className="md:col-span-2"
                    >
                      <WideProjectCard project={project} onSelect={setActiveProject} />
                    </BlurFade>
                  ) : (
                    <BlurFade key={project.id} delay={0.08 + idx * 0.05} className="h-full">
                      <motion.article
                        onClick={() => setActiveProject(project)}
                        data-cursor="Inspect"
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="surface-card group flex h-full cursor-pointer flex-col justify-between rounded-3xl bg-white p-6 sm:p-8"
                      >
                        <div>
                          <span className="block font-mono text-xs font-semibold text-[#868E96]">
                            {project.index}
                          </span>

                          <div className="mt-5 flex items-center gap-2.5">
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-sm"
                              style={{ backgroundColor: project.accent }}
                            />
                            <h3 className="text-2xl font-semibold tracking-tight text-[#111315]">
                              {project.title}
                            </h3>
                          </div>

                          <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#525860]">
                            {project.tagline}
                          </p>

                          <div className="mt-4 flex flex-wrap items-center gap-2">
                            <span
                              className="rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold"
                              style={{
                                backgroundColor: project.surfaceTint,
                                color: project.accent,
                              }}
                            >
                              {project.metric} {project.metricLabel}
                            </span>
                            <span className="font-mono text-[11px] text-[#868E96]">
                              {project.category} · {project.year}
                            </span>
                          </div>
                        </div>

                        <div className="mt-7">
                          <ProjectVisualStage project={project} />
                        </div>
                      </motion.article>
                    </BlurFade>
                  )
                })}
              </div>
            )}

            {projects.length > 3 && (
              <div className="flex justify-center pt-4">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="surface-card inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#111315] px-7 py-3 text-xs font-semibold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
                >
                  <span>
                    {showAll ? "Show less" : `See more (${projects.length - 3})`}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#00EA6A] transition-transform duration-200 ${
                      showAll ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
            )}
          </div>

          {/* Magic Move Shared-Element Detail Modal */}
          <AnimatePresence>
            {activeProject && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setActiveProject(null)}
                  className="absolute inset-0 bg-[#111315]/30 backdrop-blur-sm"
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 16 }}
                  transition={MAGIC_MOVE_SPRING}
                  className="surface-card relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl bg-white p-6 md:p-8"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-semibold text-[#525860]">
                        {activeProject.index} · {activeProject.year}
                      </span>
                      <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-medium text-[#047857]">
                        {activeProject.category}
                      </span>
                    </div>

                    <button
                      onClick={() => setActiveProject(null)}
                      aria-label="Close project details"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F6F8F7] text-[#525860] transition-colors hover:text-[#111315] active:scale-[0.96]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mb-6 h-60 w-full overflow-hidden rounded-2xl">
                    {activeProject.imageUrl ? (
                      <img
                        src={activeProject.imageUrl}
                        alt={activeProject.title}
                        className="h-full w-full rounded-2xl object-cover"
                      />
                    ) : (
                      <ProjectPreviewArt project={activeProject} expanded />
                    )}
                  </div>

                  <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                      <h3 className="text-3xl font-semibold text-[#111315]">
                        {activeProject.title}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#525860]">
                        {activeProject.tagline}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#F6F8F7] px-4 py-3 text-right">
                      <div
                        className="font-mono text-2xl font-semibold tabular-nums"
                        style={{ color: activeProject.accent }}
                      >
                        {activeProject.metric}
                      </div>
                      <div className="text-xs text-[#525860]">{activeProject.metricLabel}</div>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-4 border-t border-black/[0.06] pt-6 sm:grid-cols-2">
                    <div>
                      <div className="mb-2 text-xs font-medium text-[#868E96]">Deliverables</div>
                      <div className="flex flex-wrap gap-1.5">
                        {activeProject.deliverables.map((d) => (
                          <span
                            key={d}
                            className="rounded-lg bg-[#F6F8F7] px-2.5 py-1 text-xs font-medium text-[#111315]"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="mb-2 text-xs font-medium text-[#868E96]">Stack</div>
                      <div className="flex flex-wrap gap-1.5">
                        {activeProject.stack.map((s) => (
                          <span
                            key={s}
                            className="rounded-lg border border-black/[0.08] px-2.5 py-1 font-mono text-xs text-[#525860]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </MagicMoveProvider>
      </div>
      </section>

      {/* Industry Expertises Section (Midnight Charcoal + Electric Blue & Emerald System) */}
      <section
        data-cursor-color="#146EF5"
        className="bg-[#14161A] py-24 text-white md:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <BlurFade className="mb-14 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-white/70 uppercase">
                <span className="h-2 w-2 rounded-full bg-[#00D664]" />
                <span>Industry Expertise</span>
              </div>
              <h2 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                Our Industry Expertises
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
              Our deep understanding of diverse industries empowers us to design customized
              software, mobile, and 3D solutions for your next launch.
            </p>
          </BlurFade>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {INDUSTRY_EXPERTISES.map((item, idx) => {
              const Icon = item.icon
              return (
                <BlurFade key={item.label} delay={(idx % 10) * 0.03} className="h-full">
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#1A1D24] p-5 transition-colors duration-200 hover:border-[#146EF5] hover:bg-[#146EF5]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] transition-colors duration-200 group-hover:bg-white/20">
                      <Icon
                        className="h-5 w-5 transition-colors duration-200 group-hover:text-white"
                        style={{ color: item.accent }}
                        strokeWidth={1.9}
                      />
                    </div>

                    <div className="mt-6 text-sm font-medium tracking-tight text-white">
                      {item.label}
                    </div>
                  </motion.div>
                </BlurFade>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
