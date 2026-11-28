/** Safari versions with the older MediaQueryList API still need live theme updates. */
export function subscribeMediaQuery(
  media: MediaQueryList,
  onChange: (event: MediaQueryListEvent) => void,
) {
  if (typeof media.addEventListener === 'function') {
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }
  if (typeof media.addListener === 'function') {
    media.addListener(onChange)
    return () => media.removeListener(onChange)
  }
  return () => {}
}

/** A missing optional Intl API must not prevent the application from opening. */
export function createRegionFormatter(language: string): (code: string) => string {
  try {
    if (typeof Intl.DisplayNames === 'function') {
      const display = new Intl.DisplayNames([language], { type: 'region' })
      return (code) => display.of(code) ?? code
    }
  } catch {
    /* Region codes remain a usable fallback. */
  }
  return (code) => code
}

/** Bounds visible above the iOS keyboard; older browsers fall back to innerHeight. */
export function viewportBounds() {
  const viewport = window.visualViewport
  return {
    width: viewport?.width || window.innerWidth,
    height: viewport?.height || window.innerHeight,
    left: viewport?.offsetLeft || 0,
    top: viewport?.offsetTop || 0,
  }
}

export function subscribeViewport(onChange: () => void) {
  const viewport = window.visualViewport
  window.addEventListener('resize', onChange)
  window.addEventListener('orientationchange', onChange)
  viewport?.addEventListener?.('resize', onChange)
  viewport?.addEventListener?.('scroll', onChange)
  return () => {
    window.removeEventListener('resize', onChange)
    window.removeEventListener('orientationchange', onChange)
    viewport?.removeEventListener?.('resize', onChange)
    viewport?.removeEventListener?.('scroll', onChange)
  }
}

export function focusWithoutScroll(element: HTMLElement | null | undefined) {
  if (!element) return
  try {
    element.focus({ preventScroll: true })
  } catch {
    element.focus()
  }
}

/** Fixed-body locking also works on Safari versions that ignore overflow-only locks. */
export function lockPageScroll() {
  const body = document.body
  const scroll = { x: window.scrollX, y: window.scrollY }
  const properties = ['position', 'top', 'left', 'width', 'overflow'] as const
  const saved = properties.map((property) => body.style[property])
  body.style.position = 'fixed'
  body.style.top = `${-scroll.y}px`
  body.style.left = `${-scroll.x}px`
  body.style.width = '100%'
  body.style.overflow = 'hidden'
  return () => {
    properties.forEach((property, index) => {
      body.style[property] = saved[index]
    })
    const rootStyle = document.documentElement.style
    const behavior = rootStyle.scrollBehavior
    rootStyle.scrollBehavior = 'auto'
    window.scrollTo(scroll.x, scroll.y)
    rootStyle.scrollBehavior = behavior
  }
}
