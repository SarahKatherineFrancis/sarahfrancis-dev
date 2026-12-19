import { useEffect } from 'react'
import { useLocation } from 'react-router'

// The router changes pages without a full reload, so the browser doesn't
// scroll for us. This scrolls to #section links, or back to the top on a new page.
export function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
      return
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
