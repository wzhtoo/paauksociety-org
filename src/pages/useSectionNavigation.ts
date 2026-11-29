import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { publicSectionForLocation, publicSections } from '../content'
import type { PublicSectionId } from '../content'
import { subscribeViewport } from '../lib/browser'
import { useLanguage } from '../i18n'

/** Keep the public menu in sync with hash navigation and scrolling. */
export function useSectionNavigation() {
  const { pathname, hash } = useLocation()
  const { language } = useLanguage()
  const section = publicSectionForLocation(pathname, hash)
  const [active, setActive] = useState<PublicSectionId | undefined>(section?.id)

  useEffect(() => setActive(section?.id), [section?.id])
  useEffect(() => {
    if (pathname !== '/') return
    const headerElement = document.querySelector('.site-header')
    const update = () => {
      const header = headerElement?.getBoundingClientRect()
      const main = document.getElementById('main')
      if (main && header?.height) {
        const offset = `${Math.ceil(header.height) + 16}px`
        if (main.style.getPropertyValue('--public-header-offset') !== offset)
          main.style.setProperty('--public-header-offset', offset)
      }
      const threshold = (header?.bottom ?? 96) + 24
      const measured = publicSections.flatMap(({ id }) => {
        const rect = document.getElementById(id)?.getBoundingClientRect()
        return rect && rect.height > 0 ? [{ id, top: rect.top }] : []
      })
      if (!measured.length) return
      const passed = measured.filter((item) => item.top <= threshold)
      setActive(passed[passed.length - 1]?.id ?? 'home')
    }
    window.addEventListener('scroll', update, { passive: true })
    const unsubscribe = subscribeViewport(update)
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(update) : null
    if (headerElement) observer?.observe(headerElement)
    update()
    return () => {
      window.removeEventListener('scroll', update)
      unsubscribe()
      observer?.disconnect()
    }
  }, [pathname, language])

  return active
}
