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
