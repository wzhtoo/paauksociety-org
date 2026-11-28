import { useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { focusWithoutScroll, lockPageScroll } from '../lib/browser'
import './modal.css'

export function Modal({
  title,
  closeLabel,
  onClose,
  children,
  drawer = false,
  placement = 'end',
}: {
  title: string
  closeLabel: string
  onClose: () => void
  children: ReactNode
  drawer?: boolean
  placement?: 'start' | 'end'
}) {
  const titleId = useId()
  const panel = useRef<HTMLDivElement>(null)
  const close = useRef(onClose)
  useEffect(() => {
    close.current = onClose
  }, [onClose])
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const unlock = lockPageScroll()
    focusWithoutScroll(panel.current)
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close.current()
        return
      }
      if (event.key !== 'Tab') return
      const elements = Array.from(
        panel.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]',
        ) ?? [],
      ).filter(
        (element) =>
          !element.hasAttribute('hidden') && element.getAttribute('aria-hidden') !== 'true',
      )
      const first = elements[0]
      const last = elements[elements.length - 1]
      if (!first) {
        event.preventDefault()
        focusWithoutScroll(panel.current)
      } else if (
        event.shiftKey &&
        (document.activeElement === first || document.activeElement === panel.current)
      ) {
        event.preventDefault()
        last.focus()
      } else if (
        !event.shiftKey &&
        (document.activeElement === last || document.activeElement === panel.current)
      ) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', keydown)
    return () => {
      unlock()
      document.removeEventListener('keydown', keydown)
      if (previous?.isConnected) focusWithoutScroll(previous)
    }
  }, [])
  return createPortal(
    <div
      className={`ui-modal-backdrop${drawer ? ' is-drawer' : ''}${placement === 'start' ? ' is-start' : ''}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="ui-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        ref={panel}
      >
        <div className="ui-modal-heading">
          <h2 id={titleId}>{title}</h2>
          <button
            type="button"
            className="ui-modal-close"
            aria-label={closeLabel}
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  )
}
