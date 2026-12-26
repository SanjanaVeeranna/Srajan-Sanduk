import { motion, useReducedMotion } from 'framer-motion'

const PLUM = '#2A0A18', GOLD = '#E0AE4E'

export function Marigold({ size = 60, className = '' }) {
  const petals = Array.from({ length: 14 })
  return (
    <svg viewBox="-30 -30 60 60" width={size} height={size} className={className} aria-hidden="true">
      {petals.map((_, i) => (
        <ellipse key={i} cx="0" cy="-17" rx="6" ry="12" fill={i % 2 ? '#F4A93B' : '#F6C99F'}
          stroke="#D98A1F" strokeWidth=".6" transform={`rotate(${(360 / 14) * i})`} />
      ))}
      <circle r="9" fill="#E58A1A" /><circle r="4.5" fill="#B8601A" />
    </svg>
  )
}

export function Diya({ size = 70, lit = true, className = '' }) {
  return (
    <svg viewBox="0 0 80 70" width={size} height={size * 0.875} className={className} aria-hidden="true">
      {lit && <ellipse className="flicker" cx="40" cy="22" rx="20" ry="22" fill="#F6C99F" opacity=".45" />}
      <path className={lit ? 'flicker' : ''} d="M40 6c8 9 9 16 0 24-9-8-8-15 0-24z" fill="#F4A93B" />
      <path d="M40 16c4 5 4 9 0 13-4-4-4-8 0-13z" fill="#FFF3C4" />
      <path d="M8 38h64c0 14-14 26-32 26S8 52 8 38z" fill="#C26A3E" stroke={PLUM} strokeWidth="1.5" />
      <path d="M14 44h52" stroke={GOLD} strokeWidth="1.5" strokeDasharray="3 3" />
      <ellipse cx="40" cy="38" rx="32" ry="5" fill="#9E4B2B" stroke={PLUM} strokeWidth="1.5" />
    </svg>
  )
}

export function Thali({ size = 120, className = '' }) {
  return (
    <svg viewBox="0 0 120 70" width={size} height={size * 0.58} className={className} aria-hidden="true">
      <ellipse cx="60" cy="40" rx="56" ry="22" fill="#D9B35A" stroke={PLUM} strokeWidth="1.5" />
      <ellipse cx="60" cy="38" rx="46" ry="17" fill="#EFD38A" stroke={GOLD} strokeWidth="1" />
      <ellipse cx="60" cy="38" rx="30" ry="10" fill="none" stroke={GOLD} strokeWidth="1" strokeDasharray="2 3" />
    </svg>
  )
}

// Placeholder "photo" for products: patterned fabric + clear label to replace.
export function PhotoPlaceholder({ art = 'round', tint = '#F2C6C2', label = '' }) {
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: tint }} role="img" aria-label="Placeholder for product photo">
      <svg className="absolute inset-0 h-full w-full opacity-40" aria-hidden="true">
        <defs>
          <pattern id={`pp-${tint.slice(1)}`} width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M11 3l3 8-3 8-3-8z" fill="none" stroke={PLUM} strokeWidth=".8" />
            <circle cx="0" cy="0" r="1.5" fill={GOLD} /><circle cx="22" cy="22" r="1.5" fill={GOLD} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#pp-${tint.slice(1)})`} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-3/5" aria-hidden="true">
          {art === 'round' && <g><circle cx="50" cy="50" r="38" fill="#C0392B" stroke={GOLD} strokeWidth="3" /><circle cx="50" cy="50" r="28" fill="none" stroke={GOLD} strokeDasharray="3 3" /><circle cx="50" cy="50" r="10" fill="#F6C99F" /></g>}
          {art === 'square' && <g><rect x="14" y="14" width="72" height="72" fill="#F4C430" stroke="#C0392B" strokeWidth="5" /><path d="M50 30v40M30 50h40" stroke="#C0392B" strokeWidth="5" /></g>}
          {art === 'skirt' && <g><path d="M38 20h24l16 66H22z" fill="#C0392B" stroke={GOLD} strokeWidth="2" /><path d="M26 74h48" stroke={GOLD} strokeDasharray="3 3" strokeWidth="2" /><path d="M50 20v-10m-6 4l6-4 6 4" stroke="#4E8B4A" strokeWidth="3" fill="none" /></g>}
        </svg>
      </div>
      {label && <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded bg-ivory/90 px-2 py-0.5 text-[10px] font-semibold tracking-widest text-plum">{label}</span>}
    </div>
  )
}

// Toran string divider: hangs leaves and marigolds, draws itself on scroll.
export function ToranDivider({ className = '', drops: showDrops = true }) {
  const reduce = useReducedMotion()
  const drops = Array.from({ length: 11 })
  return (
    <svg viewBox={showDrops ? '0 0 1100 90' : '0 0 1100 30'} preserveAspectRatio={showDrops ? 'xMidYMid slice' : 'none'} className={`block w-full ${showDrops ? 'h-16' : 'h-6'} ${className}`} aria-hidden="true">
      <motion.path d="M0 8 Q550 40 1100 8" fill="none" stroke={GOLD} strokeWidth="2"
        initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4 }} />
      {showDrops && drops.map((_, i) => {
        const x = 50 + i * 100, y = 8 + 32 * Math.sin((x / 1100) * Math.PI) * 0.98
        return (
          <g key={i} className="sway" style={{ animationDelay: `${i * 0.3}s` }} transform={`translate(${x} ${y})`}>
            <path d="M0 0v10" stroke={GOLD} />
            <path d="M0 10c-9 8-9 22 0 34 9-12 9-26 0-34z" fill={i % 2 ? '#BFD3C1' : '#9FBF9F'} stroke={PLUM} strokeWidth=".8" />
            <circle cy="48" r="6" fill={i % 3 === 0 ? '#F6C99F' : i % 3 === 1 ? '#F2C6C2' : '#D6C7E4'} stroke={PLUM} strokeWidth=".8" />
          </g>
        )
      })}
    </svg>
  )
}

// Floral flourish: lotus + vines that draw themselves on scroll.
export function RangoliLine({ className = '' }) {
  const reduce = useReducedMotion()
  const common = { fill: 'none', stroke: GOLD, strokeWidth: 1.6, strokeLinecap: 'round',
    initial: reduce ? false : { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true }, transition: { duration: 1.6 } }
  return (
    <svg viewBox="0 0 320 44" className={`mx-auto block w-44 ${className}`} aria-hidden="true">
      <motion.path d="M10 24c30 0 40-12 60-6s20 10 40 4M110 22c18 6 30 2 40 0" {...common} />
      <motion.path d="M310 24c-30 0-40-12-60-6s-20 10-40 4M210 22c-18 6-30 2-40 0" {...common} />
      <motion.path d="M44 14c6-2 10 2 8 8-6 0-10-4-8-8zM276 14c-6-2-10 2-8 8 6 0 10-4 8-8z" {...common} />
      <g transform="translate(160 22)">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <ellipse key={i} cy="-10" rx="3.6" ry="9" fill={i % 2 ? '#D6336C' : '#F29A1F'} stroke={GOLD} strokeWidth=".7" transform={`rotate(${i * 45})`} />)}
        <circle r="4" fill="#F6B93B" stroke={PLUM} strokeWidth=".6" />
      </g>
    </svg>
  )
}

// Big rotating mandala flower (decorative backdrop).
export function Mandala({ className = '', spin = true }) {
  const ring = (n, r, rx, ry, c1, c2, off = 0) => Array.from({ length: n }, (_, i) => (
    <ellipse key={`${r}-${i}`} cy={-r} rx={rx} ry={ry} fill={i % 2 ? c1 : c2} stroke={GOLD} strokeWidth=".8" transform={`rotate(${(360 / n) * i + off})`} />
  ))
  return (
    <svg viewBox="-100 -100 200 200" className={`${spin ? 'spin-slow' : ''} ${className}`} aria-hidden="true">
      {ring(16, 70, 7, 15, '#D6336C', '#8c1d52', 11)}
      {ring(12, 48, 8, 16, '#F29A1F', '#F6B93B')}
      {ring(8, 30, 8, 15, '#1FA7A0', '#0d6f6b', 22)}
      <circle r="14" fill="#F6B93B" stroke={GOLD} strokeWidth="1" /><circle r="7" fill="#D6336C" />
    </svg>
  )
}

// Jharokha arch frame used on product cards.
export const ARCH_RADIUS = '999px 999px 14px 14px'

export function Sanduk({ open }) {
  const reduce = useReducedMotion()
  const dur = reduce ? 0 : 1
  const rise = (delay, y = 0) => ({
    initial: { y: 150, opacity: 0 }, animate: open ? { y, opacity: 1 } : { y: 150, opacity: 0 },
    transition: { duration: dur * 0.9, delay: reduce ? 0 : delay, type: 'spring', damping: 14, stiffness: 70 },
  })
  return (
    <svg viewBox="0 0 400 360" className="mx-auto w-full max-w-[290px] drop-shadow-[0_18px_18px_rgba(74,31,36,.25)]" role="img" aria-label="A wooden Sanduk (treasure chest) opening to reveal diyas, a thali and marigolds">
      <defs>
        <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a4339" /><stop offset="1" stopColor="#5E2A2B" /></linearGradient>
        <radialGradient id="glow"><stop offset="0" stopColor="#F6C99F" stopOpacity=".95" /><stop offset="1" stopColor="#F6C99F" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="200" cy="338" rx="160" ry="12" fill="#5B2A45" opacity=".18" />
      {/* open lid, thrown back */}
      <motion.g style={{ originX: '50%', originY: '100%', transformBox: 'fill-box' }}
        animate={open ? { scaleY: 0.3, y: -112 } : { scaleY: 1, y: 0 }} transition={{ duration: dur * 0.9, ease: 'easeInOut' }}>
        <path d="M56 176v-30c0-52 62-78 144-78s144 26 144 78v30z" fill="url(#wood)" stroke={PLUM} strokeWidth="3" />
        <path d="M150 80v86M250 80v86" stroke={GOLD} strokeOpacity=".7" strokeWidth="3" />
        <rect x="52" y="140" width="296" height="12" fill="#B8914A" opacity=".9" /><rect x="52" y="140" width="296" height="3" fill="#E9C987" />
      </motion.g>
      {/* interior glow + items */}
      <motion.ellipse cx="200" cy="176" rx="130" ry="50" fill="url(#glow)" initial={{ opacity: 0 }} animate={{ opacity: open ? 1 : 0 }} transition={{ duration: dur }} />
      <motion.g {...rise(0.25)}><g transform="translate(110 70)"><Thali size={180} /></g></motion.g>
      <motion.g {...rise(0.5)}><g transform="translate(95 80)"><Diya size={64} /></g></motion.g>
      <motion.g {...rise(0.6)}><g transform="translate(248 84)"><Diya size={56} /></g></motion.g>
      <motion.g {...rise(0.45)}><g transform="translate(150 108)"><Marigold size={52} /></g></motion.g>
      <motion.g {...rise(0.7)}><g transform="translate(205 118)"><Marigold size={44} /></g></motion.g>
      <motion.g {...rise(0.8)}><g transform="translate(168 52)"><Diya size={58} /></g></motion.g>
      {/* front of chest */}
      <path d="M56 170h288v158c0 6-4 10-10 10H66c-6 0-10-4-10-10z" fill="url(#wood)" stroke={PLUM} strokeWidth="3" />
      <rect x="52" y="164" width="296" height="16" fill="#B8914A" /><rect x="52" y="164" width="296" height="4" fill="#E9C987" />
      <rect x="52" y="308" width="296" height="10" fill="#B8914A" opacity=".9" />
      <g stroke={GOLD} strokeWidth="1.6" fill="none" strokeLinecap="round" opacity=".9">
        <path d="M200 236c-9-8-9-18 0-26 9 8 9 18 0 26zM200 236c-12-2-20-10-22-18 10 0 18 6 22 18zM200 236c12-2 20-10 22-18-10 0-18 6-22 18z" />
        <path d="M90 250h70M240 250h70" />
      </g>
      {/* lock plate */}
      <rect x="188" y="170" width="24" height="34" rx="4" fill="#E9C987" stroke={PLUM} strokeWidth="2" />
      <circle cx="200" cy="184" r="4" fill={PLUM} /><rect x="198" y="186" width="4" height="9" fill={PLUM} />
    </svg>
  )
}
