export const inputCls = 'w-full rounded-xl border border-gold/40 bg-night/60 px-4 py-3 text-ivory placeholder:text-ivory/40 focus:border-gold'
export function Field({ label, id, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-marigold">{label}</label>
      {children}
      {error && <p className="mt-1 text-sm text-rani" role="alert">{error}</p>}
    </div>
  )
}
export const btnPrimary = 'inline-flex items-center justify-center rounded-full bg-rani px-6 py-3 font-medium text-ivory transition hover:bg-rani/85 disabled:opacity-60'
export const btnGhost = 'inline-flex items-center justify-center rounded-full border-2 border-gold px-6 py-3 font-medium transition hover:bg-rani/20'
