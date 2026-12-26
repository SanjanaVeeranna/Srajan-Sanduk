import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sanduk, ToranDivider, RangoliLine, Diya, Marigold, Mandala } from '../components/Art'
import Drawers from '../components/Drawers'
import ProductCard from '../components/ProductCard'
import { PRODUCTS, STEPS, PROCESS, TESTIMONIALS, FAQS, SITE, waLink } from '../data/site'

const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.6 } }

function Heading({ hindi, title, sub }) {
  return (
    <div className="mb-8 text-center">
      <p className="text-sm font-semibold tracking-[0.25em] text-gold">{hindi}</p>
      <h2 className="mt-1 text-3xl sm:text-4xl">{title}</h2>
      {sub && <p className="mx-auto mt-2 max-w-xl text-ivory/85">{sub}</p>}
      <div className="mt-3"><RangoliLine /></div>
    </div>
  )
}

function Row({ items }) {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6 lg:gap-3">
      {items.map((p) => <li key={p.id} className="flex"><ProductCard p={p} /></li>)}
    </ul>
  )
}

function FAQ() {
  const [o, setO] = useState(0)
  return (
    <div className="space-y-3">
      {FAQS.map((f, i) => (
        <div key={f.q} className="stitched rounded-xl bg-maroon">
          <button className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-medium" aria-expanded={o === i} onClick={() => setO(o === i ? -1 : i)}>
            {f.q}<span className="font-display text-2xl text-gold" aria-hidden="true">{o === i ? '−' : '+'}</span>
          </button>
          {o === i && <p className="px-4 pb-4 text-ivory/85">{f.a}</p>}
        </div>
      ))}
    </div>
  )
}

export default function Home() {
  const reviews = TESTIMONIALS.filter((t) => t.text.trim())
  const [open, setOpen] = useState(false)
  useEffect(() => { const t = setTimeout(() => setOpen(true), 900); return () => clearTimeout(t) }, [])
  const best = PRODUCTS.filter((p) => p.tag === 'Bestseller')

  return (
    <>
      {/* HERO */}
      <section className="screen relative overflow-hidden" style={{ background: 'radial-gradient(ellipse at 70% 45%, rgba(242,154,31,.35), transparent 55%), radial-gradient(ellipse at 10% 20%, rgba(214,51,108,.35), transparent 55%)' }}>
        <div className="mx-auto grid max-w-6xl items-center gap-4 px-4 pb-8 pt-8 md:grid-cols-2 md:pt-14">
          <div className="relative z-20 text-center md:text-left">
            <p className="font-display text-lg text-gold">शुभ · {SITE.hindi}</p>
            <h1 className="mt-2 text-4xl leading-tight sm:text-5xl md:text-6xl">Open the Sanduk.<br />Find a treasure made by hand.</h1>
            <p className="mx-auto mt-4 max-w-md text-lg text-ivory/85 md:mx-0">{SITE.tagline}. Thali posh, chowki covers, tulsi ji skirts, kalash poshak and puja aasan, stitched with love.</p>
            <ul className="mt-5 flex flex-nowrap justify-center gap-1 sm:gap-2 md:justify-start" aria-label="Why choose us">
              {['100% handmade', 'Custom colours & sizes', 'Bulk & return gifts'].map((t) => (
                <li key={t} className="whitespace-nowrap rounded-full border border-gold/50 bg-night/40 px-1.5 py-1 text-[10px] text-marigold sm:px-3 sm:text-sm">✦ {t}</li>
              ))}
            </ul>
            <p className="mx-auto mt-5 hidden max-w-md border-l-2 border-gold/60 pl-3 text-left text-sm leading-relaxed text-ivory/75 md:mx-0 md:block">
              Every piece is cut, stitched and finished by hand, made to order for your puja, festival or celebration. Share your colour, size and date on WhatsApp, and we will make it just for you.
            </p>
            <div className="mt-6 flex flex-nowrap justify-center gap-2 sm:gap-3 md:justify-start">
              <Link to="/shop" className="whitespace-nowrap rounded-full bg-rani px-4 py-2.5 text-sm font-medium text-ivory shadow-md transition hover:-translate-y-0.5 sm:px-6 sm:py-3 sm:text-base">Explore the Sanduk</Link>
              <a href={waLink('Namaste Srajan-Sanduk! I have a custom order in mind.')} target="_blank" rel="noreferrer" className="whitespace-nowrap rounded-full border-2 border-gold px-4 py-2.5 text-sm font-medium transition hover:bg-rani/30 sm:px-6 sm:py-3 sm:text-base"><span className="sm:hidden">Custom order</span><span className="hidden sm:inline">Custom order on WhatsApp</span></a>
            </div>
          </div>
          <button onClick={() => setOpen(!open)} aria-label={open ? 'Close the Sanduk' : 'Open the Sanduk'} className="relative cursor-pointer">
            <Mandala className="absolute left-1/2 top-1/2 -z-0 w-[105%] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-30" />
            <div className="relative z-10"><Sanduk open={open} /></div>
          </button>
        </div>
        <ToranDivider drops={false} />
      </section>

      {/* CHEST + MADE BY HAND */}
      <section className="screen"><div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 lg:grid-cols-2">
        <div className="flex flex-col">
          <div className="mb-6 text-center lg:min-h-[5rem] lg:text-left">
            <p className="text-sm font-semibold tracking-[0.25em] text-gold">संग्रह</p>
            <h2 className="mt-1 text-2xl sm:text-3xl">What's inside the Sanduk</h2>
            <p className="mt-1 text-sm text-ivory/80">Every drawer holds a different kind of handmade treasure.</p>
          </div>
          <motion.div {...fade} className="flex-1"><Drawers /></motion.div>
        </div>
        <div className="flex flex-col">
          <div className="mb-6 text-center lg:min-h-[5rem] lg:text-left">
            <p className="text-sm font-semibold tracking-[0.25em] text-gold">हाथों से</p>
            <h2 className="mt-1 text-2xl sm:text-3xl">Made by hand</h2>
            <p className="mt-1 text-sm text-ivory/80">No factory. Just fabric, thread and patience.</p>
          </div>
          <div className="flex flex-1 flex-col rounded-3xl border border-gold/40 bg-gradient-to-b from-maroon to-night p-5 sm:p-6">
            <ol className="relative mb-6">
              <span className="absolute bottom-6 left-[19px] top-6 w-px border-l border-dashed border-gold/60" aria-hidden="true" />
              {PROCESS.map((s, i) => (
                <motion.li key={s.title} {...fade} transition={{ duration: 0.6, delay: i * 0.12 }} className="relative flex gap-4 pb-6 last:pb-0">
                  <span className="z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold bg-wine font-display text-lg text-marigold">{['१', '२', '३'][i]}</span>
                  <div className="pt-1"><h3 className="text-xl">{s.title}</h3><p className="mt-1 text-sm leading-relaxed text-ivory/80">{s.text}</p></div>
                </motion.li>
              ))}
            </ol>
            <div className="mt-auto border-t border-gold/25 pt-5">
              <img src="/made-by-hand.jpg" alt="Srajan Sanduk: old traditions with a new touch. Handmade puja essentials, poshaks and festive creations" loading="lazy"
                className="w-full rounded-2xl ring-1 ring-gold/60" />
            </div>
            <p className="mt-3 text-center text-sm text-gold">हर टाँका प्यार से · every stitch, with love</p>
          </div>
        </div>
      </div></section>

      {/* BESTSELLERS */}
      <section id="bestsellers" className="screen scroll-mt-16 bg-wine/50 py-10">
        <div className="mx-auto max-w-7xl px-4">
          <Heading hindi="सबसे प्रिय" title="Bestsellers" sub="Our most loved pieces." />
          <Row items={best} />
        </div>
      </section>

      {/* HOW TO ORDER */}
      <section><div className="mx-auto w-full max-w-6xl px-4 py-14">
        <Heading hindi="आसान तरीका" title="How to order" />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <li key={s.n} className="relative rounded-2xl bg-[#3b1f6b]/70 p-5 pt-8">
              <span className="absolute -top-5 left-5 grid h-11 w-11 place-items-center rounded-full border-2 border-gold bg-maroon font-display text-xl">{s.n}</span>
              <h3 className="text-lg">{s.title}</h3><p className="mt-1 text-sm text-ivory/85">{s.text}</p>
            </li>
          ))}
        </ol>
      </div></section>

      {/* TESTIMONIALS: hidden until real words are added in src/data/site.js */}
      {reviews.length > 0 && <section className="bg-saffron/15 py-14">
        <div className="mx-auto max-w-5xl px-4">
          <Heading hindi="आपकी बातें" title="Kind words" sub="What our customers say." />
          <div className="no-scrollbar -mx-4 flex snap-x gap-5 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
            {reviews.map((t, i) => (
              <figure key={i} className="stitched w-72 shrink-0 snap-start rounded-2xl bg-maroon p-5 md:w-auto">
                <blockquote className="text-ivory/90">“{t.text}”</blockquote>
                <figcaption className="mt-3 text-sm font-semibold">{t.name}{t.place && <span className="font-normal">, {t.place}</span>}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>}

      {/* FAQ + CTA */}
      <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 lg:grid-cols-2">
        <div>
          <div className="mb-6 text-center lg:text-left">
            <p className="text-sm font-semibold tracking-[0.25em] text-gold">सवाल जवाब</p>
            <h2 className="mt-1 text-2xl sm:text-3xl">Questions, answered</h2>
          </div>
          <FAQ />
        </div>
        <div className="flex">
          <div className="flex w-full flex-col items-center justify-center rounded-3xl border border-gold/50 bg-gradient-to-b from-wine to-night p-8 text-center">
            <Marigold size={56} />
            <h2 className="mt-3 text-2xl sm:text-3xl">Something special in mind?</h2>
            <p className="mx-auto mt-2 max-w-sm text-ivory/85">Tell us the colour, size and date. We will make it just for you.</p>
            <a href={waLink('Namaste Srajan-Sanduk! I have a custom order in mind.')} target="_blank" rel="noreferrer" className="mt-5 inline-block rounded-full bg-marigold px-7 py-3 font-semibold text-plum">Start a custom order</a>
          </div>
        </div>
      </section>
    </>
  )
}
