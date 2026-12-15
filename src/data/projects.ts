export interface ProjectItem {
  id: string
  index: string
  title: string
  projectType: string
  tagline: string
  accent: string
  surfaceTint: string
  previewType: string
  imageUrl?: string | null
  detailsUrl?: string | null
}

export const NAASMIND_PROJECTS: ProjectItem[] = [
  {
    id: "Lexiva Academy",
    index: "01",
    title: "Lexiva Academy",
    projectType: "IELTS Preparation Platform",
    tagline:
      "IELTS preparation platform with structured practice modules, mock tests, and guided score tracking.",
    accent: "#2563EB",
    surfaceTint: "#EFF6FF",
    previewType: "IELTS Preparation Platform",
    imageUrl: "/images/brands/lexiva-academy.jpg",
    detailsUrl: "https://lexivaacademy.com/",
  },
  {
    id: "HAJIME",
    index: "02",
    title: "HAJIME",
    projectType: "Education & Training Center",
    tagline:
      "Japanese language training, study-abroad counseling, and career placement pathways for students heading to Japan.",
    accent: "#6366F1",
    surfaceTint: "#EEF2FF",
    previewType: "Education & Training Center",
    imageUrl: "/images/brands/hajime.jpg",
    detailsUrl: "https://hajimeeducation.com.bd/",
  },
  {
    id: "KR Corporation",
    index: "03",
    title: "KR Corporation",
    projectType: "RMG Industry",
    tagline:
      "Apparel sourcing platform helping global buyers explore manufacturing services and request estimates.",
    accent: "#00D664",
    surfaceTint: "#ECFDF5",
    previewType: "RMG Industry",
    imageUrl: "/images/brands/kr-corporation.jpg",
    detailsUrl: "https://krcorporation.jp/",
  },
  {
    id: "Naas Emart",
    index: "04",
    title: "Naas Emart",
    projectType: "E-commerce Platform",
    tagline:
      "Multi-category online retail marketplace built for fast product discovery, bulk ordering, and smooth checkout.",
    accent: "#F97316",
    surfaceTint: "#FFF7ED",
    previewType: "E-commerce Platform",
    imageUrl: "/images/brands/naas-emart.jpg",
    detailsUrl: "https://naasemart.com/",
  },
  {
    id: "Production Hub",
    index: "05",
    title: "Production Hub",
    projectType: "Production Management SaaS",
    tagline:
      "Production management system with batch tracking, low-stock alerts, procurement, and financial analytics.",
    accent: "#6366F1",
    surfaceTint: "#EEF2FF",
    previewType: "Production Management System",
    imageUrl: "/images/works/production-hub.jpg",
    detailsUrl: "https://production.naastechltd.com/login",
  },
  {
    id: "Moula",
    index: "06",
    title: "Moula",
    projectType: "Departmental Store",
    tagline:
      "POS-powered departmental store experience uniting daily retail inventory, billing, and storefront browsing.",
    accent: "#F43F5E",
    surfaceTint: "#FFF1F2",
    previewType: "Departmental Store",
    imageUrl: "/images/brands/moula.jpg",
    detailsUrl: "https://mouladepartmentalshop.com/",
  },
  {
    id: "OrderFlow",
    index: "07",
    title: "OrderFlow",
    projectType: "Order & Courier SaaS",
    tagline:
      "Automated order and courier management SaaS with Steadfast & Pathao sync and fraud return checks.",
    accent: "#A17A41",
    surfaceTint: "#FEF9EE",
    previewType: "Order & Courier SaaS",
    imageUrl: "/images/works/orderflow.jpg",
    detailsUrl: "https://naastechltd.com/products/order-management/",
  },
  {
    id: "Naas Fashion",
    index: "08",
    title: "Naas Fashion",
    projectType: "Online Fashion Store",
    tagline:
      "Curated e-commerce storefront showcasing women’s fashion collections with seamless browsing and effortless checkout.",
    accent: "#6D6000",
    surfaceTint: "#FEFCE8",
    previewType: "Online Fashion Store",
    imageUrl: "/images/brands/naas-fashion.jpg",
    detailsUrl: "https://naasfashion.com/",
  },
  {
    id: "Naastech Themes",
    index: "09",
    title: "Naastech Themes",
    projectType: "E-commerce Theme",
    tagline:
      "Bilingual e-commerce storefront theme for beauty and lifestyle brands with instant search and category browsing.",
    accent: "#BE185D",
    surfaceTint: "#FDF2F8",
    previewType: "E-commerce Theme",
    imageUrl: "/images/works/naastech-themes.jpg",
    detailsUrl: "https://themes.naastechltd.com/",
  },
  {
    id: "UltraWash",
    index: "10",
    title: "UltraWash",
    projectType: "App , Website , Admin Panel",
    tagline:
      "Complete multi-store laundry booking platform with customer apps, web storefront, and order tracking.",
    accent: "#00D664",
    surfaceTint: "#ECFDF5",
    previewType: "UltraWash",
    imageUrl: "/images/works/ultrawash.jpg",
    detailsUrl:
      "https://codecanyon.net/item/ultrawash-complete-multistore-laundry-booking-solution-app-website-admin-panel-ondemand/62367572?s_rank=2",
  },
  {
    id: "EV Charging Station",
    index: "11",
    title: "EV Charging Station",
    projectType: "Flutter App",
    tagline:
      "EV station finder with live charger availability, slot booking, and an operator admin panel.",
    accent: "#2563EB",
    surfaceTint: "#EFF6FF",
    previewType: "EV Charging",
    imageUrl: "/images/works/ev-charging-station.jpg",
    detailsUrl:
      "https://codecanyon.net/item/ev-charging-station-finder-app-with-booking-admin-panel-flutter-ev-charging-system/62376317?s_rank=3",
  },
  {
    id: "MindBloom",
    index: "12",
    title: "MindBloom",
    projectType: "Flutter App",
    tagline:
      "Guided meditation, daily mood tracking, and calming self-care routines designed specifically for kids and teens.",
    accent: "#0891B2",
    surfaceTint: "#ECFEFF",
    previewType: "Mental Health App",
    imageUrl: "/images/works/mindbloom.png",
    detailsUrl:
      "https://codecanyon.net/item/mindbloom-flutter-app-with-firebase-backend/62000227?s_rank=4",
  },
  {
    id: "FitHome",
    index: "13",
    title: "FitHome",
    projectType: "Flutter App",
    tagline:
      "Home fitness platform featuring guided workout plans, progress tracking, and 3D exercise visuals.",
    accent: "#EA580C",
    surfaceTint: "#FFF7ED",
    previewType: "Workout Platform",
    imageUrl: "/images/works/fithome.png",
    detailsUrl:
      "https://codecanyon.net/item/fithome-workout-platform-with-flutter-app/63020324?s_rank=1",
  },
  {
    id: "Fintrack",
    index: "14",
    title: "Fintrack",
    projectType: "Mobile App, Firebase Backend",
    tagline:
      "Personal finance and budget tracker powered by Firebase for real-time expense logging and spending insights.",
    accent: "#059669",
    surfaceTint: "#F0FDF4",
    previewType: "Finance & Budget Tracker",
    imageUrl: "/images/works/fintrack.png",
    detailsUrl:
      "https://codecanyon.net/item/fintrack-finance-budget-tracker-app-with-firebase-backend/61798923?s_rank=5",
  },
  {
    id: "NPDF PDF",
    index: "15",
    title: "NPDF PDF",
    projectType: "Flutter App with Google Ads",
    tagline:
      "Lightweight mobile PDF viewer and editor built with Flutter for fast reading, annotation, and sharing.",
    accent: "#0284C7",
    surfaceTint: "#F0F9FF",
    previewType: "PDF Editor",
    imageUrl: "/images/works/npdf-pdf.jpg",
    detailsUrl:
      "https://codecanyon.net/item/npdf-pdf-editor-flutter-app-with-google-ads/60805782?s_rank=6",
  },
  {
    id: "Tasbeeh Go",
    index: "16",
    title: "Tasbeeh Go",
    projectType: "Flutter App",
    tagline:
      "Clean digital dhikr counter with customizable presets, haptic feedback, and daily remembrance tracking.",
    accent: "#00D664",
    surfaceTint: "#ECFDF5",
    previewType: "Digital Tasbeeh",
    imageUrl: "/images/works/tasbeeh-go.jpg",
    detailsUrl:
      "https://codecanyon.net/item/tasbeeh-go-flutter-app/60922716?s_rank=7",
  },
  {
    id: "Volume Booster",
    index: "17",
    title: "Volume Booster",
    projectType: "Flutter App",
    tagline:
      "Simple Flutter audio utility for enhancing media playback clarity and boosting device speaker output safely.",
    accent: "#00D664",
    surfaceTint: "#ECFDF5",
    previewType: "Volume Booster Application",
    imageUrl: "/images/works/volume-booster.jpg",
    detailsUrl:
      "https://codecanyon.net/item/volume-booster-flutter-application/60542888?s_rank=8",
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
