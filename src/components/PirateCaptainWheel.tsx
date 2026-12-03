import { useRef } from "react"
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react"

interface PirateCaptainWheelProps {
  smoothProgress: MotionValue<number>
}

const SPOKE_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315]

/**
 * Compact vectorized Pirate Captain (with black cap) standing behind the helm
 * on a wooden pirate ship. The wheel rotates with scroll progress, and the
 * captain & ship lean smoothly toward whichever direction the user scrolls.
 */
export function PirateCaptainWheel({ smoothProgress }: PirateCaptainWheelProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { margin: "120px" })
  const shouldReduceMotion = useReducedMotion()
  const isActive = isInView && !shouldReduceMotion

  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)

  // Scroll down (+velocity) -> wheel turns left/CCW -> bend left (-deg)
  // Scroll up (-velocity) -> wheel turns right/CW -> bend right (+deg)
  const rawBend = useTransform(scrollVelocity, [-1800, 0, 1800], [9, 0, -9], {
    clamp: true,
  })
  const bendRotate = useSpring(rawBend, {
    stiffness: 170,
    damping: 22,
    mass: 0.5,
  })

  const rawShiftX = useTransform(scrollVelocity, [-1800, 0, 1800], [6, 0, -6], {
    clamp: true,
  })
  const bendShiftX = useSpring(rawShiftX, {
    stiffness: 170,
    damping: 22,
    mass: 0.5,
  })

  // Wheel rotation synced to showcase card flow
  const helmRotation = useTransform(smoothProgress, [0, 1], [0, -360])

  // Subtle hand oscillation as the pirate steers
  const handsBobY = useTransform(smoothProgress, (p) => Math.sin(p * Math.PI * 8) * 2.5)
  const captainBobY = useTransform(smoothProgress, (p) => Math.sin(p * Math.PI * 6) * 1.5)

  return (
    <motion.div
      ref={containerRef}
      style={{ rotate: bendRotate, x: bendShiftX }}
      className={
        isActive
          ? "pointer-events-none relative flex origin-bottom items-end justify-center select-none will-change-transform"
          : "pointer-events-none relative flex origin-bottom items-end justify-center select-none"
      }
    >
      <svg
        viewBox="0 0 320 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-[140px] sm:w-[160px] md:w-[180px] md:drop-shadow-[0_8px_18px_rgba(17,19,21,0.10)]"
        role="img"
        aria-label="Vectorized pirate captain with a black cap steering a ship wheel on a pirate ship"
      >
        <defs>
          <linearGradient id="blackHatMain" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3F3F46" />
            <stop offset="55%" stopColor="#18181B" />
            <stop offset="100%" stopColor="#09090B" />
          </linearGradient>
          <linearGradient id="blackHatBrim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#52525B" />
            <stop offset="100%" stopColor="#18181B" />
          </linearGradient>
          <linearGradient id="goldTrim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FCD34D" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <linearGradient id="woodMain" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A16836" />
            <stop offset="55%" stopColor="#7C4D25" />
            <stop offset="100%" stopColor="#5C3618" />
          </linearGradient>
          <linearGradient id="hullWood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8B5A2B" />
            <stop offset="100%" stopColor="#5C3618" />
          </linearGradient>
          <linearGradient id="vestLeather" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7C523B" />
            <stop offset="100%" stopColor="#4E3222" />
          </linearGradient>
          <clipPath id="bandanaClip">
            <path d="M122 88 C138 76 182 76 198 88 L196 101 C180 91 140 91 124 101 Z" />
          </clipPath>
          <clipPath id="shirtCenterClip">
            <path d="M126 136 L194 136 L190 198 L130 198 Z" />
          </clipPath>
          <clipPath id="waterClip">
            <rect x="12" y="228" width="296" height="32" rx="14" />
          </clipPath>
        </defs>

        {/* Floating Ship & Captain Group */}
        <motion.g
          animate={isActive ? { y: [0, -2, 0] } : false}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        >

        {/* ==================== SHIP BACKGROUND (MAST & RAILING) ==================== */}
        {/* Subtle Rear Mast & Sail Hint */}
        <rect x="64" y="64" width="8" height="128" rx="3" fill="#6E4420" stroke="#3E230E" strokeWidth="1.6" />
        <path
          d="M72 72 Q96 86 94 128 L72 132 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1.4"
          fillOpacity="0.9"
        />
        {/* Small Mast Pennant */}
        <path d="M72 64 L92 69 L72 74 Z" fill="#18181B" />

        {/* Ship Quarterdeck Wooden Railing Behind Pirate */}
        <path
          d="M52 174 L268 174 L268 182 L52 182 Z"
          fill="#7C4D25"
          stroke="#3E230E"
          strokeWidth="1.6"
        />
        {/* Railing Balusters */}
        {[64, 92, 228, 256].map((bx) => (
          <rect
            key={bx}
            x={bx}
            y="182"
            width="7"
            height="28"
            fill="#6E4420"
            stroke="#3E230E"
            strokeWidth="1.4"
          />
        ))}
        {/* Stern Lanterns */}
        <rect x="46" y="156" width="12" height="16" rx="2" fill="#FDE68A" stroke="#78350F" strokeWidth="1.5" />
        <path d="M44 156 L52 149 L60 156 Z" fill="#451A03" />
        <rect x="262" y="156" width="12" height="16" rx="2" fill="#FDE68A" stroke="#78350F" strokeWidth="1.5" />
        <path d="M260 156 L268 149 L276 156 Z" fill="#451A03" />

        {/* ==================== PIRATE CAPTAIN (BEHIND WHEEL) ==================== */}
        <motion.g style={{ y: captainBobY }}>
          {/* Bandana Tails */}
          <path
            d="M123 96 C113 93 105 97 102 103 C109 104 116 102 123 100 Z"
            fill="#DC2626"
            stroke="#291A12"
            strokeWidth="1.5"
          />
          <path
            d="M122 100 C114 104 110 110 112 115 C118 112 121 107 124 102 Z"
            fill="#B91C1C"
            stroke="#291A12"
            strokeWidth="1.5"
          />

          {/* Torso Behind Wheel */}
          <g clipPath="url(#shirtCenterClip)">
            <rect x="124" y="135" width="72" height="66" fill="#FFFFFF" />
            <rect x="124" y="140" width="72" height="7" fill="#DC2626" />
            <rect x="124" y="154" width="72" height="7" fill="#DC2626" />
            <rect x="124" y="168" width="72" height="7" fill="#DC2626" />
            <rect x="124" y="182" width="72" height="7" fill="#DC2626" />
          </g>
          {/* Leather Vest */}
          <path
            d="M126 136 L148 136 L146 196 L128 196 Z"
            fill="url(#vestLeather)"
            stroke="#291A12"
            strokeWidth="1.8"
          />
          <path
            d="M194 136 L172 136 L174 196 L192 196 Z"
            fill="url(#vestLeather)"
            stroke="#291A12"
            strokeWidth="1.8"
          />

          {/* Left & Right Arms Reaching Out to Wheel Sides */}
          <path
            d="M128 142 C112 146 106 156 112 164 L120 158 C117 154 121 150 130 148 Z"
            fill="#FFFFFF"
            stroke="#291A12"
            strokeWidth="1.6"
          />
          <path
            d="M192 142 C208 146 214 156 208 164 L200 158 C203 154 199 150 190 148 Z"
            fill="#FFFFFF"
            stroke="#291A12"
            strokeWidth="1.6"
          />

          {/* Ears */}
          <circle cx="123" cy="111" r="6.5" fill="#F4A27E" stroke="#291A12" strokeWidth="1.6" />
          <circle cx="197" cy="111" r="6.5" fill="#F4A27E" stroke="#291A12" strokeWidth="1.6" />

          {/* Face */}
          <ellipse cx="160" cy="110" rx="35" ry="30" fill="#FBC6A4" stroke="#291A12" strokeWidth="1.8" />

          {/* Ginger Beard */}
          <path
            d="M126 112 C125 135 140 150 160 150 C180 150 195 135 194 112 C189 120 180 123 172 121 C167 119 165 116 160 116 C155 116 153 119 148 121 C140 123 131 120 126 112 Z"
            fill="#B45309"
            stroke="#291A12"
            strokeWidth="1.8"
          />
          {/* Smile & Mustache */}
          <path d="M147 125 Q160 137 173 125 Q160 127 147 125 Z" fill="#451A03" />
          <path d="M152 126 Q160 128 168 126" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M144 123 C150 118 157 119 160 122 C163 119 170 118 176 123"
            stroke="#92400E"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Nose & Cheeks */}
          <ellipse cx="141" cy="114" rx="4.5" ry="2.5" fill="#F87171" fillOpacity="0.28" />
          <ellipse cx="179" cy="114" rx="4.5" ry="2.5" fill="#F87171" fillOpacity="0.28" />
          <ellipse cx="160" cy="114" rx="6.5" ry="4.5" fill="#F4A27E" stroke="#C27858" strokeWidth="1" />

          {/* Right Eye */}
          <circle cx="174" cy="105" r="3.4" fill="#111827" />
          <circle cx="175" cy="103.8" r="1.1" fill="#FFFFFF" />
          <path d="M169 98 Q174 96 180 98" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />

          {/* Left Eyepatch */}
          <path d="M126 100 L187 95" stroke="#111827" strokeWidth="1.8" />
          <path
            d="M137 102 C137 98 153 98 153 103 C153 112 149 116 145 116 C140 116 137 111 137 102 Z"
            fill="#111827"
          />

          {/* Red & White Striped Bandana */}
          <g clipPath="url(#bandanaClip)">
            <rect x="120" y="74" width="82" height="30" fill="#FFFFFF" />
            <rect x="126" y="74" width="8" height="30" fill="#DC2626" />
            <rect x="142" y="74" width="8" height="30" fill="#DC2626" />
            <rect x="158" y="74" width="8" height="30" fill="#DC2626" />
            <rect x="174" y="74" width="8" height="30" fill="#DC2626" />
            <rect x="190" y="74" width="8" height="30" fill="#DC2626" />
          </g>
          <path
            d="M122 88 C138 76 182 76 198 88 L196 101 C180 91 140 91 124 101 Z"
            stroke="#291A12"
            strokeWidth="1.6"
            fill="none"
          />

          {/* BLACK PIRATE TRICORNE CAP */}
          {/* Red Feather */}
          <path
            d="M120 67 C106 54 88 53 81 61 C84 70 102 75 119 74 Z"
            fill="#DC2626"
            stroke="#7F1D1D"
            strokeWidth="1.5"
          />
          {/* Black Hat Body */}
          <path
            d="M115 82 C99 76 94 61 105 53 C118 44 133 56 139 48 C149 35 172 35 182 48 C188 56 204 44 215 53 C226 62 220 77 203 83 C182 90 137 90 115 82 Z"
            fill="url(#blackHatMain)"
            stroke="#09090B"
            strokeWidth="1.8"
          />
          <path
            d="M117 80 C139 69 182 69 203 80 C184 91 137 91 117 80 Z"
            fill="url(#blackHatBrim)"
            stroke="#09090B"
            strokeWidth="1.5"
          />
          {/* Gold Trim */}
          <path
            d="M102 59 C110 47 131 56 139 48 C149 37 172 37 182 48 C190 56 210 47 217 59"
            stroke="url(#goldTrim)"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Naasmind Brand Mark on Hat */}
          <g transform="translate(160, 57) scale(0.62) translate(-16, -16)">
            <polygon
              points="6,6.4 8.2,6.4 16.4,14.6 11.8,19.2 6,13.4"
              fill="#FFFFFF"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <polygon
              points="6,17.4 6,26 14.6,26"
              fill="#22C55E"
              stroke="#22C55E"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <polygon
              points="25,6 26,6 26,13.2 15.8,23.4 12.2,19.8 25,7"
              fill="#00EA6A"
              stroke="#00EA6A"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <polygon
              points="16,26 26,26 26,16"
              fill="#FFFFFF"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </g>
        </motion.g>

        {/* ==================== SHIP WHEEL IN FRONT OF PIRATE ==================== */}
        {/* Pedestal Post */}
        <path
          d="M144 216 L150 172 L170 172 L176 216 Z"
          fill="url(#woodMain)"
          stroke="#3E230E"
          strokeWidth="1.8"
        />
        {/* Anchor Emblem */}
        <g transform="translate(160, 198)">
          <circle cx="0" cy="-5" r="2.2" stroke="url(#goldTrim)" strokeWidth="1.6" fill="none" />
          <path d="M0 -3 L0 6 M-4 -1 L4 -1" stroke="url(#goldTrim)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M-5.5 3 C-4 7.5 4 7.5 5.5 3" stroke="url(#goldTrim)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </g>

        {/* Rotating Ship Wheel (Centered at 160, 166) */}
        <g transform="translate(160, 166)">
          <motion.g style={{ rotate: helmRotation }}>
            {SPOKE_ANGLES.map((deg) => (
              <g key={deg} transform={`rotate(${deg})`}>
                <rect
                  x="-3"
                  y="-45"
                  width="6"
                  height="38"
                  rx="1.5"
                  fill="url(#woodMain)"
                  stroke="#3E230E"
                  strokeWidth="1.4"
                />
                <path
                  d="M-3.5 -48 L-2.2 -61 C-2.2 -63.5 2.2 -63.5 2.2 -61 L3.5 -48 Z"
                  fill="#A16836"
                  stroke="#3E230E"
                  strokeWidth="1.4"
                />
                <circle cx="0" cy="-62" r="3.4" fill="#7C4D25" stroke="#3E230E" strokeWidth="1.2" />
              </g>
            ))}

            {/* Outer Rim */}
            <circle cx="0" cy="0" r="44" stroke="#3E230E" strokeWidth="12" fill="none" />
            <circle cx="0" cy="0" r="44" stroke="url(#woodMain)" strokeWidth="9" fill="none" />
            <circle cx="0" cy="0" r="44" stroke="#B87A45" strokeWidth="1.5" strokeOpacity="0.45" fill="none" />

            {/* Brass Rivets */}
            {SPOKE_ANGLES.map((deg) => (
              <circle
                key={`rivet-${deg}`}
                cx={Math.sin((deg * Math.PI) / 180) * 44}
                cy={-Math.cos((deg * Math.PI) / 180) * 44}
                r="1.9"
                fill="#FBBF24"
                stroke="#78350F"
                strokeWidth="0.7"
              />
            ))}

            {/* Center Hub */}
            <circle cx="0" cy="0" r="10.5" fill="url(#woodMain)" stroke="#3E230E" strokeWidth="1.6" />
            <circle cx="0" cy="0" r="6.5" fill="url(#goldTrim)" stroke="#3E230E" strokeWidth="1.3" />
            <circle cx="0" cy="0" r="2.4" fill="#78350F" />
          </motion.g>
        </g>

        {/* Pirate Hands Gripping Left & Right of the Wheel */}
        <motion.g style={{ y: handsBobY }}>
          <circle cx="114" cy="162" r="7.5" fill="#FBC6A4" stroke="#291A12" strokeWidth="1.8" />
          <circle cx="206" cy="162" r="7.5" fill="#FBC6A4" stroke="#291A12" strokeWidth="1.8" />
        </motion.g>

        {/* ==================== SHIP HULL & WAVES ==================== */}
        {/* Ship Wooden Hull */}
        <path
          d="M28 206 C70 214 250 214 292 206 L274 238 C220 245 100 245 46 238 Z"
          fill="url(#hullWood)"
          stroke="#3E230E"
          strokeWidth="2"
        />
        {/* Hull Gold Accent Stripe */}
        <path
          d="M36 216 Q160 223 284 216"
          stroke="url(#goldTrim)"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        {/* Hull Plank Lines */}
        <path
          d="M42 227 Q160 234 278 227"
          stroke="#3E230E"
          strokeWidth="1.4"
          strokeOpacity="0.55"
          fill="none"
        />
        </motion.g>

        {/* ==================== ANIMATED VECTORIZED OCEAN WAVES ==================== */}
        <g clipPath="url(#waterClip)">
          {/* Back Wave Layer (seamless 48px period) */}
          <motion.path
            d="M -48 241 Q -36 234 -24 241 T 0 241 T 24 241 T 48 241 T 72 241 T 96 241 T 120 241 T 144 241 T 168 241 T 192 241 T 216 241 T 240 241 T 264 241 T 288 241 T 312 241 T 336 241 T 360 241 L 360 264 L -48 264 Z"
            fill="#38BDF8"
            fillOpacity="0.28"
            animate={isActive ? { x: [0, -48] } : false}
            transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
          />

          {/* Mid Wave Layer (counter-flow subtle swell) */}
          <motion.path
            d="M -48 244 Q -36 237 -24 244 T 0 244 T 24 244 T 48 244 T 72 244 T 96 244 T 120 244 T 144 244 T 168 244 T 192 244 T 216 244 T 240 244 T 264 244 T 288 244 T 312 244 T 336 244 T 360 244 L 360 264 L -48 264 Z"
            fill="#0EA5E9"
            fillOpacity="0.32"
            animate={isActive ? { x: [-48, 0], y: [0, 1.2, 0] } : false}
            transition={{
              x: { duration: 3.1, repeat: Infinity, ease: "linear" },
              y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
            }}
          />

          {/* Foreground Wave Crest & Foam Highlight */}
          <motion.g
            animate={isActive ? { x: [0, -48], y: [0, -1, 0] } : false}
            transition={{
              x: { duration: 1.9, repeat: Infinity, ease: "linear" },
              y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <path
              d="M -48 247 Q -36 241 -24 247 T 0 247 T 24 247 T 48 247 T 72 247 T 96 247 T 120 247 T 144 247 T 168 247 T 192 247 T 216 247 T 240 247 T 264 247 T 288 247 T 312 247 T 336 247 T 360 247"
              stroke="#0284C7"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M -48 245.5 Q -36 239.5 -24 245.5 T 0 245.5 T 24 245.5 T 48 245.5 T 72 245.5 T 96 245.5 T 120 245.5 T 144 245.5 T 168 245.5 T 192 245.5 T 216 245.5 T 240 245.5 T 264 245.5 T 288 245.5 T 312 245.5 T 336 245.5 T 360 245.5"
              stroke="#E0F2FE"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeDasharray="10 14"
              fill="none"
            />
          </motion.g>
        </g>
      </svg>
    </motion.div>
  )
}
