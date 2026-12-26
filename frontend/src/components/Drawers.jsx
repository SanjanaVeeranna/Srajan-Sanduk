import { Link } from 'react-router-dom'
import { CATEGORIES } from '../data/site'
import { PhotoPlaceholder } from './Art'

function Thumb({ c }) {
  return (
    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-gold/70">
      {c.image ? <img src={c.image} alt="" loading="lazy" className="h-full w-full object-cover" /> : <PhotoPlaceholder art={c.art} tint={c.tint} label="" />}
    </div>
  )
}

// Each drawer is a link to its place in the shop. Everything is shown on the drawer itself.
export default function Drawers() {
  return (
    <div className="flex h-full flex-col rounded-3xl border border-gold/40 bg-gradient-to-b from-wine/60 to-maroon p-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,.8)] sm:p-4">
      <p className="pb-3 pt-1 text-center text-sm tracking-wide text-gold">❀ &nbsp;Tap a drawer to see it in the shop&nbsp; ❀</p>
      <ul className="flex flex-1 flex-col gap-2">
        {CATEGORIES.map((c) => (
          <li key={c.id} className="flex flex-1">
            <Link to={`/shop?category=${c.id}`} className="group flex w-full items-center gap-3 rounded-2xl border border-gold/25 bg-night/30 px-3 py-2.5 transition hover:border-gold/70 hover:bg-night/60">
              <Thumb c={c} />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline gap-2">
                  <span className="font-display text-lg leading-tight">{c.name}</span>
                  <span className="text-xs text-gold">{c.hindi}</span>
                </span>
                <span className="mt-0.5 block text-[13px] leading-snug text-ivory/75">{c.blurb}</span>
              </span>
              <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-gold/70 text-gold transition group-hover:bg-gold/15">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6h8M7 3l3 3-3 3" /></svg>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
