import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHead from '../components/PageHead'
import ProductRow from '../components/ProductRow'
import { InstagramBanner } from '../components/InstagramCard'
import { PRODUCTS, waLink } from '../data/site'
import { usePage } from '../lib/usePage'

export default function Shop() {
  usePage('Shop', 'Browse handmade thali posh, chowki covers, tulsi ji skirts, kalash poshak and puja aasan.')
  const [sp] = useSearchParams()
  const cat = sp.get('category')
  useEffect(() => {
    if (!cat) return
    const t = setTimeout(() => document.getElementById(`cat-${cat}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150)
    return () => clearTimeout(t)
  }, [cat])
  return (
    <>
      <PageHead hindi="संग्रह" title="The Shop" sub="Every piece is stitched by hand. More colours and sizes are always available on request." />
      <div className="mx-auto max-w-6xl px-4 pb-4">
        <div className="grid gap-5 lg:grid-cols-2">{PRODUCTS.map((p) => <ProductRow key={p.id} p={p} />)}<InstagramBanner /></div>
        <div className="mt-8 flex flex-col items-center justify-between gap-3 rounded-3xl border border-dashed border-gold/50 p-5 text-center sm:flex-row sm:text-left">
          <p><span className="font-display text-xl">Do not see what you need?</span><br /><span className="text-ivory/80">Colours, sizes and fabrics can all be customised. Just tell us.</span></p>
          <a className="shrink-0 rounded-full bg-marigold px-6 py-2.5 font-semibold text-plum" href={waLink('Namaste Srajan-Sanduk! I am looking for something specific.')} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
        </div>
      </div>
    </>
  )
}
