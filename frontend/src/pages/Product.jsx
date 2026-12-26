import { Link, useParams } from 'react-router-dom'
import { PRODUCTS, waProduct } from '../data/site'
import { ARCH_RADIUS } from '../components/Art'
import ProductCard from '../components/ProductCard'
import { usePage } from '../lib/usePage'

export default function Product() {
  const { id } = useParams()
  const p = PRODUCTS.find((x) => x.id === id)
  usePage(p ? p.name : 'Not found', p ? `${p.name}. Handmade by Srajan-Sanduk. Order on WhatsApp.` : undefined)

  if (!p) return (
    <section className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="text-3xl">We could not find that piece</h1>
      <Link to="/shop" className="mt-6 inline-block rounded-full bg-rani px-6 py-3">Back to the shop</Link>
    </section>
  )
  const related = PRODUCTS.filter((x) => x.id !== p.id).slice(0, 3)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ivory/70"><Link to="/shop" className="hover:text-marigold">Shop</Link> / {p.name}</nav>
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <div className="mx-auto aspect-[4/5] max-w-md overflow-hidden ring-2 ring-gold/60" style={{ borderRadius: ARCH_RADIUS }}>
            <img src={p.image} alt={p.alt} className="h-full w-full object-cover" />
          </div>
        </div>
        <div>
          <span className="rounded-full bg-turq/80 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider">{p.tag}</span>
          <h1 className="mt-3 text-3xl sm:text-4xl">{p.name}</h1>
          <p className="mt-3 text-ivory/85">{p.description}</p>
          <p className="mt-2 text-ivory/70">Handmade to order. Share your colour, size and date on WhatsApp and we will confirm the details.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={waProduct(p)} target="_blank" rel="noreferrer" className="rounded-full bg-[#25D366] px-6 py-3 font-semibold text-plum">Order on WhatsApp</a>
            <Link to="/contact" className="rounded-full border border-gold/50 px-6 py-3 hover:bg-rani/20">Send an enquiry</Link>
          </div>
        </div>
      </div>
      <h2 className="mb-4 mt-16 text-center text-2xl">You may also love</h2>
      <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-3">{related.map((r) => <ProductCard key={r.id} p={r} />)}</div>
    </div>
  )
}
