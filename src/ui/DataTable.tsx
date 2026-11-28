import type { ReactNode } from 'react'
import './data-table.css'

export type DataColumn<T> = {
  key: string
  label: string
  render: (item: T) => ReactNode
  primary?: boolean
  action?: boolean
}

/** One semantic table becomes labelled cards on small screens, without duplicate rows. */
export function DataTable<T>({
  label,
  items,
  columns,
  rowKey,
}: {
  label: string
  items: T[]
  columns: DataColumn<T>[]
  rowKey: (item: T) => string
}) {
  return (
    <div className="data-table-container">
      <table className="data-table" role="table">
        <caption className="sr-only">{label}</caption>
        <thead role="rowgroup">
          <tr role="row">
            {columns.map((column) => (
              <th role="columnheader" scope="col" key={column.key}>
                <span className={column.action ? 'sr-only' : undefined}>{column.label}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {items.map((item) => (
            <tr role="row" key={rowKey(item)}>
              {columns.map((column) => (
                <td
                  role="cell"
                  key={column.key}
                  className={`${column.primary ? 'data-cell-primary' : ''}${column.action ? ' data-cell-action' : ''}`}
                >
                  <span className="data-cell-label" aria-hidden="true">
                    {column.label}
                  </span>
                  <div className="data-cell-value">{column.render(item)}</div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
