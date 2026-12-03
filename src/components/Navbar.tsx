import { ArrowUpRight } from "lucide-react"

export function Navbar() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 mx-auto max-w-6xl px-4">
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

        <nav className="hidden items-center gap-8 text-sm font-medium text-[#525860] md:flex">
          <a href="#" className="transition-colors hover:text-[#111315]">
            Home
          </a>
          <a href="#flagship" className="transition-colors hover:text-[#111315]">
            Works
          </a>
          <a href="#projects" className="transition-colors hover:text-[#111315]">
            Products
          </a>
          <a href="#services" className="transition-colors hover:text-[#111315]">
            Service
          </a>
          <a href="#contact" className="transition-colors hover:text-[#111315]">
            Contact
          </a>
        </nav>

        <a
          href="#contact"
          data-cursor="Say Hi"
          className="group inline-flex h-10 items-center gap-2 rounded-full bg-[#00D664] pl-5 pr-4 text-xs font-semibold text-[#111315] transition-transform duration-150 hover:bg-[#00EA6A] active:scale-[0.96]"
        >
          <span>Hire us</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </header>
  )
}
