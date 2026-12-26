import { Link } from 'react-router-dom'
import { PhotoPlaceholder, ARCH_RADIUS } from './Art'
import { waProduct } from '../data/site'

export default function ProductCard({ p }) {
  return (
    <article className="relative flex w-full flex-col pt-2">
      <div className="stitched flex flex-1 flex-col bg-maroon p-2" style={{ borderRadius: '140px 140px 18px 18px' }}>
        <Link to={`/product/${p.id}`} aria-label={`View ${p.name}`}>
          <div className="aspect-[4/5] overflow-hidden" style={{ borderRadius: ARCH_RADIUS }}>
            {p.image
              ? <img src={p.image} alt={p.alt || p.name} loading="lazy" className="h-full w-full object-cover" />
              : <PhotoPlaceholder art={p.art} tint={p.tint} />}
          </div>
        </Link>
        <div className="flex flex-1 flex-col px-1 pb-2 pt-2 text-center">
          <span className="self-center rounded-full bg-turq/80 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider">{p.tag}</span>
          <h3 className="mt-2 flex min-h-[3.6rem] items-center justify-center text-[15px] leading-snug">{p.name}</h3>
          <div className="mt-auto flex items-center justify-center gap-2 pt-3">
            <a href={waProduct(p)} target="_blank" rel="noreferrer" className="w-full whitespace-nowrap rounded-full bg-rani px-2 py-2 text-center text-[12px] xl:text-[13px] font-medium text-ivory transition hover:bg-rani/85">Order on WhatsApp</a>
          </div>
        </div>
      </div>
    </article>
  )
}
