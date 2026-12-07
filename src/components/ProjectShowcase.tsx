import { useEffect, useRef, useState } from "react"
import { motion } from "motion/react"
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Camera,
  ChevronDown,
  Code2,
  Gamepad2,
  Globe,
  HeartHandshake,
  Rocket,
  Shirt,
  ShoppingCart,
  Truck,
  type LucideIcon,
} from "lucide-react"
import { NAASMIND_PROJECTS, type ProjectItem } from "@/data/projects"
import { ProjectPreviewArt } from "@/components/ProjectPreviewArt"
import { BlurFade } from "@/components/ui/blur-fade"
import { useThemeColors } from "@/context/ThemeColorContext"
import { useSupabaseTable } from "@/hooks/useSupabaseTable"
import { resolveFreshStorageUrl } from "@/lib/supabase"

interface SelectedWorkRow {
  id: string
  slug: string
  index_label: string
  title: string
  project_type: string
  tagline: string
  accent: string
  surface_tint: string
  preview_type: ProjectItem["previewType"]
  image_url: string | null
  details_url: string | null
}

function mapSelectedWorkRow(row: SelectedWorkRow): ProjectItem {
  return {
    id: row.slug || row.id,
    index: row.index_label,
    title: row.title,
    projectType: row.project_type || "App",
    tagline: row.tagline,
    accent: row.accent,
    surfaceTint: row.surface_tint,
    previewType: row.preview_type || "laundry",
    imageUrl: row.image_url ? resolveFreshStorageUrl(row.image_url) : null,
    detailsUrl: row.details_url,
  }
}

function getExternalLinkProps(url?: string | null) {
  if (!url) return { href: "#contact" }
  const isExternal = /^https?:\/\//i.test(url)
  return isExternal
    ? { href: url, target: "_blank", rel: "noopener noreferrer" }
    : { href: url }
}

function ProjectActions({
  project,
  className = "",
}: {
  project: ProjectItem
  className?: string
}) {
  const detailsProps = getExternalLinkProps(project.detailsUrl)

  return (
    <div className={`flex items-center ${className}`}>
      <a
        {...detailsProps}
        aria-label={`View details for ${project.title}`}
        className="group inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#00D664] px-5 text-xs font-semibold text-[#111315] transition-all duration-150 hover:bg-[#00EA6A] active:scale-[0.97]"
      >
        <span>View Details</span>
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </div>
  )
}

function ProjectVisualStage({
  project,
  tall = false,
  priority = false,
}: {
  project: ProjectItem
  tall?: boolean
  priority?: boolean
}) {
  const imgRef = useRef<HTMLImageElement>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true)
    } else {
      setLoaded(false)
    }
  }, [project.imageUrl])

  if (project.imageUrl) {
    return (
      <div
        className={`w-full overflow-hidden rounded-2xl border border-black/[0.08] bg-[#F3F4F6] ${
          !loaded ? "min-h-[180px] sm:min-h-[220px]" : ""
        }`}
      >
        <img
          ref={imgRef}
          src={project.imageUrl}
          alt={project.title}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          className={`block h-auto w-full transition-opacity duration-200 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
    )
  }

  return (
    <div
      className={`w-full overflow-hidden rounded-2xl border border-black/[0.08] ${
        tall ? "h-64 sm:h-72" : "h-56 sm:h-64"
      }`}
    >
      <ProjectPreviewArt project={project} expanded />
    </div>
  )
}

function WideProjectCard({
  project,
  priority = false,
}: {
  project: ProjectItem
  priority?: boolean
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 lg:p-10">
      <span className="block font-mono text-[11px] font-medium text-[#868E96]">
        {project.index}
      </span>

      <div className="mt-5 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h3 className="text-2xl font-bold tracking-tight text-[#111315] sm:text-3xl">
            {project.title}
          </h3>

          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#525860]">
            {project.tagline}
          </p>

          <div className="mt-5">
            <span className="inline-flex items-center rounded-lg bg-[#F4F5F6] px-3 py-1 font-mono text-[11px] font-semibold text-[#111315]">
              {project.projectType}
            </span>
          </div>

          <ProjectActions project={project} className="mt-7" />
        </div>

        <div className="lg:col-span-7">
          <ProjectVisualStage project={project} tall priority={priority} />
        </div>
      </div>
    </article>
  )
}

interface IndustryItem {
  label: string
  icon: LucideIcon
  accent: string
}

const INDUSTRY_EXPERTISES: IndustryItem[] = [
  { label: "E-commerce", icon: ShoppingCart, accent: "#00D664" },
  { label: "Software", icon: Code2, accent: "#146EF5" },
  { label: "Photo & Video", icon: Camera, accent: "#00D664" },
  { label: "Business", icon: Briefcase, accent: "#146EF5" },
  { label: "Startup", icon: Rocket, accent: "#00D664" },
  { label: "Non-profit", icon: HeartHandshake, accent: "#146EF5" },
  { label: "Sourcing", icon: Globe, accent: "#00D664" },
  { label: "Gaming", icon: Gamepad2, accent: "#146EF5" },
  { label: "Fashion & Apparel", icon: Shirt, accent: "#00D664" },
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
  const { colors } = useThemeColors()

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

        <div className="space-y-6">
          {/* Full-Width Staggered Lead Card (01) */}
          {featuredProject && (
            <BlurFade delay={0}>
              <WideProjectCard project={featuredProject} priority />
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
                    <WideProjectCard project={project} />
                  </BlurFade>
                ) : (
                  <BlurFade key={project.id} delay={0.08 + idx * 0.05} className="h-full">
                    <article className="flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8">
                      <div>
                        <span className="block font-mono text-[11px] font-medium text-[#868E96]">
                          {project.index}
                        </span>

                        <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#111315]">
                          {project.title}
                        </h3>

                        <p className="mt-2 max-w-md text-sm leading-relaxed text-[#525860]">
                          {project.tagline}
                        </p>

                        <div className="mt-4">
                          <span className="inline-flex items-center rounded-lg bg-[#F4F5F6] px-3 py-1 font-mono text-[11px] font-semibold text-[#111315]">
                            {project.projectType}
                          </span>
                        </div>
                      </div>

                      <div className="mt-6">
                        <ProjectVisualStage project={project} />
                        <ProjectActions project={project} className="mt-5" />
                      </div>
                    </article>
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

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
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
