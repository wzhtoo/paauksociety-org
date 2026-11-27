import { act, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { createRegionFormatter, subscribeMediaQuery } from '../lib/browser'
import { renderPage } from './support'

describe('older browser fallbacks', () => {
  it('navigates using the older numeric scrollTo API', async () => {
    const scrollTo = vi.fn((left: unknown, top: unknown) => {
      if (typeof left !== 'number' || typeof top !== 'number')
        throw new Error('Unsupported scrolling options')
    })
    vi.stubGlobal('scrollTo', scrollTo)
    const user = userEvent.setup()
    renderPage('/missing-page')
    await user.click(screen.getByRole('link', { name: 'Return home' }))
    expect(scrollTo).toHaveBeenCalledWith(0, 0)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('A quiet place.')
  })

  it('subscribes and cleans up using the modern media-query API', () => {
    const media = { addEventListener: vi.fn(), removeEventListener: vi.fn() }
    const listener = vi.fn()
    const unsubscribe = subscribeMediaQuery(media as unknown as MediaQueryList, listener)
    expect(media.addEventListener).toHaveBeenCalledWith('change', listener)
    unsubscribe()
    expect(media.removeEventListener).toHaveBeenCalledWith('change', listener)
  })

  it('follows system appearance using Safari’s older addListener API', () => {
    const media = { matches: false, addListener: vi.fn(), removeListener: vi.fn() }
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => media),
    )
    const view = renderPage()
    expect(document.documentElement.dataset.theme).toBe('light')
    const listener = media.addListener.mock.calls[0][0]
    act(() => listener({ matches: true }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    view.unmount()
    expect(media.removeListener).toHaveBeenCalledWith(listener)
  })

  it('opens without matchMedia when the optional appearance API is absent', () => {
    vi.stubGlobal('matchMedia', undefined)
    renderPage()
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(screen.getByRole('button', { name: 'Appearance' })).toBeTruthy()
  })

  it('keeps the application usable without Intl.DisplayNames', () => {
    const fallbackIntl = Object.create(Intl)
    Object.defineProperty(fallbackIntl, 'DisplayNames', { value: undefined })
    vi.stubGlobal('Intl', fallbackIntl)
    renderPage('/application')
    const countries = screen.getByLabelText(/^Country \/ nationality/)
    expect(within(countries).getByRole('option', { name: 'MM' })).toBeTruthy()
    expect(createRegionFormatter('my')('MM')).toBe('MM')
  })

  it('uses region codes if the native formatter rejects a locale', () => {
    expect(createRegionFormatter('not_a_locale')('MM')).toBe('MM')
  })

  it('uses localized region names when available', () => {
    expect(createRegionFormatter('en')('US')).toBe('United States')
  })
})
