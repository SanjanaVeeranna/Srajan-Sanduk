import { useEffect } from 'react'
export function usePage(title, description) {
  useEffect(() => {
    document.title = `${title} · Srajan-Sanduk`
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    window.scrollTo(0, 0)
  }, [title, description])
}
