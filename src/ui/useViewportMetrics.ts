import { useEffect } from 'react'
import { subscribeViewport, viewportBounds } from '../lib/browser'

/** CSS variables also reach portalled dialogs; no browser/device sniffing is needed. */
export function useViewportMetrics() {
  useEffect(() => {
    const style = document.documentElement.style
    const names = ['--workspace-viewport-height', '--workspace-viewport-top'] as const
    const previous = names.map((name) => style.getPropertyValue(name))
    function update() {
      const viewport = viewportBounds()
      style.setProperty(names[0], `${viewport.height}px`)
      style.setProperty(names[1], `${viewport.top}px`)
    }
    update()
    const unsubscribe = subscribeViewport(update)
    return () => {
      unsubscribe()
      names.forEach((name, index) => {
        if (previous[index]) style.setProperty(name, previous[index])
        else style.removeProperty(name)
      })
    }
  }, [])
}
