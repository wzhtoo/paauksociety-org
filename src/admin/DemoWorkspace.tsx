import { useState } from 'react'
import { useNavigate } from 'react-router'
import { AdminProvider } from './context'
import { createDemoRepository, demoUser } from './demo'
import { WorkspaceRoutes } from './WorkspaceRoutes'

/** Development-only workspace. AdminApp excludes this import from release builds. */
export default function DemoWorkspace() {
  const navigate = useNavigate()
  const [repository] = useState(createDemoRepository)
  return (
    <AdminProvider demo profile={demoUser} repository={repository}>
      <WorkspaceRoutes demo onSignOut={() => navigate('/admin')} />
    </AdminProvider>
  )
}
