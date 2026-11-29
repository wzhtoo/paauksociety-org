/** Shared page clamping and slice bounds for lists and pagination controls. */
export function paginationRange(requestedPage: number, pageSize: number, total: number) {
  const pageCount = Math.max(1, Math.ceil(total / pageSize))
  const page = Math.min(Math.max(1, Math.floor(requestedPage) || 1), pageCount)
  return {
    page,
    pageCount,
    start: (page - 1) * pageSize,
    end: Math.min(page * pageSize, total),
  }
}
