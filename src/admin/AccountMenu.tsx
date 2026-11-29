import { ChevronDown, Globe2, LogIn, LogOut, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router'
import { DropdownMenu } from '../ui/DropdownMenu'
import { Avatar } from './components'
import { useAdminText } from './copy'
import { roles } from './domain'
import type { Staff } from './domain'

export function AccountMenu({
  profile,
  demo,
  onSignOut,
}: {
  profile: Staff
  demo: boolean
  onSignOut: () => void
}) {
  const a = useAdminText()
  return (
    <DropdownMenu
      id="admin-account-menu"
      label={a('Account menu')}
      className="account-menu"
      triggerClassName="account-trigger"
      panelClassName="account-panel"
      width={304}
      trigger={
        <>
          <Avatar name={profile.full_name} small />
          <ChevronDown size={14} className="account-chevron" aria-hidden="true" />
        </>
      }
    >
      {(close) => (
        <>
          <div className="account-profile">
            <span className="account-overline">{a(demo ? 'Demo workspace' : 'Signed in as')}</span>
            <div className="account-identity">
              <Avatar name={profile.full_name} />
              <div>
                <strong>{profile.full_name}</strong>
                <span>{profile.email}</span>
              </div>
            </div>
            <span className="account-role">
              <ShieldCheck size={14} aria-hidden="true" />
              {a(roles[profile.role])}
            </span>
          </div>
          <div className="account-actions">
            <Link role="menuitem" tabIndex={-1} to="/" onClick={close}>
              <Globe2 size={18} aria-hidden="true" />
              <span>{a('Return to website')}</span>
            </Link>
            {demo && (
              <Link role="menuitem" tabIndex={-1} to="/admin" onClick={close}>
                <LogIn size={18} aria-hidden="true" />
                <span>{a('Sign in')}</span>
              </Link>
            )}
            <button
              type="button"
              role="menuitem"
              tabIndex={-1}
              className="account-sign-out"
              onClick={() => {
                close()
                onSignOut()
              }}
            >
              <LogOut size={18} aria-hidden="true" />
              <span>{a('Sign out')}</span>
            </button>
          </div>
        </>
      )}
    </DropdownMenu>
  )
}
