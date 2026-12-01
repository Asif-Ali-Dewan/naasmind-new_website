import { useEffect, useMemo, useState } from "react"
import { motion } from "motion/react"
import { ArrowLeft, ArrowUpRight, Globe, Mail, MapPin } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"
import { useThemeColors } from "@/context/ThemeColorContext"
import { useSupabaseTable } from "@/hooks/useSupabaseTable"

export interface TeamDepartmentItem {
  id: string
  name: string
  sortOrder: number
}

export interface TeamMember {
  id: string
  name: string
  role: string
  department: string
  badgeLabel?: string | null
  location: string
  experienceLabel?: string | null
  bio: string
  skills: string[]
  avatarUrl?: string | null
  linkedinUrl?: string | null
  portfolioUrl?: string | null
  email?: string | null
  accent: string
  accentText: string
}

const DEFAULT_DEPARTMENTS: TeamDepartmentItem[] = [
  { id: "leadership", name: "Leadership", sortOrder: 1 },
  { id: "design", name: "Design", sortOrder: 2 },
  { id: "engineering", name: "Engineering", sortOrder: 3 },
  { id: "product", name: "Product", sortOrder: 4 },
  { id: "motion-3d", name: "Motion & 3D", sortOrder: 5 },
]

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "zahin-mahmud",
    name: "Zahin Mahmud",
    role: "Founder & Managing Director",
    department: "Leadership",
    location: "Dhaka",
    bio: "Guides product strategy, studio vision, and multi-market client partnerships across mobile apps, SaaS platforms, and digital brands.",
    skills: ["Product Vision", "Client Strategy", "Venture Building"],
    accent: "#00D664",
    accentText: "#111315",
  },
  {
    id: "nayeem-ahmed",
    name: "Md. Nayeem Ahmed",
    role: "Lead Product & Interactive Engineer",
    department: "Engineering",
    location: "Dhaka",
    bio: "Architects high-speed React, TypeScript, and motion-driven web platforms with sharp attention to interaction craft and performance.",
    skills: ["React & Next.js", "TypeScript", "Motion UI"],
    accent: "#2563EB",
    accentText: "#FFFFFF",
  },
  {
    id: "tanvir-hasan",
    name: "Tanvir Hasan",
    role: "Head of Mobile & Flutter",
    department: "Engineering",
    location: "Dhaka / Hybrid",
    bio: "Leads cross-platform iOS and Android development in Flutter, shipping resilient real-time consumer and mobility apps at 60fps.",
    skills: ["Flutter & Dart", "Realtime APIs", "Mobile Architecture"],
    accent: "#00D664",
    accentText: "#111315",
  },
  {
    id: "farhana-rahman",
    name: "Farhana Rahman",
    role: "Principal UI/UX Designer",
    department: "Design",
    location: "Dhaka / Hybrid",
    bio: "Crafts intuitive user journeys, scalable Figma design systems, and clear interfaces for fintech, logistics, and SaaS teams.",
    skills: ["Design Systems", "Figma", "UX Research"],
    accent: "#2563EB",
    accentText: "#FFFFFF",
  },
  {
    id: "rafiul-karim",
    name: "Rafiul Karim",
    role: "3D & Motion Creative Lead",
    department: "Motion & 3D",
    location: "Dhaka / Remote",
    bio: "Directs tactile 3D product modeling, cinema-grade renders, and interactive Lottie micro-animations that make launches stand out.",
    skills: ["Blender 3D", "Motion Craft", "Lottie UI"],
    accent: "#F43F5E",
    accentText: "#FFFFFF",
  },
  {
    id: "nadia-islam",
    name: "Nadia Islam",
    role: "Technical Product Manager",
    department: "Product",
    location: "Dhaka / Remote",
    bio: "Translates complex founder goals into structured roadmaps, crisp sprint cadences, and calm end-to-end product delivery.",
    skills: ["Product Roadmaps", "PRDs", "Agile Delivery"],
    accent: "#6366F1",
    accentText: "#FFFFFF",
  },
  {
    id: "sabbir-hossain",
    name: "Sabbir Hossain",
    role: "Senior Backend & Cloud Engineer",
    department: "Engineering",
    location: "Remote",
    bio: "Builds reliable Postgres schemas, payment workflows, and low-latency API infrastructure engineered to scale cleanly.",
    skills: ["Postgres & Supabase", "Node.js", "Cloud Ops"],
    accent: "#0891B2",
    accentText: "#FFFFFF",
  },
  {
    id: "tania-sultana",
    name: "Tania Sultana",
    role: "Senior Product Designer",
    department: "Design",
    location: "Dhaka",
    bio: "Shapes responsive web apps, mobile booking flows, and editorial visual systems balanced for speed and everyday readability.",
    skills: ["UI Design", "Prototyping", "Design Tokens"],
    accent: "#6366F1",
    accentText: "#FFFFFF",
  },
]

interface TeamDepartmentRow {
  id: string
  slug: string
  name: string
  sort_order: number
}

interface TeamMemberRow {
  id: string
  slug: string
  name: string
  role: string
  department: string
  badge_label: string | null
  location: string
  experience_label: string | null
  bio: string
  skills: string[] | null
  avatar_url: string | null
  linkedin_url: string | null
  portfolio_url: string | null
  email: string | null
  accent: string
  accent_text: string
}

function mapTeamDepartmentRow(row: TeamDepartmentRow): TeamDepartmentItem {
  return {
    id: row.slug || row.id,
    name: row.name,
    sortOrder: row.sort_order ?? 0,
  }
}

function mapTeamMemberRow(row: TeamMemberRow): TeamMember {
  return {
    id: row.slug || row.id,
    name: row.name,
    role: row.role,
    department: row.department,
    badgeLabel: row.badge_label,
    location: row.location,
    experienceLabel: row.experience_label,
    bio: row.bio,
    skills: row.skills ?? [],
    avatarUrl: row.avatar_url,
    linkedinUrl: row.linkedin_url,
    portfolioUrl: row.portfolio_url,
    email: row.email,
    accent: row.accent || "#00D664",
    accentText: row.accent_text || "#111315",
  }
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase()
}

interface TeamPageProps {
  onBackHome: () => void
}

export function TeamPage({ onBackHome }: TeamPageProps) {
  const { items: supabaseDepartments, isLive: isDeptLive } = useSupabaseTable<
    TeamDepartmentRow,
    TeamDepartmentItem
  >({
    table: "team_departments",
    orderBy: "sort_order",
    filterColumn: "is_active",
    fallbackData: DEFAULT_DEPARTMENTS,
    mapRow: mapTeamDepartmentRow,
  })

  const { items: members } = useSupabaseTable<TeamMemberRow, TeamMember>({
    table: "team_members",
    orderBy: "sort_order",
    filterColumn: "is_published",
    fallbackData: TEAM_MEMBERS,
    mapRow: mapTeamMemberRow,
  })

  const [selectedDept, setSelectedDept] = useState<string>("All")
  const { colors } = useThemeColors()

  // When team_departments is live from Supabase, strictly honor active filter rows & sort_order
  const filterOptions = useMemo(() => {
    const seen = new Set<string>()
    const ordered: string[] = ["All"]

    for (const dept of supabaseDepartments) {
      const trimmed = dept.name.trim()
      if (trimmed && !seen.has(trimmed.toLowerCase())) {
        seen.add(trimmed.toLowerCase())
        ordered.push(trimmed)
      }
    }

    if (!isDeptLive) {
      for (const m of members) {
        const trimmed = m.department.trim()
        if (trimmed && !seen.has(trimmed.toLowerCase())) {
          seen.add(trimmed.toLowerCase())
          ordered.push(trimmed)
        }
      }
    }

    return ordered
  }, [supabaseDepartments, members, isDeptLive])

  useEffect(() => {
    if (selectedDept !== "All" && !filterOptions.includes(selectedDept)) {
      setSelectedDept("All")
    }
  }, [filterOptions, selectedDept])

  const filteredMembers =
    selectedDept === "All"
      ? members
      : members.filter(
          (m) => m.department.trim().toLowerCase() === selectedDept.trim().toLowerCase()
        )

  const getCount = (dept: string) =>
    dept === "All"
      ? members.length
      : members.filter(
          (m) => m.department.trim().toLowerCase() === dept.trim().toLowerCase()
        ).length

  return (
    <div
      className="min-h-screen text-[#111315] transition-colors duration-300"
      style={{ backgroundColor: colors.hero }}
    >
      {/* Architectural Hero Header */}
      <section className="relative overflow-hidden border-b border-black/[0.06] pt-14 pb-16 md:pt-20 md:pb-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(17,19,21,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,21,0.04) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="surface-card inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#111315] transition-transform duration-150 hover:-translate-x-0.5 active:scale-[0.97]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Studio</span>
            </button>

            <span className="inline-flex items-center gap-2 rounded-full bg-[#111315] px-4 py-1.5 font-mono text-xs font-semibold text-[#00EA6A]">
              <span className="h-2 w-2 rounded-full bg-[#00EA6A]" />
              {members.length} Studio Builders
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 max-w-3xl"
          >
            <span className="font-mono text-xs font-semibold tracking-wider text-[#525860] uppercase">
              / Our Team
            </span>
            <h1 className="mt-3 text-5xl leading-[0.98] font-semibold tracking-[-0.045em] text-[#111315] sm:text-6xl lg:text-[68px]">
              Meet the minds
              <br />
              behind <span className="text-[#00D664]">Naasmind.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#525860]">
              Designers, mobile architects, full-stack engineers, and 3D motion specialists in
              Dhaka and remote hubs—working directly with founders to ship bold digital products.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Team Directory Grid */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        {/* Dynamic Department Filter Pills Controlled via Supabase */}
        <div className="flex flex-wrap items-center gap-2.5 pb-10">
          {filterOptions.map((dept) => {
            const active = selectedDept === dept
            return (
              <button
                key={dept}
                type="button"
                onClick={() => setSelectedDept(dept)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-150 active:scale-[0.97] ${
                  active
                    ? "bg-[#111315] text-[#00EA6A] shadow-sm"
                    : "surface-card bg-white text-[#525860] hover:text-[#111315]"
                }`}
              >
                <span>{dept}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    active ? "bg-white/15 text-white" : "bg-black/[0.06] text-[#525860]"
                  }`}
                >
                  {getCount(dept)}
                </span>
              </button>
            )
          })}
        </div>

        {/* Team Member Cards */}
        {filteredMembers.length === 0 ? (
          <div className="surface-card rounded-3xl bg-white p-10 text-center text-sm text-[#525860]">
            No published team members match the <span className="font-semibold text-[#111315]">{selectedDept}</span> filter yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMembers.map((member, idx) => (
              <BlurFade key={member.id} delay={(idx % 6) * 0.05}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="surface-card flex h-full flex-col justify-between rounded-3xl bg-white p-6 md:p-7"
                >
                  <div>
                    {/* Top Row: Avatar / Monogram + Department Tag */}
                    <div className="flex items-start justify-between gap-4">
                      {member.avatarUrl ? (
                        <img
                          src={member.avatarUrl}
                          alt={member.name}
                          className="h-14 w-14 rounded-2xl object-cover ring-1 ring-black/10"
                        />
                      ) : (
                        <div
                          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-mono text-sm font-bold tracking-wider shadow-xs"
                          style={{
                            backgroundColor: member.accent,
                            color: member.accentText,
                          }}
                        >
                          {getInitials(member.name)}
                        </div>
                      )}

                      <div className="flex flex-col items-end gap-1.5">
                        <span
                          className="rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase"
                          style={{
                            backgroundColor: member.accent,
                            color: member.accentText,
                          }}
                        >
                          {member.badgeLabel || member.department}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#868E96]">
                          <MapPin className="h-3 w-3" />
                          {member.location}
                          {member.experienceLabel ? ` · ${member.experienceLabel}` : ""}
                        </span>
                      </div>
                    </div>

                    {/* Identity & Role */}
                    <div className="mt-5">
                      <h2 className="text-xl font-semibold tracking-tight text-[#111315]">
                        {member.name}
                      </h2>
                      <div className="mt-0.5 text-xs font-semibold text-[#525860]">
                        {member.role}
                      </div>
                    </div>

                    {/* Bio */}
                    <p className="mt-3.5 text-sm leading-relaxed text-[#525860]">
                      {member.bio}
                    </p>
                  </div>

                  {/* Specialty Skills & Optional Contact/Profile Actions */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {member.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-[#F6F8F7] px-2.5 py-1 font-mono text-[10px] font-medium text-[#111315]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {(member.email || member.portfolioUrl || member.linkedinUrl) && (
                      <div className="flex items-center gap-1.5">
                        {member.email && (
                          <a
                            href={`mailto:${member.email}`}
                            aria-label={`Email ${member.name}`}
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F6F8F7] text-[#111315] transition-colors hover:bg-[#111315] hover:text-white"
                          >
                            <Mail className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {member.portfolioUrl && (
                          <a
                            href={member.portfolioUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${member.name} portfolio`}
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F6F8F7] text-[#111315] transition-colors hover:bg-[#111315] hover:text-white"
                          >
                            <Globe className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {member.linkedinUrl && (
                          <a
                            href={member.linkedinUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${member.name} LinkedIn`}
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#111315] text-[#00EA6A] transition-transform duration-150 hover:scale-105"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </motion.article>
              </BlurFade>
            ))}
          </div>
        )}

        {/* Bottom Studio CTA Banner */}
        <BlurFade delay={0.1} className="mt-16 rounded-3xl bg-white p-8 md:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="font-mono text-xs font-semibold tracking-wider text-[#525860] uppercase">
                Work With Us
              </span>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#111315] md:text-3xl">
                Ready to collaborate with our builders?
              </h3>
              <p className="mt-2 max-w-xl text-sm text-[#525860]">
                Start a product sprint with our team or explore open roles to join Naasmind.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#111315] px-5 py-3 text-xs font-semibold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
              >
                <span>Start a project</span>
                <ArrowUpRight className="h-4 w-4 text-[#00EA6A]" />
              </a>

              <a
                href="#career"
                className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-[#F6F8F7] px-5 py-3 text-xs font-semibold text-[#111315] transition-colors hover:bg-black/[0.06]"
              >
                <span>Open roles</span>
              </a>
            </div>
          </div>
        </BlurFade>
      </section>
    </div>
  )
}
