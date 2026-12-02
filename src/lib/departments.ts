export interface EmbeddedDepartment {
  id: string
  slug: string
  name: string
}

export interface DepartmentRow {
  id: string
  slug: string
  name: string
  description?: string | null
  sort_order: number
}

export interface DepartmentOption {
  id: string
  slug: string
  name: string
  sortOrder: number
}

export const DEFAULT_DEPARTMENTS: DepartmentOption[] = [
  { id: "leadership", slug: "leadership", name: "Leadership", sortOrder: 1 },
  { id: "design", slug: "design", name: "Design", sortOrder: 2 },
  { id: "engineering", slug: "engineering", name: "Engineering", sortOrder: 3 },
  { id: "product", slug: "product", name: "Product", sortOrder: 4 },
  { id: "motion-3d", slug: "motion-3d", name: "Motion & 3D", sortOrder: 5 },
  { id: "game", slug: "game", name: "Game", sortOrder: 6 },
  { id: "development", slug: "development", name: "Development", sortOrder: 7 },
  { id: "marketing", slug: "marketing", name: "Marketing", sortOrder: 8 },
  { id: "content", slug: "content", name: "Content", sortOrder: 9 },
]

export function mapDepartmentRow(row: DepartmentRow): DepartmentOption {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    sortOrder: row.sort_order ?? 0,
  }
}

export function resolveDepartmentName(
  embedded: EmbeddedDepartment | EmbeddedDepartment[] | null | undefined,
  departmentsById: Map<string, string>,
  departmentId?: string | null,
  fallbackName = "Studio"
): string {
  if (departmentId && departmentsById.has(departmentId)) {
    return departmentsById.get(departmentId)!
  }
  const rel = Array.isArray(embedded) ? embedded[0] : embedded
  return rel?.name?.trim() || fallbackName
}

export function buildDepartmentTabs(
  departments: DepartmentOption[],
  itemDepartmentNames: string[]
): string[] {
  const seen = new Set<string>()
  const ordered: string[] = ["All"]

  for (const dept of departments) {
    const trimmed = dept.name.trim()
    if (trimmed && !seen.has(trimmed.toLowerCase())) {
      seen.add(trimmed.toLowerCase())
      ordered.push(trimmed)
    }
  }

  for (const name of itemDepartmentNames) {
    const trimmed = name.trim()
    if (trimmed && !seen.has(trimmed.toLowerCase())) {
      seen.add(trimmed.toLowerCase())
      ordered.push(trimmed)
    }
  }

  return ordered
}
