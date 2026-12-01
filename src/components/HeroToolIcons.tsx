import { Fragment } from "react"

export interface HeroToolDefinition {
  id: string
  name: string
  accent: string
}

export const HERO_TOOLS: readonly HeroToolDefinition[] = [
  { id: "docker", name: "Docker", accent: "#2496ED" },
  { id: "gemini", name: "Gemini", accent: "#4285F4" },
  { id: "claude", name: "Claude AI", accent: "#D97757" },
  { id: "kubernetes", name: "Kubernetes", accent: "#326CE5" },
  { id: "chatgpt", name: "ChatGPT", accent: "#10A37F" },
  { id: "figma", name: "Figma", accent: "#A259FF" },
  { id: "zapier", name: "Zapier", accent: "#FF4F00" },
  { id: "make", name: "Make", accent: "#8B5CF6" },
  { id: "n8n", name: "n8n", accent: "#EA4B71" },
  { id: "webflow", name: "Webflow", accent: "#146EF5" },
  { id: "gitlab", name: "GitLab", accent: "#FC6D26" },
  { id: "jenkins", name: "Jenkins", accent: "#D33833" },
  { id: "blender", name: "Blender", accent: "#EA7600" },
  { id: "laravel", name: "Laravel", accent: "#FF2D20" },
  { id: "aws-cloud9", name: "AWS Cloud9", accent: "#2563EB" },
  { id: "kintone", name: "Kintone", accent: "#F59E0B" },
  { id: "albato", name: "Albato", accent: "#6366F1" },
  { id: "bolt", name: "Bolt", accent: "#146EF5" },
  { id: "bubble", name: "Bubble", accent: "#1D4ED8" },
  { id: "php", name: "PHP", accent: "#777BB4" },
  { id: "ruby", name: "Ruby", accent: "#CC342D" },
  { id: "unity", name: "Unity", accent: "#111315" },
] as const

/**
 * Pure customizable SVG <symbol> definitions for all Hero bubble tools.
 * Each symbol uses a normalized 64x64 viewBox so it scales cleanly inside the
 * 3D glass orbs and while falling after a bubble pop.
 */
export function HeroToolIconSymbols({ isLight }: { isLight: boolean }) {
  const ink = isLight ? "#14161A" : "#F8FAFC"
  const contrastInk = isLight ? "#FFFFFF" : "#111315"

  return (
    <Fragment>
      {/* Zapier */}
      <symbol id="tool-icon-zapier" viewBox="0 0 64 64">
        <g fill="#FF4F00">
          <rect x="28.5" y="6" width="7" height="17" rx="3.5" />
          <rect x="28.5" y="41" width="7" height="17" rx="3.5" />
          <rect x="6" y="28.5" width="17" height="7" rx="3.5" />
          <rect x="41" y="28.5" width="17" height="7" rx="3.5" />
          <rect x="28.5" y="6" width="7" height="17" rx="3.5" transform="rotate(45 32 32)" />
          <rect x="28.5" y="41" width="7" height="17" rx="3.5" transform="rotate(45 32 32)" />
          <rect x="6" y="28.5" width="17" height="7" rx="3.5" transform="rotate(45 32 32)" />
          <rect x="41" y="28.5" width="17" height="7" rx="3.5" transform="rotate(45 32 32)" />
        </g>
        <circle cx="32" cy="32" r="5.5" fill={contrastInk} opacity="0.9" />
      </symbol>

      {/* Make */}
      <symbol id="tool-icon-make" viewBox="0 0 64 64">
        <rect x="11" y="16" width="10" height="32" rx="3" transform="rotate(-14 16 32)" fill="#B026FF" />
        <rect x="27" y="13" width="10" height="38" rx="3" transform="rotate(-4 32 32)" fill="#7C3AED" />
        <rect x="43" y="16" width="10" height="32" rx="3" transform="rotate(8 48 32)" fill="#5B21B6" />
      </symbol>

      {/* Kintone */}
      <symbol id="tool-icon-kintone" viewBox="0 0 64 64">
        <polygon points="32,8 53,20 32,32 11,20" fill="#FBBF24" />
        <polygon points="11,20 32,32 32,56 11,44" fill="#F59E0B" />
        <polygon points="53,20 53,44 32,56 32,32" fill="#D97706" />
        <path
          d="M25 22v20M39 22l-9 10 9 10"
          fill="none"
          stroke={contrastInk}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>

      {/* Albato */}
      <symbol id="tool-icon-albato" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="22" fill="none" stroke="#6366F1" strokeWidth="5" />
        <path
          d="M20 38c3-11 21-15 24-2-2 10-18 11-21 1"
          fill="none"
          stroke="#06B6D4"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <circle cx="22" cy="36" r="4.5" fill="#6366F1" />
        <circle cx="42" cy="28" r="4.5" fill="#06B6D4" />
      </symbol>

      {/* GitLab */}
      <symbol id="tool-icon-gitlab" viewBox="0 0 64 64">
        <polygon points="32,54 22,26 42,26" fill="#E24329" />
        <polygon points="32,54 10,36 22,26" fill="#FC6D26" />
        <polygon points="32,54 54,36 42,26" fill="#FC6D26" />
        <polygon points="10,36 16,12 22,26" fill="#E24329" />
        <polygon points="54,36 48,12 42,26" fill="#E24329" />
        <polygon points="10,36 6,31 16,12" fill="#FCA326" />
        <polygon points="54,36 58,31 48,12" fill="#FCA326" />
      </symbol>

      {/* Jenkins */}
      <symbol id="tool-icon-jenkins" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="22" fill="#D33833" />
        <circle cx="32" cy="27" r="10.5" fill="#FDE68A" />
        <path d="M22 22c0-7 20-7 20 0z" fill={ink} />
        <rect x="19" y="20" width="26" height="3.5" rx="1.75" fill={ink} />
        <polygon points="32,42 23,37 23,47" fill={ink} />
        <polygon points="32,42 41,37 41,47" fill={ink} />
        <circle cx="32" cy="42" r="2.8" fill="#FFFFFF" />
      </symbol>

      {/* Bolt */}
      <symbol id="tool-icon-bolt" viewBox="0 0 64 64">
        <polygon
          points="36,7 14,35 30,35 26,57 50,27 34,27"
          fill="#146EF5"
          stroke={ink}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </symbol>

      {/* AWS Cloud9 */}
      <symbol id="tool-icon-aws-cloud9" viewBox="0 0 64 64">
        <path
          d="M20 45h25a11 11 0 0 0 2-21.8A15 15 0 0 0 18.2 21 12 12 0 0 0 20 45Z"
          fill="#2563EB"
        />
        <circle cx="27" cy="32" r="5.5" fill="none" stroke="#FFFFFF" strokeWidth="3.2" />
        <circle cx="38" cy="30" r="4.8" fill="none" stroke="#FF9900" strokeWidth="3.2" />
        <path
          d="M42.8 30v4.5a5 5 0 0 1-5 5"
          fill="none"
          stroke="#FF9900"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </symbol>

      {/* Webflow */}
      <symbol id="tool-icon-webflow" viewBox="0 0 64 64">
        <rect x="8" y="14" width="48" height="36" rx="10" fill="#146EF5" />
        <path
          d="M46 23l-5.8 18h-5.6l-3.6-11.2L26.5 41h-5.7L16 23h5.7l3 11.4L29 23h4.8l3.5 11.4L40.6 23H46Z"
          fill="#FFFFFF"
        />
      </symbol>

      {/* Figma */}
      <symbol id="tool-icon-figma" viewBox="0 0 64 64">
        <path d="M23 10h9v14.5h-9a7.25 7.25 0 0 1 0-14.5Z" fill="#F24E1E" />
        <path d="M32 10h9a7.25 7.25 0 0 1 0 14.5h-9V10Z" fill="#FF7262" />
        <path d="M23 24.5h9V39h-9a7.25 7.25 0 0 1 0-14.5Z" fill="#A259FF" />
        <circle cx="39.25" cy="31.75" r="7.25" fill="#1ABCFE" />
        <path d="M23 39h9v7.25a7.25 7.25 0 1 1-9-7.25Z" fill="#0ACF83" />
      </symbol>

      {/* Bubble */}
      <symbol id="tool-icon-bubble" viewBox="0 0 64 64">
        <circle cx="24" cy="36" r="14" fill="#1D4ED8" fillOpacity="0.92" />
        <circle cx="42" cy="24" r="11" fill="#38BDF8" fillOpacity="0.9" />
        <circle cx="20" cy="32" r="4" fill="#FFFFFF" fillOpacity="0.85" />
        <circle cx="39" cy="20" r="3" fill="#FFFFFF" fillOpacity="0.85" />
      </symbol>

      {/* PHP */}
      <symbol id="tool-icon-php" viewBox="0 0 64 64">
        <ellipse cx="32" cy="32" rx="26" ry="15" fill="#777BB4" stroke={ink} strokeWidth="2" />
        <path
          d="M15 39l3-14h5.2c3 0 4.5 1.5 4.2 4.2-.3 2.8-2.2 4.3-5.2 4.3h-2.5l-1.1 5.5H15Zm5-8h1.9c1.4 0 2.2-.6 2.4-1.8.1-1-.5-1.6-1.8-1.6h-1.8L20 31Zm9 8 3-14h3.5l-1 4.8h2.6c2.6 0 3.7 1.2 3.3 3.6L39.3 39h-3.5l1-5c.2-1-.2-1.5-1.4-1.5h-1.7L32.4 39H29Zm12 0 3-14h5.2c3 0 4.5 1.5 4.2 4.2-.3 2.8-2.2 4.3-5.2 4.3h-2.5l-1.1 5.5H41Zm5-8h1.9c1.4 0 2.2-.6 2.4-1.8.1-1-.5-1.6-1.8-1.6h-1.8L46 31Z"
          fill="#FFFFFF"
        />
      </symbol>

      {/* Claude */}
      <symbol id="tool-icon-claude" viewBox="0 0 64 64">
        <g stroke="#D97757" strokeWidth="4.6" strokeLinecap="round">
          <line x1="32" y1="8" x2="32" y2="23" />
          <line x1="32" y1="41" x2="32" y2="56" />
          <line x1="8" y1="32" x2="23" y2="32" />
          <line x1="41" y1="32" x2="56" y2="32" />
          <line x1="15" y1="15" x2="25.5" y2="25.5" />
          <line x1="38.5" y1="38.5" x2="49" y2="49" />
          <line x1="49" y1="15" x2="38.5" y2="25.5" />
          <line x1="25.5" y1="38.5" x2="15" y2="49" />
          <line x1="21" y1="10.5" x2="27.5" y2="23.5" />
          <line x1="36.5" y1="40.5" x2="43" y2="53.5" />
          <line x1="53.5" y1="21" x2="40.5" y2="27.5" />
          <line x1="23.5" y1="36.5" x2="10.5" y2="43" />
        </g>
      </symbol>

      {/* ChatGPT / OpenAI */}
      <symbol id="tool-icon-chatgpt" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="23" fill="#10A37F" />
        <g fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinejoin="round">
          <polygon points="32,19 43,25.5 43,38.5 32,45 21,38.5 21,25.5" />
          <path d="M32 13v12M48.5 22.5 38 28.5M48.5 41.5 38 35.5M32 51V39M15.5 41.5 26 35.5M15.5 22.5 26 28.5" strokeLinecap="round" />
        </g>
      </symbol>

      {/* Ruby */}
      <symbol id="tool-icon-ruby" viewBox="0 0 64 64">
        <polygon points="18,14 46,14 55,26 32,53 9,26" fill="#CC342D" />
        <polygon points="18,14 46,14 39,26 25,26" fill="#F87171" />
        <polygon points="25,26 39,26 32,53" fill="#EF4444" />
        <polygon points="9,26 25,26 32,53" fill="#991B1B" />
        <polygon points="39,26 55,26 32,53" fill="#B91C1C" />
      </symbol>

      {/* Unity */}
      <symbol id="tool-icon-unity" viewBox="0 0 64 64">
        <g fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="32,10 51,21 51,43 32,54 13,43 13,21" />
          <path d="M32 10v22l19 11M32 32 13 43M21 16.5 32 23l11-6.5" />
        </g>
      </symbol>

      {/* Laravel */}
      <symbol id="tool-icon-laravel" viewBox="0 0 64 64">
        <g fill="none" stroke="#FF2D20" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round">
          <polygon points="11,16 20,11 29,16 20,21" />
          <polygon points="11,16 20,21 20,43 11,38" />
          <polygon points="20,21 29,16 29,34 40,28 40,47 20,54" />
          <polygon points="40,28 49,23 55,27 46,32" />
          <polygon points="40,28 46,32 46,44 40,47" />
          <polygon points="46,32 55,27 55,39 46,44" />
        </g>
      </symbol>

      {/* n8n */}
      <symbol id="tool-icon-n8n" viewBox="0 0 64 64">
        <path
          d="M16 32h13c4 0 5-10 10-10h9M29 32c4 0 5 10 10 10h9"
          fill="none"
          stroke={ink}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="13" cy="32" r="6" fill="#EA4B71" stroke={ink} strokeWidth="2" />
        <circle cx="29" cy="32" r="5" fill="#FFFFFF" stroke="#EA4B71" strokeWidth="3" />
        <circle cx="49" cy="22" r="6" fill="#EA4B71" stroke={ink} strokeWidth="2" />
        <circle cx="49" cy="42" r="6" fill="#EA4B71" stroke={ink} strokeWidth="2" />
      </symbol>

      {/* Blender */}
      <symbol id="tool-icon-blender" viewBox="0 0 64 64">
        <path
          d="M36 16c9.5 0 17 7.5 17 17s-7.5 17-17 17-17-7.5-17-17c0-3.2.9-6.2 2.4-8.8L10 19M27 20h15M13 31l9-5"
          fill="none"
          stroke="#EA7600"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="36" cy="33" r="10.5" fill="#FFFFFF" />
        <circle cx="36" cy="33" r="6.5" fill="#265787" />
      </symbol>

      {/* Docker */}
      <symbol id="tool-icon-docker" viewBox="0 0 64 64">
        <g fill="#2496ED">
          <rect x="27" y="13" width="6.5" height="6" rx="1" />
          <rect x="12" y="20.5" width="6.5" height="6" rx="1" />
          <rect x="19.5" y="20.5" width="6.5" height="6" rx="1" />
          <rect x="27" y="20.5" width="6.5" height="6" rx="1" />
          <rect x="34.5" y="20.5" width="6.5" height="6" rx="1" />
          <rect x="19.5" y="28" width="6.5" height="6" rx="1" />
          <rect x="27" y="28" width="6.5" height="6" rx="1" />
          <rect x="34.5" y="28" width="6.5" height="6" rx="1" />
          <path d="M8 36h36.5c1.5-4 5.5-5.5 9-4-1.2 4-4.5 6-7 6.8C44 47.2 35.5 52 25 52 13.5 52 7 45.2 8 36Z" />
        </g>
        <circle cx="16.5" cy="41.5" r="1.8" fill="#FFFFFF" />
      </symbol>

      {/* Kubernetes */}
      <symbol id="tool-icon-kubernetes" viewBox="0 0 64 64">
        <polygon
          points="32,8 50.8,17 55.4,37.3 42.4,53.6 21.6,53.6 8.6,37.3 13.2,17"
          fill="#326CE5"
        />
        <g fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round">
          <circle cx="32" cy="32" r="10.5" />
          <circle cx="32" cy="32" r="3.6" fill="#FFFFFF" />
          <line x1="32" y1="15.5" x2="32" y2="28" />
          <line x1="44.8" y1="21.8" x2="35.1" y2="29.5" />
          <line x1="48" y1="35.6" x2="35.8" y2="32.9" />
          <line x1="39.2" y1="46.8" x2="33.7" y2="35.6" />
          <line x1="24.8" y1="46.8" x2="30.3" y2="35.6" />
          <line x1="16" y1="35.6" x2="28.2" y2="32.9" />
          <line x1="19.2" y1="21.8" x2="28.9" y2="29.5" />
        </g>
      </symbol>

      {/* Gemini */}
      <linearGradient id="gemini-star-grad" x1="12%" y1="10%" x2="88%" y2="90%">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="48%" stopColor="#4285F4" />
        <stop offset="100%" stopColor="#8B5CF6" />
      </linearGradient>
      <symbol id="tool-icon-gemini" viewBox="0 0 64 64">
        <path
          d="M32 7C33.6 22.8 41.2 30.4 57 32C41.2 33.6 33.6 41.2 32 57C30.4 41.2 22.8 33.6 7 32C22.8 30.4 30.4 22.8 32 7Z"
          fill="url(#gemini-star-grad)"
        />
      </symbol>
    </Fragment>
  )
}
