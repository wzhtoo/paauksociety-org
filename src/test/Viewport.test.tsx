import { render } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import {
  focusWithoutScroll,
  lockPageScroll,
  subscribeViewport,
  viewportBounds,
} from '../lib/browser'
import { preferenceMenuPosition } from '../ui/PreferenceMenu'
import { useViewportMetrics } from '../ui/useViewportMetrics'

function Metrics() {
  useViewportMetrics()
  return null
}

describe('shared mobile browser support', () => {
  it('falls back to the layout viewport when visualViewport is unavailable', () => {
    vi.stubGlobal('visualViewport', undefined)
    vi.stubGlobal('innerWidth', 375)
    vi.stubGlobal('innerHeight', 667)
    expect(viewportBounds()).toEqual({ width: 375, height: 667, left: 0, top: 0 })
  })

  it('uses the visible keyboard viewport and cleans up every event listener', () => {
    const viewport = {
      width: 375,
      height: 300,
      offsetLeft: 12,
      offsetTop: 40,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }
    vi.stubGlobal('visualViewport', viewport)
    const listener = vi.fn()
    const unsubscribe = subscribeViewport(listener)
    expect(viewportBounds()).toEqual({ width: 375, height: 300, left: 12, top: 40 })
    expect(viewport.addEventListener).toHaveBeenCalledWith('resize', listener)
    expect(viewport.addEventListener).toHaveBeenCalledWith('scroll', listener)
    unsubscribe()
    expect(viewport.removeEventListener).toHaveBeenCalledWith('resize', listener)
    expect(viewport.removeEventListener).toHaveBeenCalledWith('scroll', listener)
  })

  it.each([320, 375, 414, 667])(
    'bounds the menu inside a panned %s px keyboard viewport',
    (width) => {
      const position = preferenceMenuPosition(
        { right: width, bottom: 200 },
        { width, height: 260, left: 35, top: 45 },
      )
      expect(position.left).toBeGreaterThanOrEqual(47)
      expect(position.left + position.width).toBeLessThanOrEqual(35 + width - 12)
      expect(position.top).toBeGreaterThanOrEqual(57)
      expect(position.top + position.maxHeight).toBeLessThanOrEqual(45 + 260 - 12)
    },
  )

  it('does not require the newer focus options API', () => {
    const focus = vi.fn((options?: FocusOptions) => {
      if (options) throw new TypeError('Unsupported')
    })
    focusWithoutScroll({ focus } as unknown as HTMLElement)
    expect(focus).toHaveBeenCalledTimes(2)
    expect(focus.mock.calls[1]).toEqual([])
  })

  it('locks and restores the page using the older numeric scroll API', () => {
    vi.stubGlobal('scrollX', 0)
    vi.stubGlobal('scrollY', 450)
    const unlock = lockPageScroll()
    expect(document.body.style.position).toBe('fixed')
    expect(document.body.style.top).toBe('-450px')
    unlock()
    expect(document.body.style.position).toBe('')
    expect(window.scrollTo).toHaveBeenCalledWith(0, 450)
  })

  it('restores pre-existing viewport CSS variables when the admin workspace closes', () => {
    vi.stubGlobal('visualViewport', undefined)
    const style = document.documentElement.style
    style.setProperty('--workspace-viewport-height', '600px')
    const view = render(<Metrics />)
    expect(style.getPropertyValue('--workspace-viewport-height')).toBe(`${window.innerHeight}px`)
    view.unmount()
    expect(style.getPropertyValue('--workspace-viewport-height')).toBe('600px')
    style.removeProperty('--workspace-viewport-height')
  })
})
