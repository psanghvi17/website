import type { SVGProps } from "react"

/** Small, cheerful drawings. Everything that can smile, does. */

const PLUM = "#2A1736"
/** For dark parts that sit straight on the page or a card. Lightens in dark mode. */
const OUTLINE = "rgb(var(--outline))"
const SUN = "#FFC429"
const PINK = "#FF5C8D"
const GREEN = "#1FA971"
const BLUE = "#3FA9F5"
const WHITE = "#FFFFFF"

type Props = SVGProps<SVGSVGElement>

function Smile({ x, y, s = 1, color = PLUM }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="-9" cy="-3" r="2.6" fill={color} />
      <circle cx="9" cy="-3" r="2.6" fill={color} />
      <path d="M-7 4Q0 12 7 4" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}

export function Payday(props: Props) {
  return (
    <svg viewBox="22 6 184 138" aria-hidden {...props}>
      <g transform="rotate(-9 90 60)">
        <rect x="26" y="26" width="128" height="72" rx="10" fill={GREEN} />
        <rect x="35" y="35" width="110" height="54" rx="6" fill="none" stroke={WHITE} strokeWidth="3" opacity=".6" />
        <circle cx="90" cy="62" r="21" fill={WHITE} />
        <Smile x={90} y={61} />
      </g>
      <ellipse cx="164" cy="128" rx="36" ry="11" fill="#D99A00" />
      <ellipse cx="164" cy="119" rx="36" ry="11" fill={SUN} />
      <ellipse cx="164" cy="110" rx="36" ry="11" fill="#D99A00" />
      <ellipse cx="164" cy="101" rx="36" ry="11" fill={SUN} />
      <circle cx="170" cy="60" r="27" fill={SUN} stroke="#D99A00" strokeWidth="5" />
      <Smile x={170} y={59} s={1.15} />
    </svg>
  )
}

export function Customs(props: Props) {
  return (
    <svg viewBox="6 24 208 118" aria-hidden {...props}>
      <rect x="14" y="38" width="122" height="76" rx="10" fill={PINK} />
      <Smile x={75} y={74} s={1.7} color={WHITE} />
      <path d="M142 58H174Q182 58 187 65L204 88Q207 92 207 97V108Q207 114 201 114H142Z" fill={SUN} />
      <path d="M154 68H171Q175 68 178 72L189 88H154Z" fill={WHITE} />
      <rect x="8" y="110" width="202" height="8" rx="4" fill={OUTLINE} />
      {[48, 172].map((x) => (
        <g key={x}>
          <circle cx={x} cy="120" r="17" fill={OUTLINE} />
          <circle cx={x} cy="120" r="7" fill={WHITE} />
        </g>
      ))}
    </svg>
  )
}

export function Questions(props: Props) {
  return (
    <svg viewBox="12 10 196 136" aria-hidden {...props}>
      <path d="M30 14H112Q128 14 128 30V62Q128 78 112 78H60L38 98V78H30Q14 78 14 62V30Q14 14 30 14Z" fill={BLUE} />
      <path
        d="M60 38Q60 28 71 28T82 38Q82 45 71 49V54"
        fill="none"
        stroke={WHITE}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="71" cy="66" r="4" fill={WHITE} />
      <path
        d="M106 62H190Q206 62 206 78V108Q206 124 190 124H184V143L162 124H106Q90 124 90 108V78Q90 62 106 62Z"
        fill={SUN}
      />
      <Smile x={148} y={91} s={1.6} />
    </svg>
  )
}

export function Reviews(props: Props) {
  const star = "M0 -13L3.8 -4.5L13 -4L6 2L8.2 11L0 6L-8.2 11L-6 2L-13 -4L-3.8 -4.5Z"
  return (
    <svg viewBox="56 6 108 138" aria-hidden {...props}>
      <rect x="58" y="16" width="104" height="126" rx="12" fill={OUTLINE} />
      <rect x="67" y="27" width="86" height="106" rx="6" fill={WHITE} />
      <rect x="86" y="8" width="48" height="20" rx="8" fill={PINK} />
      <Smile x={110} y={60} s={1.5} />
      {[84, 110, 136].map((x) => (
        <path key={x} d={star} transform={`translate(${x} 102)`} fill={SUN} stroke="#D99A00" strokeWidth="2" />
      ))}
    </svg>
  )
}

export function House(props: Props) {
  return (
    <svg viewBox="32 8 156 136" aria-hidden {...props}>
      <rect x="52" y="62" width="116" height="80" rx="6" fill={WHITE} />
      <path d="M36 70L104 14Q110 10 116 14L184 70Q176 76 170 71L110 24L50 71Q44 76 36 70Z" fill={PINK} />
      <path d="M52 70L110 24L168 70V76H52Z" fill={WHITE} />
      <Smile x={110} y={74} s={1.5} />
      <rect x="96" y="100" width="28" height="42" rx="5" fill={GREEN} />
      <rect x="64" y="100" width="22" height="22" rx="4" fill={BLUE} />
      <rect x="134" y="100" width="22" height="22" rx="4" fill={BLUE} />
    </svg>
  )
}

export function GradCap(props: Props) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden {...props}>
      <path d="M30 46V70Q30 84 60 84T90 70V46Z" fill={BLUE} />
      <path d="M60 14L112 38L60 62L8 38Z" fill={OUTLINE} stroke={WHITE} strokeWidth="3" strokeLinejoin="round" />
      <path
        d="M60 38L100 48V70"
        fill="none"
        stroke={SUN}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="100" cy="75" r="6" fill={SUN} />
      <Smile x={60} y={71} />
    </svg>
  )
}

export function Hills(props: Props) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden {...props}>
      <circle cx="84" cy="30" r="17" fill={SUN} />
      <path d="M4 88Q30 24 58 60Q66 70 74 88Z" fill={GREEN} />
      <path d="M44 88Q74 34 116 88Z" fill="#157A52" />
      <Smile x={80} y={74} color={WHITE} />
    </svg>
  )
}

export function Robot(props: Props) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden {...props}>
      <path d="M60 24V12" stroke={BLUE} strokeWidth="4" />
      <circle cx="60" cy="9" r="6" fill={PINK} />
      <path d="M22 52H12M98 52H108" stroke={BLUE} strokeWidth="7" strokeLinecap="round" />
      <rect x="22" y="22" width="76" height="62" rx="16" fill={BLUE} />
      <rect x="32" y="33" width="56" height="38" rx="11" fill={WHITE} />
      <Smile x={60} y={51} s={1.3} />
    </svg>
  )
}

export function Cloud(props: Props) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden {...props}>
      <path
        d="M32 80Q10 80 10 60Q10 43 28 41Q32 20 55 20Q74 20 81 36Q110 36 110 58Q110 80 88 80Z"
        fill={WHITE}
        stroke={BLUE}
        strokeWidth="4"
      />
      <Smile x={60} y={56} s={1.4} />
    </svg>
  )
}

export function Mug(props: Props) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden {...props}>
      <path d="M42 26Q36 18 42 10M60 26Q54 18 60 10" fill="none" stroke={PINK} strokeWidth="4" strokeLinecap="round" />
      <path d="M82 46H92Q106 46 106 59T92 72H82" fill="none" stroke={SUN} strokeWidth="8" />
      <path d="M18 34H86V74Q86 92 68 92H36Q18 92 18 74Z" fill={SUN} />
      <Smile x={52} y={62} s={1.5} />
    </svg>
  )
}

export function Chip(props: Props) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden {...props}>
      <path
        d="M42 8V92M60 8V92M78 8V92M18 32H102M18 50H102M18 68H102"
        stroke={SUN}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <rect x="28" y="18" width="64" height="64" rx="12" fill={GREEN} />
      <rect x="37" y="27" width="46" height="46" rx="8" fill={WHITE} />
      <Smile x={60} y={49} s={1.3} />
    </svg>
  )
}

export function Snake(props: Props) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden {...props}>
      <path
        d="M12 84H84Q100 84 100 71T84 58H50Q36 58 36 45V34"
        fill="none"
        stroke={BLUE}
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M30 84H34M52 84H56M74 84H78M58 58H62M80 58H84" stroke={SUN} strokeWidth="15" />
      <rect x="12" y="6" width="52" height="38" rx="19" fill={BLUE} />
      <Smile x={38} y={24} s={1.15} color={WHITE} />
    </svg>
  )
}

/** Pranay at the front of the class, pointing right, with a book under his arm. */
export function Teacher(props: Props) {
  return (
    <svg viewBox="0 0 160 170" aria-hidden {...props}>
      {/* Pointer */}
      <path d="M116 92L152 58" stroke={SUN} strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="153" cy="57" r="4.5" fill={WHITE} />
      {/* Legs and shoes */}
      <path d="M58 122H100V150H84V134H74V150H58Z" fill={BLUE} />
      <path d="M52 154Q52 146 62 146H75V154ZM83 154V146H96Q106 146 106 154Z" fill={WHITE} />
      {/* Jumper, with the pointing arm */}
      <path d="M50 128V98Q50 76 72 76H88Q104 76 108 90L112 98" fill={PINK} />
      <path d="M50 128V98Q50 76 72 76H88Q106 76 106 98V128Z" fill={PINK} />
      <path
        d="M97 88L106 104L118 91"
        fill="none"
        stroke={PINK}
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="118" cy="91" r="7" fill="#C9C9C9" />
      {/* Head and collar */}
      <image href="/pranay-head.webp" x="48" y="0" width="62" height="81.8" />
      <path d="M62 76L79 92L96 76L90 72L79 82L68 72Z" fill={WHITE} />
      {/* Book, tucked under the other arm */}
      <g transform="rotate(-10 48 112)">
        <rect x="32" y="96" width="32" height="40" rx="4" fill={GREEN} stroke={WHITE} strokeWidth="2.5" />
        <path d="M40 106H56M40 113H51" stroke={WHITE} strokeWidth="3" strokeLinecap="round" />
      </g>
      <path d="M56 92Q42 104 50 118" fill="none" stroke={PINK} strokeWidth="13" strokeLinecap="round" />
      <circle cx="52" cy="120" r="6.5" fill="#C9C9C9" />
    </svg>
  )
}

/** An auto-rickshaw facing right, open at the side, with Pranay driving. */
export function Rickshaw(props: Props) {
  return (
    <svg viewBox="0 0 160 124" aria-hidden {...props}>
      {/* The headlight only comes on in dark mode */}
      <path d="M142 74L160 62V98Z" fill={SUN} className="hidden opacity-70 dark:block" />
      {/* Cabin and back seat */}
      <path d="M34 24H104L124 62V92H34Z" fill="#DDF2FF" />
      <path d="M46 62Q46 54 54 54H60V92H46Z" fill={PINK} />
      {/* Driver */}
      <path d="M66 94Q66 68 88 68T110 94Z" fill={PLUM} />
      <image href="/pranay-head.webp" x="65" y="16" width="46" height="60.7" />
      <path d="M106 82L120 72" stroke={PLUM} strokeWidth="5" strokeLinecap="round" />
      {/* Canopy, with the sloping front pillar */}
      <path d="M12 60V34Q12 8 38 8H98Q110 8 115 18L136 62H127L107 24Q105 20 100 20H46V60Z" fill={SUN} />
      <path d="M20 32H38V48H20Z" fill="#DDF2FF" />
      {/* Body: tall at the back, low where you climb in, rounded nose */}
      <path
        d="M12 58H48V86H112L118 60H134Q147 68 147 86V94Q147 100 140 100H18Q8 100 8 90V62Q8 58 12 58Z"
        fill={GREEN}
      />
      <path d="M8 76H48" stroke={SUN} strokeWidth="5" />
      <circle cx="140" cy="75" r="6" fill={WHITE} stroke={PLUM} strokeWidth="2.5" />
      <circle cx="34" cy="102" r="16" fill={OUTLINE} />
      <circle cx="34" cy="102" r="6.5" fill={WHITE} />
      <path d="M116 100Q118 86 131 86T146 100Z" fill="#157A52" />
      <circle cx="131" cy="105" r="13" fill={OUTLINE} />
      <circle cx="131" cy="105" r="5" fill={WHITE} />
    </svg>
  )
}
