import { Link, useLocation } from 'react-router-dom'
import { Diya } from '../components/Art'

export default function ComingSoon() {
  const { pathname } = useLocation()
  return (
    <section className="mx-auto max-w-md px-4 py-24 text-center">
      <Diya size={90} className="mx-auto" />
      <h1 className="mt-4 text-3xl">Page not found</h1>
      <p className="mt-2 text-ivory/80"><code>{pathname}</code> is not a page we have.</p>
      <Link to="/" className="mt-6 inline-block rounded-full bg-rani px-6 py-3 text-ivory">Back to home</Link>
    </section>
  )
}
