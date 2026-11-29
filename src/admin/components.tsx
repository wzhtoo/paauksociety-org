import { cloneElement, isValidElement, useId, useState } from 'react'
import type { ReactElement, ReactNode } from 'react'
import { Link } from 'react-router'
import { DataTable } from '../ui/DataTable'
import { paginationRange } from '../ui/pagination'
import { CheckCircle2, FileText, X } from 'lucide-react'
import { useLanguage } from '../i18n'
import { useAdminText, errorText } from './copy'
import { useAdmin } from './context'
import { dateLabel, initials, statuses } from './domain'
import type { Application } from './domain'

export function StatusBadge({
  status,
}: {
  status: Application['status'] | 'active' | 'paused' | 'suspended'
}) {
  const a = useAdminText()
  const config =
    status in statuses
      ? statuses[status as Application['status']]
      : {
          tone: status === 'active' ? 'green' : 'neutral',
          label: status === 'active' ? 'Active' : status === 'paused' ? 'Paused' : 'Suspended',
        }
  return <span className={`admin-badge tone-${config.tone}`}>{a(config.label)}</span>
}
export function Avatar({ name, small = false }: { name: string; small?: boolean }) {
  return (
    <span className={`admin-avatar${small ? ' is-small' : ''}`} aria-hidden="true">
      {initials(name)}
    </span>
  )
}
export function PageHeading({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string
  title: string
  description: string
  children?: ReactNode
}) {
  return (
    <div className="admin-page-heading">
      <div>
        {eyebrow && <span className="admin-overline">{eyebrow}</span>}
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="admin-heading-actions">{children}</div>
    </div>
  )
}
export function Panel({
  title,
  description,
  action,
  children,
  className = '',
}: {
  title: string
  description?: string
  action?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`admin-panel ${className}`}>
      <div className="admin-panel-heading">
        <div>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}
export function EmptyState({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children?: ReactNode
}) {
  return (
    <div className="admin-empty">
      <span className="admin-empty-icon">
        <FileText size={26} />
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </div>
  )
}
export function Field({
  label,
  children,
  hint,
  full = false,
}: {
  label: string
  children: ReactNode
  hint?: string
  full?: boolean
}) {
  const hintId = useId()
  const control =
    hint && isValidElement(children) && typeof children.type === 'string'
      ? cloneElement(children as ReactElement<{ 'aria-describedby'?: string }>, {
          'aria-describedby': hintId,
        })
      : children
  return (
    <div className={`admin-field${full ? ' is-full' : ''}`}>
      <label>
        <span>{label}</span>
        {control}
      </label>
      {hint && <small id={hintId}>{hint}</small>}
    </div>
  )
}
export function FormActions({ onClose, busy }: { onClose: () => void; busy: boolean }) {
  const a = useAdminText()
  return (
    <div className="admin-form-actions">
      <button type="button" className="button button-outline" onClick={onClose} disabled={busy}>
        {a('Cancel')}
      </button>
      <button type="submit" className="button button-primary" disabled={busy}>
        {a(busy ? 'Saving…' : 'Save changes')}
      </button>
    </div>
  )
}
export function FormError({ message }: { message: string }) {
  return message ? (
    <p className="admin-form-error" role="alert">
      {message}
    </p>
  ) : null
}
export function useSave(onClose: () => void) {
  const { perform, busy } = useAdmin()
  const a = useAdminText()
  const [error, setError] = useState('')
  async function save(operation: () => Promise<void>) {
    setError('')
    try {
      if (await perform(operation)) onClose()
    } catch (error) {
      setError(a(...errorText(error)))
    }
  }
  return {
    save,
    error,
    setError,
    busy,
    close: () => {
      if (!busy) onClose()
    },
  }
}
export function SavedNotice() {
  const { notice, clearNotice } = useAdmin()
  const a = useAdminText()
  return notice ? (
    <div className="admin-notice" role="status">
      <CheckCircle2 size={19} />
      <span>{a(notice)}</span>
      <button className="admin-icon-button" onClick={clearNotice} aria-label={a('Close')}>
        <X size={17} />
      </button>
    </div>
  ) : null
}
export function ApplicationTable({ items, base }: { items: Application[]; base: string }) {
  const { data } = useAdmin()
  const a = useAdminText()
  const { language } = useLanguage()
  return (
    <DataTable
      label={a('Applications')}
      items={items}
      rowKey={(item) => item.id}
      columns={[
        {
          key: 'applicant',
          label: a('Applicant'),
          primary: true,
          render: (item) => (
            <div className="admin-person">
              <Avatar name={item.full_name} small />
              <div>
                <Link
                  to={`${base}/applications/${item.id}`}
                  className="admin-person-name data-cell-title"
                >
                  {item.full_name}
                </Link>
                <span>
                  {item.reference} <span aria-hidden="true">·</span> {item.country}
                </span>
              </div>
            </div>
          ),
        },
        {
          key: 'centre',
          label: a('Centre'),
          render: (item) =>
            data.centres.find((centre) => centre.id === item.centre_id)?.name ?? '—',
        },
        {
          key: 'stay',
          label: a('Stay dates'),
          render: (item) => (
            <>
              <span className="admin-date-range data-cell-wrap">
                {dateLabel(item.arrival, language)} – {dateLabel(item.departure, language)}
              </span>
              <span className="admin-table-secondary">
                {new Date(item.arrival).getUTCFullYear()}
              </span>
            </>
          ),
        },
        {
          key: 'status',
          label: a('Status'),
          render: (item) => <StatusBadge status={item.status} />,
        },
        {
          key: 'review',
          label: a('Review'),
          action: true,
          render: (item) => (
            <Link
              className="admin-review-link"
              to={`${base}/applications/${item.id}`}
              aria-label={`${a('Review')} ${item.full_name}`}
            >
              {a('Review')}
            </Link>
          ),
        },
      ]}
    />
  )
}
export function Pagination({
  page,
  pageSize,
  total,
  onChange,
}: {
  page: number
  pageSize: number
  total: number
  onChange: (page: number) => void
}) {
  const a = useAdminText()
  const range = paginationRange(page, pageSize, total)
  return (
    <div className="admin-pagination">
      <span>
        {total ? range.start + 1 : 0}–{range.end}{' '}
        <span className="admin-muted">/ {total}</span>
      </span>
      <div>
        <button onClick={() => onChange(range.page - 1)} disabled={range.page <= 1}>
          {a('Previous')}
        </button>
        <span>
          {range.page} / {range.pageCount}
        </span>
        <button onClick={() => onChange(range.page + 1)} disabled={range.page >= range.pageCount}>
          {a('Next')}
        </button>
      </div>
    </div>
  )
}
