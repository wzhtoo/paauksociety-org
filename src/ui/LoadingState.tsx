import './loading-state.css'

export function LoadingState({ label }: { label: string }) {
  return (
    <div className="loading-state" role="status">
      <span className="loading-state-spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}
