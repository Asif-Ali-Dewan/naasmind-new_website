import { motion } from "motion/react"

interface FooterCastlesProps {
  uidPrefix: string
}

/**
 * Miniature vector 17th-century European stone château/fortress.
 * Intentionally compact at 1x while packed with fine ashlar masonry, dormer windows,
 * portcullis chains, and animated heraldic banners for 2.4x lens inspection.
 */
function SeventeenthCenturyCastle({ uidPrefix }: { uidPrefix: string }) {
  const roofGrad = `${uidPrefix}-c17-roof`
  const stoneGrad = `${uidPrefix}-c17-stone`
  const torchGlow = `${uidPrefix}-c17-torch`

  return (
    <div
      data-castle="17th-century"
      className="pointer-events-auto relative select-none"
      aria-label="Miniature 17th-century stone castle"
    >
      <svg
        viewBox="0 0 180 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[68px] w-[88px] overflow-visible drop-shadow-[0_3px_6px_rgba(11,18,21,0.18)] sm:h-[78px] sm:w-[102px]"
      >
        <defs>
          <linearGradient id={stoneGrad} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E2DCD0" />
            <stop offset="100%" stopColor="#B8AFA0" />
          </linearGradient>
          <linearGradient id={roofGrad} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <radialGradient id={torchGlow} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE047" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Faint Chimney Smoke Wisps */}
        <motion.circle
          cx="108"
          cy="22"
          r="2.2"
          fill="#FFFFFF"
          animate={{ y: [0, -10], opacity: [0.55, 0], scale: [0.8, 1.6] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
        />
        <motion.circle
          cx="111"
          cy="24"
          r="1.6"
          fill="#FFFFFF"
          animate={{ y: [0, -12], opacity: [0.45, 0], scale: [0.7, 1.5] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeOut", delay: 1.2 }}
        />

        {/* Craggy Stone Promontory & Foliage */}
        <path
          d="M10 124 L26 111 L48 114 L92 110 L138 113 L164 119 L174 128 L6 128 Z"
          fill="#475569"
          stroke="#1E293B"
          strokeWidth="1.1"
        />
        <path d="M18 124 L34 115 L52 124 Z" fill="#334155" />
        <path d="M132 124 L148 115 L162 124 Z" fill="#334155" />
        {/* Tiny Pine Trees */}
        <path d="M16 121 L20 107 L24 121 Z" fill="#065F46" stroke="#0B1215" strokeWidth="0.6" />
        <path d="M153 122 L158 106 L163 122 Z" fill="#065F46" stroke="#0B1215" strokeWidth="0.6" />

        {/* Left & Right Curtain Walls */}
        <rect x="34" y="76" width="112" height="40" fill={`url(#${stoneGrad})`} stroke="#1E293B" strokeWidth="1.2" />
        {/* Fine Stone Ashlar Courses */}
        <g stroke="#64748B" strokeWidth="0.55" strokeOpacity="0.65">
          <line x1="34" y1="84" x2="146" y2="84" />
          <line x1="34" y1="92" x2="146" y2="92" />
          <line x1="34" y1="100" x2="146" y2="100" />
          <line x1="34" y1="108" x2="146" y2="108" />
          <line x1="48" y1="76" x2="48" y2="84" />
          <line x1="60" y1="84" x2="60" y2="92" />
          <line x1="120" y1="84" x2="120" y2="92" />
          <line x1="132" y1="76" x2="132" y2="84" />
        </g>

        {/* Curtain Wall Battlements */}
        <path
          d="M34 76 L34 71 L41 71 L41 76 L47 76 L47 71 L54 71 L54 76 L126 76 L126 71 L133 71 L133 76 L139 76 L139 71 L146 71 L146 76"
          fill="#CFC7B8"
          stroke="#1E293B"
          strokeWidth="1"
        />

        {/* Central 17th-Century Keep */}
        <rect x="64" y="44" width="52" height="72" fill={`url(#${stoneGrad})`} stroke="#1E293B" strokeWidth="1.3" />
        {/* Keep Rusticated Quoins & Pediment Crest */}
        <g stroke="#64748B" strokeWidth="0.6" strokeOpacity="0.7">
          <line x1="64" y1="53" x2="116" y2="53" />
          <line x1="64" y1="62" x2="116" y2="62" />
          <line x1="64" y1="71" x2="116" y2="71" />
        </g>
        {/* Pitched Slate Château Roof + Chimneys */}
        <rect x="105" y="25" width="6" height="12" fill="#475569" stroke="#1E293B" strokeWidth="0.9" />
        <polygon points="60,44 74,24 106,24 120,44" fill={`url(#${roofGrad})`} stroke="#0F172A" strokeWidth="1.2" />
        {/* Roof Iron Finials */}
        <line x1="74" y1="24" x2="74" y2="14" stroke="#0F172A" strokeWidth="1.1" />
        <line x1="106" y1="24" x2="106" y2="16" stroke="#0F172A" strokeWidth="1.1" />
        {/* Tiny Dormer Windows in Slate Roof */}
        <polygon points="78,39 81,32 84,39" fill="#E2DCD0" stroke="#1E293B" strokeWidth="0.7" />
        <rect x="79.5" y="36" width="3" height="3" fill="#FDE047" />
        <polygon points="96,39 99,32 102,39" fill="#E2DCD0" stroke="#1E293B" strokeWidth="0.7" />
        <rect x="97.5" y="36" width="3" height="3" fill="#FDE047" />

        {/* Mullioned Château Windows */}
        {[72, 87, 102].map((wx) => (
          <g key={wx}>
            <rect x={wx} y="51" width="6" height="10" rx="1" fill="#1E293B" />
            <rect x={wx + 0.8} y="52" width="4.4" height="8" fill="#FBBF24" fillOpacity="0.82" />
            <line x1={wx + 3} y1="51.5" x2={wx + 3} y2="60.5" stroke="#1E293B" strokeWidth="0.7" />
            <line x1={wx + 0.5} y1="56" x2={wx + 5.5} y2="56" stroke="#1E293B" strokeWidth="0.7" />
          </g>
        ))}

        {/* Clock / Emblem Cartouche */}
        <circle cx="90" cy="70" r="4.5" fill="#F8FAFC" stroke="#1E293B" strokeWidth="0.9" />
        <path d="M90 67.5 L90 70 L92 71" stroke="#1E293B" strokeWidth="0.8" strokeLinecap="round" />

        {/* Left & Right Round Bastion Towers */}
        {[
          { x: 24, flagDelay: 0 },
          { x: 134, flagDelay: 0.45 },
        ].map(({ x, flagDelay }) => (
          <g key={x}>
            <rect x={x} y="54" width="22" height="63" fill={`url(#${stoneGrad})`} stroke="#1E293B" strokeWidth="1.2" />
            {/* Machicolation Corbels */}
            <rect x={x - 1.5} y="50" width="25" height="5" fill="#BFB7A8" stroke="#1E293B" strokeWidth="1" />
            {/* Conical Slate Spire */}
            <polygon
              points={`${x - 3},50 ${x + 11},24 ${x + 25},50`}
              fill={`url(#${roofGrad})`}
              stroke="#0F172A"
              strokeWidth="1.2"
            />
            {/* Spire Mast & Fluttering Heraldic Pennant */}
            <line x1={x + 11} y1="24" x2={x + 11} y2="11" stroke="#0F172A" strokeWidth="1.1" />
            <motion.path
              d={`M${x + 11} 12 Q${x + 17} 10 ${x + 23} 13 Q${x + 17} 16 ${x + 11} 16 Z`}
              fill="#DC2626"
              stroke="#7F1D1D"
              strokeWidth="0.5"
              animate={{
                d: [
                  `M${x + 11} 12 Q${x + 17} 10 ${x + 23} 13 Q${x + 17} 16 ${x + 11} 16 Z`,
                  `M${x + 11} 12 Q${x + 17} 14 ${x + 23} 11 Q${x + 17} 15 ${x + 11} 16 Z`,
                  `M${x + 11} 12 Q${x + 17} 10 ${x + 23} 13 Q${x + 17} 16 ${x + 11} 16 Z`,
                ],
              }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: flagDelay }}
            />
            {/* Arrow Slits & Tower Windows */}
            <rect x={x + 9.5} y="62" width="3" height="8" rx="1.5" fill="#1E293B" />
            <rect x={x + 9.5} y="79" width="3" height="9" rx="1.5" fill="#FBBF24" stroke="#1E293B" strokeWidth="0.8" />
          </g>
        ))}

        {/* Arched Portcullis Gatehouse + Iron Grille + Twin Lanterns */}
        <path
          d="M78 116 L78 93 C78 83 102 83 102 93 L102 116 Z"
          fill="#1E293B"
          stroke="#0F172A"
          strokeWidth="1.2"
        />
        {/* Raised Portcullis Gate Bars */}
        <g stroke="#94A3B8" strokeWidth="0.75">
          <line x1="83" y1="88" x2="83" y2="103" />
          <line x1="87.5" y1="86" x2="87.5" y2="103" />
          <line x1="92.5" y1="86" x2="92.5" y2="103" />
          <line x1="97" y1="88" x2="97" y2="103" />
          <line x1="79" y1="93" x2="101" y2="93" />
          <line x1="79" y1="98" x2="101" y2="98" />
        </g>
        {/* Warm Inner Hallway Light */}
        <path d="M84 116 L84 103 L96 103 L96 116 Z" fill="#F59E0B" fillOpacity="0.65" />
        {/* Drawbridge Slats & Chains */}
        <polygon points="77,116 103,116 107,125 73,125" fill="#78350F" stroke="#451A03" strokeWidth="0.9" />
        <line x1="78" y1="104" x2="74" y2="122" stroke="#64748B" strokeWidth="0.8" />
        <line x1="102" y1="104" x2="106" y2="122" stroke="#64748B" strokeWidth="0.8" />
        {/* Animated Sconce Lantern Glows */}
        <motion.circle
          cx="73"
          cy="97"
          r="5"
          fill={`url(#${torchGlow})`}
          animate={{ opacity: [0.6, 1, 0.7] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <motion.circle
          cx="107"
          cy="97"
          r="5"
          fill={`url(#${torchGlow})`}
          animate={{ opacity: [0.95, 0.55, 0.9] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <circle cx="73" cy="97" r="1.4" fill="#FDE047" />
        <circle cx="107" cy="97" r="1.4" fill="#FDE047" />
      </svg>
    </div>
  )
}

/**
 * Miniature animated-movie storybook sky castle.
 * Swooping fairytale spires, rose stained-glass window, sky bridge, observatory dome,
 * and floating animated magic sparkles revealed cleanly under magnification.
 */
function AnimatedStorybookCastle({ uidPrefix }: { uidPrefix: string }) {
  const spireGrad = `${uidPrefix}-ani-spire`
  const wallGrad = `${uidPrefix}-ani-wall`
  const magicGlow = `${uidPrefix}-ani-magic`

  return (
    <div
      data-castle="animated"
      className="pointer-events-auto relative select-none"
      aria-label="Miniature animated storybook castle"
    >
      <svg
        viewBox="0 0 180 148"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[72px] w-[88px] overflow-visible drop-shadow-[0_3px_8px_rgba(11,18,21,0.18)] sm:h-[82px] sm:w-[104px]"
      >
        <defs>
          <linearGradient id={wallGrad} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FAF8F5" />
            <stop offset="100%" stopColor="#DDD6FE" />
          </linearGradient>
          <linearGradient id={spireGrad} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="55%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1E3A8A" />
          </linearGradient>
          <radialGradient id={magicGlow} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE047" stopOpacity="1" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Animated Floating Magic Sparkle Motes */}
        {[
          { cx: 52, cy: 26, delay: 0 },
          { cx: 126, cy: 20, delay: 0.9 },
          { cx: 90, cy: 7, delay: 0.4 },
        ].map((mote, i) => (
          <motion.circle
            key={i}
            cx={mote.cx}
            cy={mote.cy}
            r="2.2"
            fill={`url(#${magicGlow})`}
            animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4], scale: [0.8, 1.35, 0.8] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: mote.delay }}
          />
        ))}

        {/* Terraced Storybook Hill + Swirling Cloud Base */}
        <path
          d="M14 130 C32 114 58 118 90 112 C124 118 148 114 168 130 Z"
          fill="#6366F1"
          fillOpacity="0.28"
          stroke="#1E293B"
          strokeWidth="1"
        />
        <path
          d="M6 135 C22 126 38 128 50 133 C66 125 84 127 98 132 C116 124 140 126 174 135 Z"
          fill="#FFFFFF"
          fillOpacity="0.72"
        />

        {/* Arched Colonnade Sky-Bridge Linking Left Turret to Center Keep */}
        <rect x="46" y="76" width="24" height="12" fill={`url(#${wallGrad})`} stroke="#1E293B" strokeWidth="1" />
        <path d="M46 88 C52 80 64 80 70 88" fill="#1E293B" fillOpacity="0.22" stroke="#1E293B" strokeWidth="0.9" />
        <line x1="52" y1="78" x2="52" y2="83" stroke="#1E293B" strokeWidth="0.8" />
        <line x1="58" y1="78" x2="58" y2="83" stroke="#1E293B" strokeWidth="0.8" />
        <line x1="64" y1="78" x2="64" y2="83" stroke="#1E293B" strokeWidth="0.8" />

        {/* Left Curved Fairytale Turret */}
        <rect x="28" y="64" width="20" height="60" rx="2" fill={`url(#${wallGrad})`} stroke="#1E293B" strokeWidth="1.2" />
        {/* Helical Ribbon Trim */}
        <path d="M28 84 Q38 78 48 84 M28 100 Q38 94 48 100" stroke="#818CF8" strokeWidth="0.9" />
        <path d="M24 64 Q38 40 38 30 Q38 40 52 64 Z" fill={`url(#${spireGrad})`} stroke="#0F172A" strokeWidth="1.1" />
        <circle cx="38" cy="29" r="1.8" fill="#FACC15" />
        <rect x="35.5" y="70" width="5" height="9" rx="2.5" fill="#FBBF24" stroke="#1E293B" strokeWidth="0.8" />

        {/* Right Observatory & Bell Spire */}
        <rect x="130" y="62" width="22" height="62" rx="2" fill={`url(#${wallGrad})`} stroke="#1E293B" strokeWidth="1.2" />
        {/* Brass Observatory Dome */}
        <path d="M128 62 C128 45 154 45 154 62 Z" fill={`url(#${spireGrad})`} stroke="#0F172A" strokeWidth="1.1" />
        <line x1="141" y1="49" x2="141" y2="39" stroke="#0F172A" strokeWidth="1.1" />
        {/* Golden Weathervane Crescent */}
        <circle cx="141" cy="38" r="2.2" fill="#FACC15" stroke="#854D0E" strokeWidth="0.5" />
        <path d="M137 74 C137 69 145 69 145 74 L145 83 L137 83 Z" fill="#38BDF8" stroke="#1E293B" strokeWidth="0.8" />

        {/* Central Grand Cathedral Citadel */}
        <rect x="66" y="54" width="48" height="72" fill={`url(#${wallGrad})`} stroke="#1E293B" strokeWidth="1.3" />
        {/* Flanking Slender Needle Turrets */}
        <rect x="61" y="42" width="11" height="82" fill={`url(#${wallGrad})`} stroke="#1E293B" strokeWidth="1.1" />
        <polygon points="59,42 66.5,20 74,42" fill={`url(#${spireGrad})`} stroke="#0F172A" strokeWidth="1.1" />
        <rect x="108" y="42" width="11" height="82" fill={`url(#${wallGrad})`} stroke="#1E293B" strokeWidth="1.1" />
        <polygon points="106,42 113.5,20 121,42" fill={`url(#${spireGrad})`} stroke="#0F172A" strokeWidth="1.1" />

        {/* Central Swooping Main Fairytale Spire */}
        <path d="M74 54 C84 36 88 22 90 9 C92 22 96 36 106 54 Z" fill={`url(#${spireGrad})`} stroke="#0F172A" strokeWidth="1.2" />
        {/* Animated Golden Crown Pennant */}
        <line x1="90" y1="9" x2="90" y2="2" stroke="#0F172A" strokeWidth="1" />
        <motion.path
          d="M90 3 Q96 1 101 4 Q96 7 90 7 Z"
          fill="#FACC15"
          stroke="#854D0E"
          strokeWidth="0.45"
          animate={{
            d: [
              "M90 3 Q96 1 101 4 Q96 7 90 7 Z",
              "M90 3 Q96 5 101 2 Q96 6 90 7 Z",
              "M90 3 Q96 1 101 4 Q96 7 90 7 Z",
            ],
          }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Balcony Cornice & Ornate Rose Stained-Glass Window */}
        <rect x="70" y="54" width="40" height="4" rx="1" fill="#C7D2FE" stroke="#1E293B" strokeWidth="0.9" />
        <circle cx="90" cy="74" r="9.5" fill="#1E293B" stroke="#0F172A" strokeWidth="1" />
        <circle cx="90" cy="74" r="7.5" fill="#38BDF8" fillOpacity="0.85" />
        <circle cx="90" cy="74" r="4" fill="#FDE047" />
        {/* Rose Window Mullion Spokes */}
        <g stroke="#1E293B" strokeWidth="0.7">
          <line x1="90" y1="65" x2="90" y2="83" />
          <line x1="81" y1="74" x2="99" y2="74" />
          <line x1="83.5" y1="67.5" x2="96.5" y2="80.5" />
          <line x1="96.5" y1="67.5" x2="83.5" y2="80.5" />
        </g>

        {/* Grand Illuminated Storybook Portal */}
        <path
          d="M80 126 L80 100 C80 90 100 90 100 100 L100 126 Z"
          fill="#F59E0B"
          stroke="#1E293B"
          strokeWidth="1.2"
        />
        <path d="M84 126 L84 103 C84 96 96 96 96 103 L96 126 Z" fill="#FEF08A" />
        {/* Tiny Stepped Entry Stairs */}
        <rect x="78" y="123" width="24" height="3" fill="#CBD5E1" stroke="#1E293B" strokeWidth="0.7" />
        <rect x="75" y="126" width="30" height="3.5" fill="#94A3B8" stroke="#1E293B" strokeWidth="0.7" />
      </svg>
    </div>
  )
}

/**
 * Miniature paired architectural landmarks tucked cleanly along the Footer wordmark skyline:
 * left-of-center 17th-century stone château and right-of-center animated storybook castle.
 */
export function FooterCastles({ uidPrefix }: FooterCastlesProps) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-2 z-20 mx-auto flex max-w-[1440px] items-end justify-between px-4 sm:px-10">
      <SeventeenthCenturyCastle uidPrefix={uidPrefix} />
      <AnimatedStorybookCastle uidPrefix={uidPrefix} />
    </div>
  )
}
