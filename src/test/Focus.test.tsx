import { fireEvent, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderPage } from './support'

describe('shared focus appearance', () => {
  it('does not retain a keyboard ring after a mouse language selection', async () => {
    const user = userEvent.setup()
    renderPage()
    const trigger = screen.getByRole('button', { name: 'Language' })
    await user.click(trigger)
    await user.click(screen.getByRole('menuitemradio', { name: 'English' }))
    expect(document.activeElement).toBe(trigger)
    expect(trigger.hasAttribute('data-focus-visible-added')).toBe(false)
    expect(document.documentElement.hasAttribute('data-js-focus-visible')).toBe(true)
  })

  it('keeps the indicator for keyboard menus and returns focus to the trigger', async () => {
    const user = userEvent.setup()
    renderPage()
    const trigger = screen.getByRole('button', { name: 'Language' })
    await user.click(trigger)
    await user.keyboard('{ArrowDown}')
    expect(document.activeElement?.hasAttribute('data-focus-visible-added')).toBe(true)
    await user.keyboard('{Escape}')
    expect(document.activeElement).toBe(trigger)
    expect(trigger.hasAttribute('data-focus-visible-added')).toBe(true)
  })

  it('opens an FAQ by click without a keyboard outline and preserves Tab navigation', async () => {
    const user = userEvent.setup()
    renderPage('/faq')
    const question = document.querySelector('summary')!
    await user.click(question)
    expect(question.closest('details')?.open).toBe(true)
    expect(question.hasAttribute('data-focus-visible-added')).toBe(false)
    await user.keyboard('{Tab}{Shift>}{Tab}{/Shift}')
    expect(document.activeElement).toBe(question)
    expect(question.hasAttribute('data-focus-visible-added')).toBe(true)
  })

  it('distinguishes touch focus from keyboard focus on the same control', () => {
    renderPage()
    const trigger = screen.getByRole('button', { name: 'Language' })
    fireEvent.touchStart(trigger)
    trigger.focus()
    expect(trigger.hasAttribute('data-focus-visible-added')).toBe(false)
    fireEvent.keyDown(trigger, { key: 'Tab' })
    expect(trigger.hasAttribute('data-focus-visible-added')).toBe(true)
  })

  it('preserves editing focus for a clicked text field', async () => {
    const user = userEvent.setup()
    renderPage('/faq')
    const input = screen.getByRole('searchbox')
    await user.click(input)
    expect(document.activeElement).toBe(input)
    expect(input.hasAttribute('data-focus-visible-added')).toBe(true)
  })
})
