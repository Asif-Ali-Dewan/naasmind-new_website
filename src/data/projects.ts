export interface ProjectItem {
  id: string
  index: string
  title: string
  category: string
  tagline: string
  year: string
  metric: string
  metricLabel: string
  accent: string
  surfaceTint: string
  stack: string[]
  deliverables: string[]
  previewType: "laundry" | "fintech" | "ev" | "fitness" | "logistics" | "travel"
  imageUrl?: string | null
}

export const NAASMIND_PROJECTS: ProjectItem[] = [
  {
    id: "ultrawash",
    index: "01",
    title: "UltraWash",
    category: "On-Demand App",
    tagline: "Multi-store laundry pickup, live order tracking & vendor suite.",
    year: "2026",
    metric: "4.9★",
    metricLabel: "Store Rating",
    accent: "#D3FF3B",
    surfaceTint: "#ECFDF5",
    stack: ["Flutter", "Laravel", "Stripe", "Maps API"],
    deliverables: ["iOS & Android Apps", "Vendor Dashboard", "Admin Panel"],
    previewType: "laundry",
  },
  {
    id: "fintrust",
    index: "02",
    title: "FinTrust",
    category: "Fintech Platform",
    tagline: "Real-time treasury, multi-currency cards & instant payouts.",
    year: "2026",
    metric: "1.8s",
    metricLabel: "Transfer Speed",
    accent: "#2563EB",
    surfaceTint: "#EFF6FF",
    stack: ["React", "TypeScript", "Motion", "Tailwind"],
    deliverables: ["Design System", "Web Dashboard", "Mobile UI"],
    previewType: "fintech",
  },
  {
    id: "ev-charge",
    index: "03",
    title: "EV Charge",
    category: "Smart Mobility",
    tagline: "Live station availability, route planning & slot reservation.",
    year: "2025",
    metric: "140+",
    metricLabel: "Cities Mapped",
    accent: "#0891B2",
    surfaceTint: "#ECFEFF",
    stack: ["Flutter", "Node.js", "GeoJSON", "WebSockets"],
    deliverables: ["Driver App", "Live Map Engine", "Operator Portal"],
    previewType: "ev",
  },
  {
    id: "fithome",
    index: "04",
    title: "FitHome",
    category: "Health & Motion",
    tagline: "Adaptive home workouts with 3D form guides & daily streaks.",
    year: "2025",
    metric: "92%",
    metricLabel: "30-Day Retention",
    accent: "#EA580C",
    surfaceTint: "#FFF7ED",
    stack: ["React Native", "3D Lottie", "HealthKit", "Firebase"],
    deliverables: ["3D Motion Assets", "Mobile App", "Wearable Sync"],
    previewType: "fitness",
  },
  {
    id: "bahonx",
    index: "05",
    title: "BahonX",
    category: "Logistics SaaS",
    tagline: "Automated dispatch, rider routing & instant proof of delivery.",
    year: "2025",
    metric: "38%",
    metricLabel: "Faster Dispatch",
    accent: "#059669",
    surfaceTint: "#F0FDF4",
    stack: ["Next.js", "Go", "PostgreSQL", "Mapbox"],
    deliverables: ["Fleet Console", "Rider App", "API Gateway"],
    previewType: "logistics",
  },
  {
    id: "travelmate",
    index: "06",
    title: "TravelMate",
    category: "Travel Experience",
    tagline: "Visual itinerary builder with one-tap stays and flight sync.",
    year: "2024",
    metric: "60fps",
    metricLabel: "Fluid Transitions",
    accent: "#0284C7",
    surfaceTint: "#F0F9FF",
    stack: ["Flutter", "GraphQL", "Motion", "Figma"],
    deliverables: ["Product Design", "Mobile App", "Brand Identity"],
    previewType: "travel",
  },
]

export const CAPABILITIES = [
  {
    title: "Mobile Apps",
    detail: "Flutter & Native iOS/Android",
    tag: "01",
  },
  {
    title: "UI/UX & Product",
    detail: "Human-centered interfaces",
    tag: "02",
  },
  {
    title: "Motion & 3D",
    detail: "Interactive 2D/3D storytelling",
    tag: "03",
  },
  {
    title: "Web & SaaS",
    detail: "React, Next.js & WordPress",
    tag: "04",
  },
]
