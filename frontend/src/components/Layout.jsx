import { useState, useMemo } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'
import { SITE, waLink } from '../data/site'

const NAV = [
  ['/', 'Home'], ['/shop', 'Shop'], ['/collections', 'Celebrations'],
  ['/story', 'Our Story'], ['/contact', 'Contact'],
]

function Petals() {
  const reduce = useReducedMotion()
  const items = useMemo(() => Array.from({ length: 9 }, (_, i) => ({
    left: `${(i * 11 + 5) % 100}%`, dx: `${(i % 2 ? 1 : -1) * (30 + i * 8)}px`,
    dur: `${14 + (i % 5) * 3}s`, delay: `${-i * 2.3}s`, color: ['#D6336C', '#F6B93B', '#1FA7A0'][i % 3],
  })), [])
  if (reduce) return null
  return items.map((p, i) => (
    <svg key={i} className="petal" aria-hidden="true" width="16" height="20" viewBox="0 0 16 20"
      style={{ left: p.left, '--dx': p.dx, animationDuration: p.dur, animationDelay: p.delay }}>
      <path d="M8 0c8 6 8 14 0 20C0 14 0 6 8 0z" fill={p.color} opacity=".85" />
    </svg>
  ))
}

export default function Layout() {
  const [menu, setMenu] = useState(false)
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-plum focus:p-3 focus:text-ivory">Skip to content</a>
      <Petals />
      <header className="sticky top-0 z-30 border-b border-gold/40 bg-night/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
          <Link to="/" className="flex items-center gap-2" aria-label="Srajan-Sanduk home">
            <img src="/logo.jpg" alt="" width="48" height="48" className="h-12 w-12 rounded-full object-cover ring-2 ring-gold" />
            <span className="font-display text-2xl leading-none">Srajan-Sanduk</span>
          </Link>
          <nav className="ml-auto hidden gap-8 md:flex" aria-label="Main">
            {NAV.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => `border-b-2 py-1 font-display text-lg tracking-wide transition ${isActive ? 'border-gold text-marigold' : 'border-transparent text-ivory hover:border-gold/70 hover:text-marigold'}`}>{label}</NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button className="rounded-lg p-2 md:hidden" aria-expanded={menu} aria-label="Menu" onClick={() => setMenu(!menu)}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={menu ? 'M5 5l14 14M19 5L5 19' : 'M4 7h16M4 12h16M4 17h16'} /></svg>
            </button>
          </div>
        </div>
        <nav className="no-scrollbar flex gap-1.5 overflow-x-auto border-t border-gold/25 px-3 py-2 md:hidden" aria-label="Quick links">
          {NAV.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => `shrink-0 flex-1 whitespace-nowrap rounded-full border px-2.5 py-1 text-center text-[13px] font-medium transition ${isActive ? 'border-rani bg-rani text-ivory' : 'border-gold/50 text-marigold'}`}>{label}</NavLink>
          ))}
        </nav>
        {menu && (
          <nav className="border-t border-gold/40 bg-night px-4 pb-4 md:hidden" aria-label="Mobile">
            {NAV.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === "/"} onClick={() => setMenu(false)} className="block border-b border-dashed border-gold/40 py-3 font-display text-xl">{label}</NavLink>
            ))}
          </nav>
        )}
      </header>

      <main id="main"><Outlet /></main>

      <footer className="mt-20 bg-night text-ivory border-t-4 border-gold">
        <div className="blockprint"  />
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl">Srajan-Sanduk</p>
            <p className="mt-1 text-gold">{SITE.hindi} · {SITE.tagline}</p>
            <p className="mt-3 max-w-xs text-sm text-ivory/80">Handmade with love. Thali posh, chowki covers, tulsi ji skirts and puja essentials.</p>
          </div>
          <div>
            <p className="font-display text-lg">Explore</p>
            <ul className="mt-2 space-y-1 text-sm text-ivory/85">
              {NAV.map(([to, l]) => <li key={to}><Link className="hover:text-marigold" to={to}>{l}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className="font-display text-lg">Say hello</p>
            <ul className="mt-2 space-y-1 text-sm text-ivory/85">
              <li><a className="hover:text-marigold" href={waLink('Namaste Srajan-Sanduk!')}>WhatsApp us</a></li>
              <li><a className="hover:text-marigold" href={SITE.instagramUrl} target="_blank" rel="noreferrer">Instagram @{SITE.instagram}</a></li>
              <li>{SITE.phone}</li><li>{SITE.location}</li>
            </ul>
          </div>
        </div>
        <p className="border-t border-ivory/15 py-4 text-center text-xs text-ivory/60">© {new Date().getFullYear()} Srajan-Sanduk · Made by hand, with love</p>
      </footer>

      <a href={waLink('Namaste Srajan-Sanduk! I found you on your website.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg ring-2 ring-night transition hover:scale-105">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1.1c.2-.2.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.3z" /></svg>
      </a>
    </>
  )
}
