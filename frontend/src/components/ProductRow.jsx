import { Link } from 'react-router-dom'
import { ARCH_RADIUS, PhotoPlaceholder } from './Art'
import { waProduct } from '../data/site'

// Wide product card: photo on the left, details on the right. Used on the shop page.
export default function ProductRow({ p }) {
  return (
    <article id={`cat-${p.category}`} className="group grid scroll-mt-24 grid-cols-[6.5rem_1fr] gap-x-3 gap-y-3 rounded-3xl border border-gold/30 bg-gradient-to-br from-maroon to-night p-3 transition hover:border-gold/70 sm:grid-cols-[42%_1fr] sm:grid-rows-[auto_1fr] sm:gap-x-5 sm:gap-y-0 sm:p-4">
      <Link to={`/product/${p.id}`} aria-label={`View ${p.name}`} className="self-start sm:row-span-2 sm:self-stretch">
        <div className="aspect-[4/5] overflow-hidden ring-1 ring-gold/50 sm:aspect-auto sm:h-full sm:min-h-[15rem]" style={{ borderRadius: ARCH_RADIUS }}>
          {p.image ? <img src={p.image} alt={p.alt || p.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /> : <PhotoPlaceholder art={p.art} tint={p.tint} />}
        </div>
      </Link>
      <div className="min-w-0 self-center sm:self-start sm:pt-1">
        <span className="rounded-full bg-turq/80 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider">{p.tag}</span>
        <h2 className="mt-2 text-lg leading-snug sm:text-2xl"><Link to={`/product/${p.id}`} className="hover:text-marigold">{p.name}</Link></h2>
      </div>
      <div className="col-span-2 flex min-w-0 flex-col sm:col-span-1 sm:col-start-2 sm:pb-1">
        <p className="text-sm leading-relaxed text-ivory/80 sm:mt-2 sm:text-[15px]">{p.description}</p>
        <div className="mt-4 flex flex-wrap gap-2 sm:mt-auto sm:pt-4">
          <a href={waProduct(p)} target="_blank" rel="noreferrer" className="rounded-full bg-rani px-4 py-2 text-sm font-medium">Order on WhatsApp</a>
          <Link to={`/product/${p.id}`} className="rounded-full border border-gold/60 px-4 py-2 text-sm hover:bg-rani/20">Details</Link>
        </div>
      </div>
    </article>
  )
}
