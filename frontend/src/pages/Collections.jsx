import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { COLLECTIONS, PRODUCTS, waLink, waProduct } from '../data/site'
import { Marigold, ARCH_RADIUS } from '../components/Art'
import { inputCls } from '../components/Field'
import { usePage } from '../lib/usePage'

export default function Collections() {
  usePage('Celebrations', 'Festive and wedding collections plus bulk return gifts from Srajan-Sanduk.')
  const [active, setActive] = useState(COLLECTIONS[0].id)
  const [qty, setQty] = useState(''), [date, setDate] = useState(''), [what, setWhat] = useState('')
  const c = COLLECTIONS.find((x) => x.id === active)
  const items = c.ids.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean)
  const bulk = waLink(`Namaste Srajan-Sanduk! I would like a bulk / return gift order.\n\nCollection: ${c.name}\nItem: ${what || 'Not decided'}\nQuantity: ${qty || 'Not decided'}\nNeeded by: ${date || 'Not decided'}`)

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-5 flex flex-col items-center justify-between gap-1 text-center sm:flex-row sm:text-left">
        <div>
          <p className="text-sm font-semibold tracking-[0.25em] text-gold">उत्सव · विवाह</p>
          <h1 className="text-3xl sm:text-4xl">Celebrations</h1>
        </div>
        <p className="max-w-sm text-sm text-ivory/75">Order festive pieces early. The season fills up fast.</p>
      </header>

      {/* occasion calendar: a ribbon of tabs */}
      <div role="tablist" aria-label="Collections" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {COLLECTIONS.map((x) => (
          <button key={x.id} role="tab" aria-selected={active === x.id} onClick={() => setActive(x.id)}
            className={`rounded-2xl border px-3 py-3 text-left transition ${active === x.id ? 'border-gold bg-gradient-to-br from-rani to-wine' : 'border-gold/30 bg-maroon/60 hover:border-gold/70'}`}>
            <span className="block text-xs text-marigold">{x.hindi}</span>
            <span className="block font-display text-base leading-tight sm:text-lg">{x.name}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.section key={c.id} role="tabpanel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
          className="mt-4 grid gap-5 rounded-3xl border border-gold/40 bg-gradient-to-br from-wine/70 to-night p-4 sm:p-6 md:grid-cols-5">
          <div className="md:col-span-2">
            <Marigold size={40} />
            <h2 className="mt-2 text-2xl">{c.name}</h2>
            <p className="mt-2 text-ivory/85">{c.text}</p>
            <ul className="mt-3 space-y-1 text-sm text-ivory/80">{c.tips.map((t) => <li key={t}>✦ {t}</li>)}</ul>
            <a href={waLink(`Namaste Srajan-Sanduk! I am planning for ${c.name}.`)} target="_blank" rel="noreferrer" className="mt-4 inline-block rounded-full bg-marigold px-5 py-2 text-sm font-semibold text-plum">Plan it on WhatsApp</a>
          </div>
          <ul className="grid content-start gap-3 sm:grid-cols-2 md:col-span-3">
            {items.map((p) => (
              <li key={p.id} className="flex items-center gap-3 rounded-2xl border border-gold/25 bg-night/50 p-2.5">
                <Link to={`/product/${p.id}`} className="h-24 w-20 shrink-0 overflow-hidden ring-1 ring-gold/50" style={{ borderRadius: ARCH_RADIUS }} aria-label={p.name}>
                  <img src={p.image} alt={p.alt} loading="lazy" className="h-full w-full object-cover" />
                </Link>
                <div className="min-w-0">
                  <Link to={`/product/${p.id}`} className="block text-[15px] leading-snug hover:text-marigold">{p.name}</Link>
                  <a href={waProduct(p)} target="_blank" rel="noreferrer" className="mt-2 inline-block rounded-full bg-rani px-3 py-1 text-xs font-medium">Order</a>
                </div>
              </li>
            ))}
          </ul>
        </motion.section>
      </AnimatePresence>

      {/* bulk strip */}
      <form onSubmit={(e) => { e.preventDefault(); window.open(bulk, '_blank', 'noopener') }} aria-labelledby="bulk"
        className="mt-5 grid items-end gap-3 rounded-3xl border border-gold/50 bg-maroon/70 p-4 sm:p-5 md:grid-cols-[1.2fr_2fr_.8fr_1fr_auto]">
        <div><p className="text-xs tracking-[0.25em] text-gold">उपहार</p><h2 id="bulk" className="text-xl leading-tight">Bulk & return gifts</h2></div>
        <label className="text-sm"><span className="sr-only">What would you like</span><input className={inputCls} value={what} onChange={(e) => setWhat(e.target.value)} placeholder="e.g. thali posh set of 50" /></label>
        <label className="text-sm"><span className="sr-only">Quantity</span><input type="number" min="1" className={inputCls} value={qty} onChange={(e) => setQty(e.target.value)} placeholder="Qty" /></label>
        <label className="text-sm"><span className="sr-only">Needed by</span><input type="date" className={inputCls} value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <button className="rounded-full bg-[#25D366] px-5 py-3 font-semibold text-plum">WhatsApp us</button>
      </form>
    </div>
  )
}
