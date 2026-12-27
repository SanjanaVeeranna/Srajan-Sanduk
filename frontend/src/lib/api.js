// Thin fetch wrapper. In dev, Vite proxies /api to FastAPI on :8000 so cookies stay same-origin.
const BASE = import.meta.env.VITE_API_URL || ''

export class ApiError extends Error {
  constructor(status, message) { super(message); this.status = status }
}

async function request(method, path, body, timeoutMs = 20000) {
  let res
  const ctl = new AbortController()
  const timer = setTimeout(() => ctl.abort(), timeoutMs)
  try {
    res = await fetch(`${BASE}/api${path}`, {
      method,
      signal: ctl.signal,
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    clearTimeout(timer)
    throw new ApiError(0, 'Could not reach the server. Please try again, or message us on Instagram.')
  }
  clearTimeout(timer)
  if (res.status === 204) return null
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const d = data.detail
    const msg = Array.isArray(data.errors) && data.errors.length ? data.errors.map((e) => e.message).join('. ') : typeof d === 'string' ? d : Array.isArray(d) ? d.map((e) => e.msg?.replace('Value error, ', '')).join('. ') : 'Something went wrong.'
    throw new ApiError(res.status, msg)
  }
  return data
}

export const api = {
  get: (p) => request('GET', p),
  post: (p, b) => request('POST', p, b ?? {}),
}
