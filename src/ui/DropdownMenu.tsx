import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { focusWithoutScroll, subscribeViewport, viewportBounds } from '../lib/browser'

type Props = {
  id: string
  label: string
  trigger: ReactNode
  children: (close: () => void) => ReactNode
  selectedValue?: string
  className?: string
  triggerClassName?: string
  panelClassName?: string
  width?: number
}

export function dropdownMenuPosition(
  rect: { right: number; bottom: number },
  viewport: { width: number; height: number; left?: number; top?: number },
  preferredWidth = 264,
) {
  const margin = 12
  const x = viewport.left ?? 0
  const y = viewport.top ?? 0
  const width = Math.max(
    0,
    Math.min(
      viewport.width < 768 ? viewport.width - margin * 2 : preferredWidth,
      viewport.width - margin * 2,
    ),
  )
  const top = Math.min(
    Math.max(y + margin, rect.bottom + 8),
    Math.max(y + margin, y + viewport.height - 80),
  )
  const left =
    viewport.width < 768
      ? x + margin
      : Math.max(x + margin, Math.min(rect.right - width, x + viewport.width - width - margin))
  return { width, top, left, maxHeight: Math.max(0, y + viewport.height - top - margin) }
}

/** Shared portal, viewport bounds, dismissal and keyboard behavior for header menus. */
export function DropdownMenu({
  id,
  label,
  trigger: triggerContent,
  children,
  selectedValue,
  className = '',
  triggerClassName = '',
  panelClassName = '',
  width = 264,
}: Props) {
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState<ReturnType<typeof dropdownMenuPosition> | null>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const initialFocus = useRef<'selected' | 'first' | 'last'>('selected')
  const search = useRef({ value: '', time: 0 })
  const items = () =>
    Array.from(
      panel.current?.querySelectorAll<HTMLElement>(
        '[role="menuitem"]:not(:disabled), [role="menuitemradio"]:not(:disabled)',
      ) ?? [],
    )
  const close = () => {
    setOpen(false)
    focusWithoutScroll(trigger.current)
  }
  useLayoutEffect(() => {
    if (!open) {
      setPosition(null)
      search.current = { value: '', time: 0 }
      return
    }
    if (!trigger.current) return
    setPosition(
      dropdownMenuPosition(trigger.current.getBoundingClientRect(), viewportBounds(), width),
    )
  }, [open, width])
  useLayoutEffect(() => {
    if (!open || !position) return
    const buttons = items()
    const selected = buttons.find((button) => button.dataset.value === selectedValue)
    const target =
      initialFocus.current === 'last'
        ? buttons[buttons.length - 1]
        : initialFocus.current === 'first'
          ? buttons[0]
          : selected ?? buttons[0]
    focusWithoutScroll(target)
    target?.scrollIntoView?.({ block: 'nearest' })
    initialFocus.current = 'selected'
  }, [open, position, selectedValue])
  useEffect(() => {
    if (!open) return
    const outside = (event: PointerEvent) => {
      const target = event.target as Node
      if (!trigger.current?.contains(target) && !panel.current?.contains(target)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    const unsubscribe = subscribeViewport(() => setOpen(false))
    return () => {
      document.removeEventListener('pointerdown', outside)
      unsubscribe()
    }
  }, [open])

  return (
    <div className={`preference-menu ${className}`}>
      <button
        ref={trigger}
        type="button"
        className={`preference-trigger ${triggerClassName}`}
        aria-label={label}
        title={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            initialFocus.current = event.key === 'ArrowDown' ? 'first' : 'last'
            setOpen(true)
          }
        }}
      >
        {triggerContent}
      </button>
      {open &&
        createPortal(
          <div
            ref={panel}
            id={id}
            className={`preference-panel ${panelClassName}`}
            role="menu"
            aria-label={label}
            style={{ ...position, visibility: position ? 'visible' : 'hidden' }}
            onKeyDown={(event) => {
              if (event.key === 'Escape' || event.key === 'Tab') {
                if (event.key === 'Escape') {
                  event.preventDefault()
                  event.stopPropagation()
                }
                close()
                return
              }
              const buttons = items()
              const index = buttons.indexOf(document.activeElement as HTMLElement)
              if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
                event.preventDefault()
                const next =
                  event.key === 'Home'
                    ? 0
                    : event.key === 'End'
                      ? buttons.length - 1
                      : (index + (event.key === 'ArrowDown' ? 1 : -1) + buttons.length) %
                        buttons.length
                focusWithoutScroll(buttons[next])
                buttons[next]?.scrollIntoView?.({ block: 'nearest' })
              } else if (event.key === ' ' && document.activeElement?.tagName === 'A') {
                event.preventDefault()
                const link = document.activeElement as HTMLAnchorElement
                link.click()
              } else if (
                event.key.length === 1 &&
                !event.altKey &&
                !event.ctrlKey &&
                !event.metaKey &&
                event.key !== ' '
              ) {
                event.preventDefault()
                const now = Date.now()
                search.current = {
                  value:
                    now - search.current.time < 600 ? search.current.value + event.key : event.key,
                  time: now,
                }
                const next = buttons.find((button) =>
                  (button.dataset.searchLabel ?? button.textContent ?? '')
                    .trim()
                    .toLocaleLowerCase()
                    .startsWith(search.current.value.toLocaleLowerCase()),
                )
                focusWithoutScroll(next)
              }
            }}
          >
            {children(close)}
          </div>,
          document.body,
        )}
    </div>
  )
}
