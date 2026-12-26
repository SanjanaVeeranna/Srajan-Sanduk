import PageHead from '../components/PageHead'
import { Marigold, Diya } from '../components/Art'
import { SITE, waLink } from '../data/site'
import { usePage } from '../lib/usePage'

export default function Story() {
  usePage('Our Story', 'The maker and the craft behind Srajan-Sanduk: old traditions with a new touch.')
  const values = [
    ['Old traditions', 'Puja is personal. We make the small things that dress the thali, the chowki and the Tulsi, the way families always have.'],
    ['A new touch', 'Fresh colours, finer finishing and designs that suit today\'s homes.'],
    ['Upcycled with care', 'Where we can, we give good fabric a second life instead of letting it go to waste.'],
  ]
  return (
    <>
      <PageHead hindi="हमारी कहानी" title="Srajan, the Sanduk" sub={`"Srajan" means creation. "Sanduk" means a treasure chest. ${SITE.name} is a Sanduk of things made by hand.`} />
      <div className="mx-auto max-w-5xl space-y-14 px-4 pb-6">
        <section aria-labelledby="founder" className="grid grid-cols-[6.5rem_1fr] items-center gap-x-4 gap-y-4 md:grid-cols-5 md:gap-x-8 md:gap-y-4">
          <div className="md:col-span-2 md:row-span-2">
            <div className="mx-auto aspect-[3/4] max-w-xs overflow-hidden rounded-t-[999px] rounded-b-xl ring-2 ring-gold/60 md:rounded-b-2xl">
              <img src="/founder.jpg" alt="Manju Sharma, founder of Srajan-Sanduk, smiling in an orange saree" loading="lazy" className="h-full w-full object-cover object-[50%_20%]" />
            </div>
          </div>
          <div className="md:col-span-3 md:self-end">
            <p className="text-xs font-semibold tracking-[0.25em] text-gold sm:text-sm">संस्थापक</p>
            <h2 id="founder" className="mt-1 text-2xl sm:text-3xl">Meet the founder</h2>
            <p className="mt-1 font-display text-xl text-marigold sm:text-2xl">Manju Sharma</p>
          </div>
          <div className="col-span-2 space-y-4 md:col-span-3 md:self-start">
            <p className="text-ivory/85">{SITE.name} is Manju Sharma's small handmade business, sharing {SITE.tagline.toLowerCase()}. Every piece is stitched by hand and made with devotion, for your puja, your festivals and your family's celebrations.</p>
            <p className="rounded-xl border border-dashed border-gold/50 p-3 text-sm text-marigold">जब परंपराएं हाथों के हुनर और दिल के प्यार से जुड़ती हैं, तो हर रचना खास बन जाती है। 'सृजन संदूक' के हर धागे में हमारी संस्कृति की खुशबू और आपके शुभ अवसरों के लिए ढेरों शुभकामनाएं बसी हैं।</p>
            <a href={SITE.instagramUrl} target="_blank" rel="noreferrer" className="inline-block text-marigold underline underline-offset-4">Follow the work on Instagram @{SITE.instagram}</a>
          </div>
        </section>
        <section className="grid gap-5 sm:grid-cols-3">
          {values.map(([t, d], i) => (
            <div key={t} className="rounded-3xl border border-gold/30 bg-maroon/60 p-6 text-center">
              <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-saffron/25">{i === 1 ? <Diya size={36} lit={false} /> : <Marigold size={34} />}</div>
              <h3 className="text-xl">{t}</h3><p className="mt-2 text-sm text-ivory/80">{d}</p>
            </div>
          ))}
        </section>
        <section className="rounded-3xl border border-gold/50 bg-gradient-to-b from-wine to-night p-8 text-center">
          <h2 className="text-2xl">Want something made just for you?</h2>
          <a href={waLink('Namaste Srajan-Sanduk! I would like to talk about a custom piece.')} target="_blank" rel="noreferrer" className="mt-4 inline-block rounded-full bg-marigold px-7 py-3 font-semibold text-plum">Say hello on WhatsApp</a>
        </section>
      </div>
    </>
  )
}
