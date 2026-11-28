import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { createRegionFormatter } from '../lib/browser'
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

  it('does not require matchMedia for navigation or language controls', () => {
    vi.stubGlobal('matchMedia', undefined)
    renderPage()
    expect(screen.getByRole('button', { name: 'Language' })).toBeTruthy()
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
