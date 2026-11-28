import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { AdminRepository, AdminSnapshot, Staff } from './domain'
import { errorText } from './copy'
import { useAdminText } from './copy'

type AdminContextValue = {
  data: AdminSnapshot
  profile: Staff
  demo: boolean
  repository: AdminRepository
  busy: boolean
  refreshing: boolean
  notice: string
  clearNotice: () => void
  scope: string
  setScope: (value: string) => void
  refresh: () => Promise<void>
  perform: (operation: () => Promise<void>) => Promise<boolean>
}
const Context = createContext<AdminContextValue | null>(null)
export function AdminProvider({
  profile,
  repository,
  demo,
  children,
}: {
  profile: Staff
  repository: AdminRepository
  demo: boolean
  children: ReactNode
}) {
  const a = useAdminText()
  const [data, setData] = useState<AdminSnapshot | null>(null)
  const [scope, setScope] = useState('all')
  const [busy, setBusy] = useState(false)
  const saving = useRef(false)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState<unknown>(null)
  const [notice, setNotice] = useState('')
  const generation = useRef(0)
  const refresh = useCallback(async () => {
    const request = ++generation.current
    setRefreshing(true)
    try {
      const snapshot = await repository.load()
      if (request === generation.current) {
        setData(snapshot)
        setError(null)
      }
    } catch (error) {
      if (request === generation.current) setError(error)
    } finally {
      if (request === generation.current) setRefreshing(false)
    }
  }, [repository])
  useEffect(() => {
    void refresh()
    return () => {
      generation.current++
    }
  }, [refresh])
  async function perform(operation: () => Promise<void>) {
    if (saving.current) return false
    saving.current = true
    setBusy(true)
    setNotice('')
    try {
      await operation()
      await refresh()
      setNotice('Changes saved.')
      return true
    } finally {
      saving.current = false
      setBusy(false)
    }
  }
  if (error) {
    const message = errorText(error)
    return (
      <div className="admin-state" role="alert">
        <h1>{a('Workspace unavailable', 'ဒေတာကို ဖတ်မရပါ')}</h1>
        <p>{a(...message)}</p>
        <button
          className="button button-primary"
          onClick={() => void refresh()}
          disabled={refreshing}
        >
          {a(refreshing ? 'Loading workspace…' : 'Try again')}
        </button>
      </div>
    )
  }
  if (!data)
    return (
      <div className="admin-state" role="status">
        <span className="admin-spinner" />
        {a('Loading workspace…')}
      </div>
    )
  const currentProfile = data.staff.find((staff) => staff.user_id === profile.user_id) ?? {
    ...profile,
    active: false,
  }
  return (
    <Context.Provider
      value={{
        data,
        profile: currentProfile,
        repository,
        demo,
        busy,
        refreshing,
        notice,
        clearNotice: () => setNotice(''),
        scope,
        setScope,
        refresh,
        perform,
      }}
    >
      {children}
    </Context.Provider>
  )
}
export function useAdmin() {
  const context = useContext(Context)
  if (!context) throw new Error('Admin workspace provider is missing')
  return context
}
