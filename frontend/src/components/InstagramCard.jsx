import { SITE } from '../data/site'

export function Glyph({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5.5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r="1.1" fill="#fff" stroke="none" />
    </svg>
  )
}
export const GRAD = 'linear-gradient(45deg,#F29A1F 0%,#D6336C 45%,#7b2d9b 100%)'

// Tall card that sits in the same row as the product cards.
export function InstagramCard() {
  return (
    <article className="flex w-64 shrink-0 snap-start flex-col pt-2 lg:w-52">
      <a href={SITE.instagramUrl} target="_blank" rel="noreferrer" aria-label={`Follow ${SITE.name} on Instagram, @${SITE.instagram}`}
        className="stitched flex flex-1 flex-col items-center justify-center gap-3 bg-maroon p-5 text-center transition hover:border-gold" style={{ borderRadius: '140px 140px 18px 18px' }}>
        <span className="grid h-20 w-20 place-items-center rounded-3xl shadow-lg" style={{ background: GRAD }}><Glyph /></span>
        <span className="font-display text-xl leading-tight">Follow our work</span>
        <span className="text-gold">@{SITE.instagram}</span>
        <span className="text-sm text-ivory/75">New designs, behind the scenes and festive specials.</span>
        <span className="mt-1 rounded-full px-5 py-2 text-sm font-semibold text-white" style={{ background: GRAD }}>Follow on Instagram</span>
      </a>
    </article>
  )
}

// Wide banner version for the shop grid.
export function InstagramBanner() {
  return (
    <a href={SITE.instagramUrl} target="_blank" rel="noreferrer" aria-label={`Follow ${SITE.name} on Instagram, @${SITE.instagram}`}
      className="flex items-center gap-4 rounded-3xl border border-gold/40 bg-gradient-to-r from-wine to-maroon p-5 transition hover:border-gold sm:gap-6 sm:p-6 lg:col-span-2">
      <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl shadow-lg sm:h-20 sm:w-20" style={{ background: GRAD }}><Glyph size={38} /></span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-xl sm:text-2xl">Follow us on Instagram</span>
        <span className="block text-gold">@{SITE.instagram}</span>
        <span className="mt-1 block text-sm text-ivory/75">See new designs, work in progress and festive specials before they reach the shop.</span>
      </span>
      <span className="hidden shrink-0 rounded-full px-5 py-2 font-semibold text-white sm:inline-block" style={{ background: GRAD }}>Follow</span>
    </a>
  )
}
