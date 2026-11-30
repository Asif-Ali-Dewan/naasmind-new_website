import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowUpRight, X } from "lucide-react"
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

export function ProjectShowcase() {
  const { items: projects } = useSupabaseTable<SelectedWorkRow, ProjectItem>({
    table: "selected_works",
    orderBy: "sort_order",
    filterColumn: "is_published",
    fallbackData: NAASMIND_PROJECTS,
    mapRow: mapSelectedWorkRow,
  })
  const [hoveredProject, setHoveredProject] = useState<ProjectItem>(NAASMIND_PROJECTS[0])
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)
  const { colors } = useThemeColors()

  useEffect(() => {
    if (projects.length === 0) return
    const updatedHover = projects.find((p) => p.id === hoveredProject.id) ?? projects[0]
    setHoveredProject(updatedHover)
    if (activeProject) {
      const updatedActive = projects.find((p) => p.id === activeProject.id) ?? null
      setActiveProject(updatedActive)
    }
  }, [projects])

  return (
    <section
      id="projects"
      className="py-24 transition-colors duration-300 md:py-32"
      style={{ backgroundColor: colors.projects }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <BlurFade className="mb-14 flex items-end justify-between border-b border-black/[0.08] pb-6">
          <h2 className="text-4xl font-semibold tracking-tight text-[#111315] md:text-6xl">
            Selected work
          </h2>
          <span className="font-mono text-xs font-medium text-[#525860]">
            — {String(projects.length).padStart(2, "0")} Projects
          </span>
        </BlurFade>

        <MagicMoveProvider>
          {/* Video-3 Style Interactive Hover-Preview Split List */}
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left: Interactive Numbered Project Rows */}
            <div className="divide-y divide-black/[0.08] lg:col-span-7">
              {projects.map((project, idx) => {
                const isHovered = hoveredProject.id === project.id
                return (
                  <BlurFade key={project.id} delay={idx * 0.05}>
                    <motion.div
                      onMouseEnter={() => setHoveredProject(project)}
                      onClick={() => setActiveProject(project)}
                      data-cursor="Inspect"
                      className="group flex cursor-pointer items-center justify-between gap-4 py-6 transition-colors"
                    >
                    <div className="flex items-baseline gap-6">
                      <span
                        className="font-mono text-xs font-semibold transition-colors"
                        style={{ color: isHovered ? project.accent : "#868E96" }}
                      >
                        {project.index}
                      </span>
                      <h3
                        className="text-2xl font-semibold tracking-tight transition-transform duration-200 group-hover:translate-x-2 md:text-4xl"
                        style={{ color: isHovered ? "#111315" : "#525860" }}
                      >
                        {project.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="hidden text-xs font-medium text-[#868E96] sm:inline-block">
                        {project.category} · {project.year}
                      </span>
                      <ArrowUpRight
                        className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        style={{ color: isHovered ? project.accent : "#868E96" }}
                      />
                    </div>
                  </motion.div>
                  </BlurFade>
                )
              })}
            </div>

            {/* Right: Sticky Framed Preview Window (Video-3 Signature) */}
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <BlurFade delay={0.12}>
              <div
                onClick={() => setActiveProject(hoveredProject)}
                data-cursor="View"
                className="surface-card cursor-pointer overflow-hidden rounded-3xl bg-[#F6F8F7] p-5"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className="rounded-md px-2.5 py-1 font-mono text-xs font-semibold text-white"
                    style={{ backgroundColor: hoveredProject.accent }}
                  >
                    {hoveredProject.title}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#111315]">
                    {hoveredProject.metric}
                  </span>
                </div>

                <div className="h-64 w-full overflow-hidden rounded-2xl bg-white p-2">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={hoveredProject.id}
                      initial={{ opacity: 0, scale: 0.96, filter: "blur(4px)" }}
                      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, scale: 0.96, filter: "blur(4px)" }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full"
                    >
                      {hoveredProject.imageUrl ? (
                        <img
                          src={hoveredProject.imageUrl}
                          alt={hoveredProject.title}
                          className="h-full w-full rounded-xl object-cover"
                        />
                      ) : (
                        <ProjectPreviewArt project={hoveredProject} expanded />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <p className="mt-4 text-xs font-medium text-[#525860]">
                  {hoveredProject.tagline}
                </p>
              </div>
              </BlurFade>
            </div>
          </div>

          {/* Magic Move Shared-Element Modal */}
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
  )
}
