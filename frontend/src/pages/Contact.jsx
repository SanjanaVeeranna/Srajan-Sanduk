import { useState, useEffect } from 'react'
import PageHead from '../components/PageHead'
import { Field, inputCls, btnPrimary } from '../components/Field'
import { PRODUCTS, SITE, waLink } from '../data/site'
import { api } from '../lib/api'
import { usePage } from '../lib/usePage'

const empty = { name: '', phone: '', email: '', kind: 'enquiry', productId: '', occasion: '', quantity: '', neededBy: '', message: '', website: '' }

export default function Contact() {
  usePage('Contact & Custom Order', 'Send an enquiry or a custom order request to Srajan-Sanduk, or message us on WhatsApp.')
  const [f, setF] = useState(empty)
  const [state, setState] = useState({ status: 'idle', error: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  useEffect(() => { api.get('/health').catch(() => {}) }, []) // wake the free server while the visitor fills the form
  const prod = PRODUCTS.find((p) => p.id === f.productId)

  const wa = waLink(`Namaste Srajan-Sanduk! I am ${f.name || '(name)'}.\n\n${f.kind === 'custom' ? 'Custom order' : f.kind === 'bulk' ? 'Bulk order' : 'Enquiry'}${prod ? `: ${prod.name}` : ''}\n${f.occasion ? `Occasion: ${f.occasion}\n` : ''}${f.quantity ? `Quantity: ${f.quantity}\n` : ''}${f.neededBy ? `Needed by: ${f.neededBy}\n` : ''}\n${f.message}`)

  async function submit(e) {
    e.preventDefault()
    setState({ status: 'sending', error: '' })
    const body = { name: f.name, phone: f.phone, message: f.message, kind: f.kind, website: f.website }
    if (f.email) body.email = f.email
    if (f.productId) body.productId = f.productId
    if (f.occasion) body.occasion = f.occasion
    if (f.quantity) body.quantity = Number(f.quantity)
    if (f.neededBy) body.neededBy = f.neededBy
    try {
      await api.post('/enquiries', body)
      setState({ status: 'sent', error: '' })
      setF(empty)
    } catch (err) {
      // Server unreachable or slow: hand the enquiry to WhatsApp so it is never lost.
      if (err.status === 0 || err.status >= 500) {
        window.open(wa, '_blank', 'noopener')
        setState({ status: 'fallback', error: '' })
      } else {
        setState({ status: 'error', error: err.message })
      }
    }
  }

  return (
    <>
      <PageHead hindi="संपर्क" title="Contact & Custom Orders" sub="Tell us what you need. We usually reply on WhatsApp the fastest." />
      <div className="mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-5">
        <aside className="space-y-4 md:col-span-2">
          <a href={waLink('Namaste Srajan-Sanduk!')} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-4 font-semibold text-plum">Chat on WhatsApp</a>
          <div className="rounded-2xl border border-gold/30 bg-maroon/60 p-5 text-sm leading-relaxed">
            <p><span className="text-gold">Phone / WhatsApp</span><br /><a className="underline" href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a></p>
            <p className="mt-3"><span className="text-gold">Instagram</span><br /><a className="underline" href={SITE.instagramUrl} target="_blank" rel="noreferrer">@{SITE.instagram}</a></p>
            <p className="mt-3"><span className="text-gold">Location</span><br />{SITE.location}</p>
          </div>
        </aside>

        <form onSubmit={submit} className="space-y-4 rounded-3xl border border-gold/30 bg-maroon/60 p-6 md:col-span-3" noValidate={false}>
          {state.status === 'sent' && <p role="status" className="rounded-xl bg-leaf/30 p-3">Thank you! Your enquiry has reached us. We will reply soon.</p>}
          {state.status === 'fallback' && <p role="status" className="rounded-xl bg-leaf/30 p-3">WhatsApp has opened with your details filled in. Press send there and we will reply soon.</p>}
          {state.status === 'error' && <p role="alert" className="rounded-xl bg-rani/25 p-3">{state.error}</p>}
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Your name" id="c-name"><input id="c-name" required maxLength={80} className={inputCls} value={f.name} onChange={set('name')} autoComplete="name" /></Field>
            <Field label="Phone / WhatsApp" id="c-phone"><input id="c-phone" required type="tel" pattern="[0-9+\- ]{7,20}" title="7 to 20 digits" className={inputCls} value={f.phone} onChange={set('phone')} autoComplete="tel" /></Field>
          </div>
          <Field label="Email (optional)" id="c-email"><input id="c-email" type="email" className={inputCls} value={f.email} onChange={set('email')} autoComplete="email" /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="I want to" id="c-kind"><select id="c-kind" className={inputCls} value={f.kind} onChange={set('kind')}><option value="enquiry">Ask a question</option><option value="custom">Place a custom order</option><option value="bulk">Order in bulk</option></select></Field>
            <Field label="Product (optional)" id="c-prod"><select id="c-prod" className={inputCls} value={f.productId} onChange={set('productId')}><option value="">Not sure yet</option>{PRODUCTS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Occasion" id="c-occ"><input id="c-occ" maxLength={60} className={inputCls} value={f.occasion} onChange={set('occasion')} placeholder="e.g. Diwali" /></Field>
            <Field label="Quantity" id="c-qty"><input id="c-qty" type="number" min="1" max="10000" className={inputCls} value={f.quantity} onChange={set('quantity')} /></Field>
            <Field label="Needed by" id="c-date"><input id="c-date" type="date" className={inputCls} value={f.neededBy} onChange={set('neededBy')} /></Field>
          </div>
          <Field label="Message" id="c-msg"><textarea id="c-msg" required rows={4} maxLength={2000} className={inputCls} value={f.message} onChange={set('message')} placeholder="Colour, size, style, anything that helps" /></Field>
          <div aria-hidden="true" className="absolute -left-[9999px]"><label>Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} /></label></div>
          <div className="flex flex-wrap gap-3">
            <button className={btnPrimary} disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
            <a href={wa} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border-2 border-[#25D366] px-6 py-3 font-medium text-[#25D366] hover:bg-[#25D366]/10">Send on WhatsApp instead</a>
          </div>
        </form>
      </div>
    </>
  )
}
