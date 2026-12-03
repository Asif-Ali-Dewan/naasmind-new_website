import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "Works", href: "#flagship" },
  { label: "Products", href: "#projects" },
  { label: "Service", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const

const MOBILE_NAV_LINKS = NAV_LINKS.filter((link) => link.label !== "Home")

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!menuOpen) return

    const handlePointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false)
    }
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false)
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    window.addEventListener("resize", handleResize)

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("resize", handleResize)
    }
  }, [menuOpen])

  return (
    <header
      ref={headerRef}
      className="pointer-events-none fixed inset-x-0 top-4 z-50 mx-auto max-w-6xl px-4"
    >
      <div className="surface-card pointer-events-auto flex h-16 items-center justify-between rounded-full bg-white/90 px-4 pl-5 backdrop-blur-md">
        <a href="#" className="group flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#111315] p-1 transition-transform duration-200 group-hover:scale-105">
            <svg
              viewBox="0 0 32 32"
              className="h-full w-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Top-left wing */}
              <polygon
                points="6,6.4 8.2,6.4 16.4,14.6 11.8,19.2 6,13.4"
                fill="#FFFFFF"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* Bottom-left wedge */}
              <polygon
                points="6,17.4 6,26 14.6,26"
                fill="#22C55E"
                stroke="#22C55E"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* Diagonal bar */}
              <polygon
                points="25,6 26,6 26,13.2 15.8,23.4 12.2,19.8 25,7"
                fill="#00EA6A"
                stroke="#00EA6A"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* Bottom-right wedge */}
              <polygon
                points="16,26 26,26 26,16"
                fill="#FFFFFF"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="text-base font-semibold tracking-tight text-[#111315]">
            Naasmind
          </span>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 text-sm font-medium text-[#525860] md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[#111315]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Hire us button */}
        <a
          href="#contact"
          data-cursor="Say Hi"
          className="group hidden h-10 items-center gap-2 rounded-full bg-[#00D664] pl-5 pr-4 text-xs font-semibold text-[#111315] transition-transform duration-150 hover:bg-[#00EA6A] active:scale-[0.96] md:inline-flex"
        >
          <span>Hire us</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        {/* Mobile rounded 3-bar hamburger menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F7F8F6] text-[#111315] ring-1 ring-black/[0.06] transition-transform duration-150 hover:bg-[#EFF1EE] active:scale-95 md:hidden"
        >
          {menuOpen ? (
            <X className="h-4.5 w-4.5" />
          ) : (
            <svg
              className="h-4.5 w-4.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile dropdown menu with nav links (excluding Home) + green Hire us button */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card pointer-events-auto mt-2.5 overflow-hidden rounded-3xl bg-white/95 p-3 backdrop-blur-md md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {MOBILE_NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-medium text-[#111315] transition-colors active:bg-[#F7F8F6] hover:bg-[#F7F8F6]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#525860]" />
                </a>
              ))}
            </nav>

            <div className="mt-2 border-t border-black/[0.06] pt-3">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="group flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#00D664] px-5 text-sm font-semibold text-[#111315] transition-colors duration-150 hover:bg-[#00EA6A] active:scale-[0.98]"
              >
                <span>Hire us</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
