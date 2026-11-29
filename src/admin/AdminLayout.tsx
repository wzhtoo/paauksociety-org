import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router'
import {
  Activity,
  Building2,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  Users,
  FileText,
  RefreshCw,
  Globe2,
} from 'lucide-react'
import { LanguagePicker } from '../Preferences'
import { Modal } from '../ui/Modal'
import { useLanguage } from '../i18n'
import { focusWithoutScroll } from '../lib/browser'
import { can, dateLabel, roles } from './domain'
import { useAdmin } from './context'
import { useAdminText } from './copy'
import { Avatar, SavedNotice } from './components'
import { AccountMenu } from './AccountMenu'

const navigation = [
  { path: '', label: 'Overview', icon: LayoutDashboard, permission: 'applications.read' },
  { path: '/applications', label: 'Applications', icon: FileText, permission: 'applications.read' },
  { path: '/centres', label: 'Meditation centres', icon: Building2, permission: 'centres.read' },
  { path: '/team', label: 'Team & access', icon: Users, permission: 'team.read' },
  { path: '/activity', label: 'Activity log', icon: Activity, permission: 'audit.read' },
]
export function AdminLayout({ base, onSignOut }: { base: string; onSignOut: () => void }) {
  const a = useAdminText()
  const { language } = useLanguage()
  const { data, profile, demo, scope, setScope, refreshing, refresh } = useAdmin()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [menu, setMenu] = useState(false)
  const main = useRef<HTMLElement>(null)
  const sidebar = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!menu) return
    const onResize = () => {
      if (sidebar.current && getComputedStyle(sidebar.current).display !== 'none') setMenu(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [menu])
  const page =
    navigation.find((item) => item.path && pathname.startsWith(base + item.path)) ?? navigation[0]
  const previous = useRef(page.path)
  const pending = data.applications.filter((item) => item.status === 'submitted').length
  useEffect(() => {
    document.title = `${a(page.label)} · Pa-Auk Administration`
    if (previous.current !== page.path && !document.querySelector('[role="dialog"]')) {
      focusWithoutScroll(main.current)
      window.scrollTo(0, 0)
    }
    previous.current = page.path
  }, [pathname, language, page.label, a])
  const nav = (
    <>
      <Link className="admin-brand" to={base} onClick={() => setMenu(false)}>
        <img src="/images/asoka-lions.png" alt="" />
        <span>
          Pa-Auk Society<small>{a('Administration')}</small>
        </span>
      </Link>
      <span className="admin-nav-label">{a('Workspace')}</span>
      <nav aria-label={a('Administration')}>
        {navigation
          .filter(
            (item) =>
              can(profile, item.permission) ||
              data.centres.some((centre) => can(profile, item.permission, centre.id)),
          )
          .map((item) => (
            <NavLink
              key={item.path}
              to={base + item.path}
              end={!item.path}
              onClick={() => setMenu(false)}
              className={({ isActive }) => `admin-nav-item${isActive ? ' is-active' : ''}`}
            >
              <item.icon size={19} strokeWidth={1.7} />
              <span>{a(item.label)}</span>
              {item.path === '/applications' && pending > 0 && (
                <span className="admin-nav-count">{pending}</span>
              )}
            </NavLink>
          ))}
      </nav>
      <div className="admin-sidebar-bottom">
        <div className="admin-service-note">
          <ShieldCheck size={19} />
          <span>{a('A little care, in every detail.', 'အသေးစိတ်တိုင်း၌ ဂရုစိုက်မှုဖြင့်။')}</span>
        </div>
        <Link className="admin-nav-item" to="/">
          <Globe2 size={18} />
          {a('Return to website')}
        </Link>
        <div className="admin-sidebar-user">
          <Avatar name={profile.full_name} small />
          <div>
            <strong>{profile.full_name}</strong>
            <span>{a(roles[profile.role])}</span>
          </div>
          <button className="admin-icon-button" onClick={onSignOut} aria-label={a('Sign out')}>
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </>
  )
  return (
    <div className="admin-app">
      <a className="skip-link" href="#admin-main">
        {a('Skip to content', 'အကြောင်းအရာသို့ ကျော်ရန်')}
      </a>
      <aside ref={sidebar} className="admin-sidebar">
        {nav}
      </aside>
      {menu && (
        <Modal
          title={a('Administration')}
          closeLabel={a('Close')}
          onClose={() => setMenu(false)}
          drawer
          placement="start"
        >
          <div className="admin-mobile-nav">{nav}</div>
        </Modal>
      )}
      <div className="admin-workspace">
        <header className="admin-header">
          <div className="admin-header-breadcrumb">
            <button
              className="admin-icon-button admin-menu-toggle"
              aria-label={a('Open navigation', 'မီနူး ဖွင့်ရန်')}
              aria-expanded={menu}
              onClick={() => setMenu(true)}
            >
              <Menu size={21} />
            </button>
            <span className="admin-header-workspace">
              {a('Workspace')} <span>/</span>
            </span>
            <strong>{a(page.label)}</strong>
          </div>
          <div className="admin-header-actions">
            <form
              className="admin-global-search"
              role="search"
              onSubmit={(event) => {
                event.preventDefault()
                const q = new FormData(event.currentTarget).get('query')?.toString().trim() ?? ''
                navigate(`${base}/applications?q=${encodeURIComponent(q)}`)
              }}
            >
              <Search size={17} />
              <input
                name="query"
                type="search"
                aria-label={a('Search applications…')}
                placeholder={a('Search applications…')}
              />
            </form>
            <LanguagePicker />
            <span className="admin-header-avatar">
              <AccountMenu profile={profile} demo={demo} onSignOut={onSignOut} />
            </span>
          </div>
        </header>
        {demo && (
          <div className="admin-demo-banner">
            <span>
              <strong>{a('Demo workspace')}</strong>
              <span>{a('Sample data only. Changes last until you leave or reload.')}</span>
            </span>
            <Link to="/admin">{a('Sign in')}</Link>
          </div>
        )}
        <main id="admin-main" className="admin-main" tabIndex={-1} ref={main}>
          <div className="admin-context-bar">
            <span>
              <span className="admin-context-date">
                {dateLabel(new Date().toISOString(), language, true)}
              </span>
              <span className="admin-context-divider">/</span>
              {a('Society operations', 'အသင်း၏ လုပ်ငန်းများ')}
            </span>
            <div>
              <label className="sr-only" htmlFor="admin-centre-scope">
                {a('Centre')}
              </label>
              <select
                id="admin-centre-scope"
                value={scope}
                onChange={(event) => setScope(event.target.value)}
              >
                <option value="all">{a('All centres')}</option>
                {data.centres.map((centre) => (
                  <option key={centre.id} value={centre.id}>
                    {centre.name}
                  </option>
                ))}
              </select>
              <button
                className={`admin-icon-button${refreshing ? ' is-refreshing' : ''}`}
                aria-label={a('Refresh')}
                disabled={refreshing}
                onClick={() => void refresh()}
              >
                <RefreshCw size={17} />
              </button>
            </div>
          </div>
          <SavedNotice />
          <Outlet />
        </main>
        <footer className="admin-footer">
          <span>© {new Date().getFullYear()} Pa-Auk Society</span>
          <span>
            <ShieldCheck size={14} />
            {a('Private workspace')}
          </span>
        </footer>
      </div>
    </div>
  )
}
