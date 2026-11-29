import { Navigate, Route, Routes } from 'react-router'
import { AdminLayout } from './AdminLayout'
import { Dashboard } from './Dashboard'
import { Applications } from './Applications'
import { Centres } from './Centres'
import { Team } from './Team'
import { Activity } from './Activity'

export function WorkspaceRoutes({ demo, onSignOut }: { demo: boolean; onSignOut: () => void }) {
  const base = demo ? '/admin/demo' : '/admin'
  return (
    <Routes>
      <Route element={<AdminLayout base={base} onSignOut={onSignOut} />}>
        <Route index element={<Dashboard base={base} />} />
        <Route path="applications" element={<Applications base={base} />} />
        <Route path="applications/:id" element={<Applications base={base} />} />
        <Route path="centres" element={<Centres base={base} />} />
        <Route path="team" element={<Team />} />
        <Route path="activity" element={<Activity />} />
        <Route path="*" element={<Navigate to={base} replace />} />
      </Route>
    </Routes>
  )
}
