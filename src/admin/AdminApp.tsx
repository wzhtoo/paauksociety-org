import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router'
import type { Session } from '@supabase/supabase-js'
import { Eye, EyeOff, LockKeyhole, ShieldCheck } from 'lucide-react'
import { LanguagePicker, ThemeToggle } from '../Preferences'
import { useViewportMetrics } from '../ui/useViewportMetrics'
import { LoadingState } from '../ui/LoadingState'
import { AdminLayout } from './AdminLayout'
import { AdminProvider } from './context'
import { useAdminText } from './copy'
import { createDemoRepository, demoUser } from './demo'
import { adminClient, liveRepository, loadStaff } from './supabase'
import type { Staff } from './domain'
import { Dashboard } from './Dashboard'
import { Applications } from './Applications'
import { Centres } from './Centres'
import { Team } from './Team'
import { Activity } from './Activity'
import { Field, FormError } from './components'
import './admin.css'

function AuthFrame({ children }: { children: ReactNode }) {
  const a = useAdminText()
  useEffect(() => {
    document.title = `${a('Administration')} · Pa-Auk Society`
  }, [a])
  return (
    <div className="admin-auth">
      <div className="admin-auth-story">
        <Link className="admin-auth-brand" to="/">
          <img src="/images/asoka-lions.png" alt="" />
          <span>
            Pa-Auk Society<small>{a('Administration')}</small>
          </span>
        </Link>
        <div>
          <span className="admin-overline">PA-AUK SOCIETY</span>
          <h1>{a('A quiet place.\nThoughtfully cared for.', 'အေးချမ်းရာဌာနကို\nဂရုစိုက်စီမံခြင်း။')}</h1>
          <p>
            {a(
              'Supporting the people and places devoted to the practice of Dhamma.',
              'တရားဓမ္မကျင့်ကြံသူများနှင့် ရိပ်သာများကို ကူညီစောင့်ရှောက်ခြင်း။',
            )}
          </p>
        </div>
        <span className="admin-auth-location">PYIN OO LWIN · MYANMAR</span>
      </div>
      <div className="admin-auth-side">
        <header>
          <Link to="/">{a('Return to website')}</Link>
          <div>
            <ThemeToggle />
            <LanguagePicker />
          </div>
        </header>
        <div className="admin-auth-content">{children}</div>
        <footer>
          <ShieldCheck size={15} />
          {a('Private workspace')} · Pa-Auk Society
        </footer>
      </div>
    </div>
  )
}

function Login() {
  const a = useAdminText()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [recovery, setRecovery] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  async function submit() {
    if (!adminClient) return
    setBusy(true)
    setError('')
    try {
      if (recovery) {
        const { error } = await adminClient.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/admin/reset-password`,
        })
        if (error) throw error
        setSent(true)
      } else {
        const { error } = await adminClient.auth.signInWithPassword({ email, password })
        if (error) throw error
      }
    } catch {
      setError(
        a(
          'Sign-in could not be completed. Check your details or contact your administrator.',
          'ဝင်ရောက်မှု မပြီးစီးပါ။ အချက်အလက်ကို စစ်ပါ သို့မဟုတ် စီမံခန့်ခွဲသူထံ ဆက်သွယ်ပါ။',
        ),
      )
    } finally {
      setBusy(false)
    }
  }
  return (
    <AuthFrame>
      <span className="admin-auth-lock">
        <LockKeyhole size={24} />
      </span>
      <span className="admin-overline">{a('STAFF ACCESS', 'ဝန်ထမ်းများအတွက်')}</span>
      <h2>
        {recovery ? a('Reset your password', 'စကားဝှက် ပြန်သတ်မှတ်ရန်') : a('Welcome back.', 'မင်္ဂလာပါ။')}
      </h2>
      <p>
        {a(
          'Sign in to care for your centres and their practitioners.',
          'ရိပ်သာများနှင့် တရားအားထုတ်သူများကို စီမံရန် ဝင်ရောက်ပါ။',
        )}
      </p>
      {!adminClient && (
        <div className="admin-setup-message">
          {a(
            'The live workspace has not been activated yet. Explore the demo with sample records below.',
            'တကယ့်စီမံခန်းကို အသက်မသွင်းရသေးပါ။ အောက်ရှိ နမူနာဒေတာများဖြင့် စမ်းသပ်ကြည့်ရှုနိုင်ပါသည်။',
          )}
        </div>
      )}
      {sent ? (
        <div className="admin-notice" role="status">
          {a(
            'If this email has an account, a password reset link will be sent. Check your inbox.',
            'ဤအီးမေးလ်ဖြင့် အကောင့်ရှိပါက စကားဝှက်ပြန်သတ်မှတ်ရန် လင့်ခ် ပို့ပေးမည်။ အဝင်စာကို စစ်ပါ။',
          )}
        </div>
      ) : (
        <form
          className="admin-login-form"
          onSubmit={(event) => {
            event.preventDefault()
            void submit()
          }}
        >
          <Field label={a('Email address')}>
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={!adminClient}
            />
          </Field>
          {!recovery && (
            <Field label={a('Password')}>
              <span className="admin-password-input">
                <input
                  type={visible ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  disabled={!adminClient}
                />
                <button
                  type="button"
                  className="admin-icon-button"
                  aria-label={a(
                    visible ? 'Hide password' : 'Show password',
                    visible ? 'စကားဝှက် ဖျောက်ရန်' : 'စကားဝှက် ပြရန်',
                  )}
                  onClick={() => setVisible(!visible)}
                >
                  {visible ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </span>
            </Field>
          )}
          <FormError message={error} />
          <button className="button button-primary" type="submit" disabled={!adminClient || busy}>
            {busy
              ? a('Please wait…', 'ခေတ္တစောင့်ပါ…')
              : recovery
                ? a('Send reset link', 'ပြန်သတ်မှတ်ရန် လင့်ခ်ပို့ပါ')
                : a('Sign in')}
          </button>
        </form>
      )}
      {adminClient && (
        <button
          className="admin-text-link admin-forgot"
          onClick={() => {
            setRecovery(!recovery)
            setError('')
            setSent(false)
          }}
        >
          {recovery
            ? a('Back to sign in', 'ဝင်ရောက်ရန် ပြန်သွားမည်')
            : a('Forgot your password?', 'စကားဝှက် မေ့နေပါသလား။')}
        </button>
      )}
      <div className="admin-demo-entry">
        <span>{a('Take a look around', 'အရင် လေ့လာကြည့်ရန်')}</span>
        <Link className="button button-outline" to="/admin/demo">
          {a('Open demo workspace')}
        </Link>
      </div>
    </AuthFrame>
  )
}

function PasswordReset({ session }: { session: Session | null }) {
  const a = useAdminText()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  return (
    <AuthFrame>
      <h2>{a('Set a new password', 'စကားဝှက်အသစ် သတ်မှတ်ရန်')}</h2>
      {session ? (
        <form
          className="admin-login-form"
          onSubmit={async (event) => {
            event.preventDefault()
            setError('')
            if (password !== confirm) {
              setError(a('Passwords do not match.', 'စကားဝှက်နှစ်ခု မတူပါ။'))
              return
            }
            setBusy(true)
            try {
              const { error } = await adminClient!.auth.updateUser({ password })
              if (error) throw error
              navigate('/admin', { replace: true })
            } catch {
              setError(
                a(
                  'The password could not be updated. Request another reset link.',
                  'စကားဝှက်ကို ပြင်မရပါ။ ပြန်သတ်မှတ်ရန် လင့်ခ်အသစ် တောင်းပါ။',
                ),
              )
            } finally {
              setBusy(false)
            }
          }}
        >
          <Field label={a('New password', 'စကားဝှက်အသစ်')}>
            <input
              type="password"
              autoComplete="new-password"
              required
              minLength={12}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </Field>
          <Field label={a('Confirm password', 'စကားဝှက် အတည်ပြုရန်')}>
            <input
              type="password"
              autoComplete="new-password"
              required
              minLength={12}
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
            />
          </Field>
          <FormError message={error} />
          <button className="button button-primary" disabled={busy}>
            {a(busy ? 'Saving…' : 'Save changes')}
          </button>
        </form>
      ) : (
        <>
          <p>
            {a(
              'Open a valid password reset link to continue.',
              'သက်တမ်းရှိသည့် စကားဝှက်ပြန်သတ်မှတ်ရန် လင့်ခ်မှ ဝင်ပါ။',
            )}
          </p>
          <Link className="button button-outline" to="/admin">
            {a('Sign in')}
          </Link>
        </>
      )}
    </AuthFrame>
  )
}

function WorkspaceRoutes({ demo, onSignOut }: { demo: boolean; onSignOut: () => void }) {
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
function Demo() {
  const navigate = useNavigate()
  const [repository] = useState(createDemoRepository)
  return (
    <AdminProvider demo profile={demoUser} repository={repository}>
      <WorkspaceRoutes demo onSignOut={() => navigate('/admin')} />
    </AdminProvider>
  )
}
function Live() {
  const a = useAdminText()
  const { pathname } = useLocation()
  const [session, setSession] = useState<Session | null>(null)
  const [checking, setChecking] = useState(!!adminClient)
  const [profile, setProfile] = useState<Staff | null>(null)
  const [profileLoading, setProfileLoading] = useState(false)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    if (!adminClient) return
    let current = true
    adminClient.auth
      .getSession()
      .then(({ data, error }) => {
        if (current) {
          setSession(error ? null : data.session)
          setChecking(false)
        }
      })
      .catch(() => {
        if (current) setChecking(false)
      })
    const { data } = adminClient.auth.onAuthStateChange((_event, next) => {
      if (current) {
        setSession(next)
        setChecking(false)
      }
    })
    return () => {
      current = false
      data.subscription.unsubscribe()
    }
  }, [])
  const userId = session?.user.id
  useEffect(() => {
    if (!userId) {
      setProfile(null)
      return
    }
    let current = true
    setProfileLoading(true)
    setFailed(false)
    setProfile(null)
    loadStaff(userId)
      .then((staff) => {
        if (current) {
          setProfile(staff)
          setFailed(!staff?.active)
        }
      })
      .catch(() => {
        if (current) setFailed(true)
      })
      .finally(() => {
        if (current) setProfileLoading(false)
      })
    return () => {
      current = false
    }
  }, [userId, attempt])
  async function signOut() {
    const { error } = await adminClient!.auth.signOut({ scope: 'local' })
    if (!error) {
      setSession(null)
      setProfile(null)
    } else setFailed(true)
  }
  if (checking) return <LoadingState label={a('Loading workspace…')} />
  if (pathname === '/admin/reset-password') return <PasswordReset session={session} />
  if (!session) return <Login />
  if (profileLoading || (!profile && !failed))
    return <LoadingState label={a('Loading workspace…')} />
  if (failed || !profile?.active)
    return (
      <AuthFrame>
        <h2>{a('Staff access required', 'ဝန်ထမ်းခွင့်ပြုချက် လိုအပ်သည်')}</h2>
        <p>
          {a(
            'An active staff profile is required. Ask your administrator to check your assigned access.',
            'ဝန်ထမ်းခွင့်ပြုချက် လိုအပ်သည်။ သက်ဆိုင်ရာ စီမံခန့်ခွဲသူထံ စစ်ဆေးပေးရန် ဆက်သွယ်ပါ။',
          )}
        </p>
        <button className="button button-outline" onClick={() => setAttempt(attempt + 1)}>
          {a('Try again')}
        </button>
        <button className="admin-text-link" onClick={() => void signOut()}>
          {a('Sign out')}
        </button>
      </AuthFrame>
    )
  return (
    <AdminProvider key={profile.user_id} demo={false} profile={profile} repository={liveRepository}>
      <WorkspaceRoutes demo={false} onSignOut={() => void signOut()} />
    </AdminProvider>
  )
}
export default function AdminApp() {
  useViewportMetrics()
  return (
    <Routes>
      <Route path="demo/*" element={<Demo />} />
      <Route path="*" element={<Live />} />
    </Routes>
  )
}
