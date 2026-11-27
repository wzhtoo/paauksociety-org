import { fireEvent, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { preferenceMenuPosition } from '../ui/PreferenceMenu'
import { renderPage } from './support'

describe('mobile preference menus', () => {
  it.each([320, 360, 390, 480, 768, 1280])('keeps the menu within a %s px viewport', (width) => {
    for (const right of [44, width / 2, width - 12]) {
      const position = preferenceMenuPosition({ right, bottom: 110 }, { width, height: 480 })
      expect(position.left).toBeGreaterThanOrEqual(12)
      expect(position.left + position.width).toBeLessThanOrEqual(width - 12)
      expect(position.top + position.maxHeight).toBeLessThanOrEqual(480 - 12)
    }
  })

  it('opens a themed full-width mobile menu, selects a language, and restores focus', async () => {
    vi.stubGlobal('innerWidth', 320)
    vi.stubGlobal('innerHeight', 480)
    const user = userEvent.setup()
    renderPage('/application')
    const trigger = screen.getByRole('button', { name: 'Language' })
    await user.click(trigger)
    const menu = screen.getByRole('menu', { name: 'Language' })
    expect(menu.parentElement).toBe(document.body)
    expect(menu.style.left).toBe('12px')
    expect(menu.style.width).toBe('296px')
    expect(within(menu).getAllByRole('menuitemradio')).toHaveLength(6)
    expect(document.activeElement).toBe(
      within(menu).getByRole('menuitemradio', { name: 'English' }),
    )
    await user.keyboard('{End}{Enter}')
    expect(document.documentElement.lang).toBe('vi')
    expect(screen.queryByRole('menu')).toBeNull()
    expect(document.activeElement).toBe(trigger)
    expect(trigger.textContent).toContain('VI')
  })

  it('supports first/last keyboard entry after reopening and dismisses on Escape', async () => {
    const user = userEvent.setup()
    renderPage()
    const trigger = screen.getByRole('button', { name: 'Language' })
    trigger.focus()
    await user.keyboard('{ArrowUp}')
    expect(document.activeElement).toBe(screen.getByRole('menuitemradio', { name: 'Tiếng Việt' }))
    await user.keyboard('{Escape}{ArrowDown}')
    expect(document.activeElement).toBe(screen.getByRole('menuitemradio', { name: 'English' }))
    await user.keyboard('{Escape}')
    expect(document.activeElement).toBe(trigger)
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('keeps one preference menu open and closes it on outside click or resize', async () => {
    const user = userEvent.setup()
    renderPage()
    await user.click(screen.getByRole('button', { name: 'Appearance' }))
    await user.click(screen.getByRole('button', { name: 'Language' }))
    expect(screen.getAllByRole('menu')).toHaveLength(1)
    expect(screen.getByRole('menu', { name: 'Language' })).toBeTruthy()
    await user.click(document.body)
    expect(screen.queryByRole('menu')).toBeNull()
    await user.click(screen.getByRole('button', { name: 'Language' }))
    fireEvent.resize(window)
    expect(screen.queryByRole('menu')).toBeNull()
  })
})
