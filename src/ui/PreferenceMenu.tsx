import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Check } from 'lucide-react'
import { focusWithoutScroll, subscribeViewport, viewportBounds } from '../lib/browser'

type Option<T extends string> = {
  value: T
  label: string
  icon?: ReactNode
  language?: string
  short?: string
}
type Props<T extends string> = {
  id: string
  label: string
  value: T
  options: readonly Option<T>[]
  onChange: (value: T) => void
  children: ReactNode
  className?: string
  triggerClassName?: string
  width?: number
}

export function preferenceMenuPosition(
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

/** Shared keyboard, focus, dismissal, and viewport bounds for header preferences. */
export function PreferenceMenu<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
  children,
  className = '',
  triggerClassName = '',
  width = 264,
}: Props<T>) {
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState<ReturnType<typeof preferenceMenuPosition> | null>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const initialFocus = useRef<'selected' | 'first' | 'last'>('selected')
  const search = useRef({ value: '', time: 0 })
  const close = (restoreFocus = true) => {
    setOpen(false)
    if (restoreFocus) focusWithoutScroll(trigger.current)
  }
  useLayoutEffect(() => {
    if (!open) {
      setPosition(null)
      return
    }
    if (!trigger.current) return
    setPosition(
      preferenceMenuPosition(trigger.current.getBoundingClientRect(), viewportBounds(), width),
    )
  }, [open, width])
  useLayoutEffect(() => {
    if (!open || !position) return
    const buttons = Array.from(
      panel.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]') ?? [],
    )
    const selected = buttons.find((button) => button.dataset.value === value)
    const target =
      initialFocus.current === 'first'
        ? buttons[0]
        : initialFocus.current === 'last'
          ? buttons[buttons.length - 1]
          : selected
    focusWithoutScroll(target)
    target?.scrollIntoView?.({ block: 'nearest' })
    initialFocus.current = 'selected'
  }, [open, position, value])
  useEffect(() => {
    if (!open) return
    const outside = (event: PointerEvent) => {
      const target = event.target as Node
      if (!trigger.current?.contains(target) && !panel.current?.contains(target)) setOpen(false)
    }
    const onResize = () => setOpen(false)
    document.addEventListener('pointerdown', outside)
    const unsubscribe = subscribeViewport(onResize)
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
        {children}
      </button>
      {open &&
        createPortal(
          <div
            ref={panel}
            id={id}
            className="preference-panel"
            role="menu"
            aria-label={label}
            style={{ ...position, visibility: position ? 'visible' : 'hidden' }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.preventDefault()
                event.stopPropagation()
                close()
                return
              }
              if (event.key === 'Tab') {
                close()
                return
              }
              const buttons = Array.from(
                panel.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]') ?? [],
              )
              const index = buttons.indexOf(document.activeElement as HTMLButtonElement)
              if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
                event.preventDefault()
                const next =
                  event.key === 'Home'
                    ? 0
                    : event.key === 'End'
                      ? buttons.length - 1
                      : (index + (event.key === 'ArrowDown' ? 1 : -1) + buttons.length) %
                        buttons.length
                buttons[next]?.focus()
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
                const next = options.findIndex((option) =>
                  option.label
                    .toLocaleLowerCase()
                    .startsWith(search.current.value.toLocaleLowerCase()),
                )
                if (next >= 0) buttons[next]?.focus()
              }
            }}
          >
            <p className="preference-panel-title">{label}</p>
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                role="menuitemradio"
                tabIndex={-1}
                aria-checked={value === option.value}
                data-value={option.value}
                onClick={() => {
                  onChange(option.value)
                  close()
                }}
              >
                {option.icon}
                <span lang={option.language} className="preference-option-label">
                  {option.label}
                </span>
                {option.short && (
                  <span className="preference-option-code" aria-hidden="true">
                    {option.short}
                  </span>
                )}
                {value === option.value && <Check size={17} aria-hidden="true" />}
              </button>
            ))}
          </div>,
          document.body,
        )}
    </div>
  )
}
