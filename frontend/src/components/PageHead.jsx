import { RangoliLine } from './Art'
export default function PageHead({ hindi, title, sub }) {
  return (
    <div className="px-4 pb-8 pt-12 text-center">
      <p className="text-sm font-semibold tracking-[0.25em] text-gold">{hindi}</p>
      <h1 className="mt-1 text-3xl sm:text-5xl">{title}</h1>
      {sub && <p className="mx-auto mt-3 max-w-xl text-ivory/80">{sub}</p>}
      <div className="mt-4"><RangoliLine /></div>
    </div>
  )
}
