import { lazy, Suspense, useEffect, useRef } from 'react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router'
import { Footer, Header, PageIntro } from './components'
import { useLanguage } from './i18n'
import { focusWithoutScroll } from './lib/browser'
import { LoadingState } from './ui/LoadingState'
import { useViewportMetrics } from './ui/useViewportMetrics'
import { Application } from './pages/Pages'
import { SinglePage } from './pages/SinglePage'
import { useSectionNavigation } from './pages/useSectionNavigation'
import { publicSectionForLocation, publicSections, sectionHref } from './content'

const AdminApp = lazy(() => import('./admin/AdminApp'))

export default function App() {
  useViewportMetrics()
  return (
    <Routes>
      <Route
        path="/admin/*"
        element={
          <Suspense fallback={<LoadingState label="Loading…" />}>
            <AdminApp />
          </Suspense>
        }
      />
      <Route path="*" element={<PublicApp />} />
    </Routes>
  )
}

function PublicApp() {
  const { pathname, hash, key } = useLocation()
  const { localize, t } = useLanguage()
  const activeSection = useSectionNavigation()
  const previousPath = useRef(pathname)
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = publicSectionForLocation(pathname, hash)
    const title = section
      ? localize(section.title)
      : pathname.replace(/\/+$/, '') === '/application'
        ? t('Apply to meditate', 'တရားအားထုတ်ရန် လျှောက်ထားခြင်း')
        : t('Page not found', 'စာမျက်နှာ မတွေ့ပါ')
    document.title = `${title} · Pa-Auk Society`
  }, [pathname, hash, localize, t])

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) {
      if (hash === '#home') window.scrollTo(0, 0)
      else target.scrollIntoView?.({ block: 'start' })
      focusWithoutScroll(target)
    } else if (pathname !== previousPath.current || pathname === '/') {
      window.scrollTo(0, 0)
      focusWithoutScroll(main.current)
    }
    previousPath.current = pathname
  }, [pathname, hash, key])

  return (
    <>
      <Header activeSection={activeSection} />
      <main id="main" ref={main} tabIndex={-1} className="public-page">
        <Routes>
          <Route path="/" element={<SinglePage />} />
          <Route path="/application" element={<Application />} />
          {publicSections
            .filter((section) => section.id !== 'home')
            .flatMap((section) =>
              [section.path, ...section.aliases].map((path) => (
                <Route
                  key={path}
                  path={path}
                  element={<Navigate to={sectionHref(section.id)} replace />}
                />
              )),
            )}
          <Route
            path="*"
            element={
              <>
                <PageIntro
                  eyebrow="PA-AUK SOCIETY"
                  title={t('A different path.', 'စာမျက်နှာ မတွေ့ပါ။')}
                >
                  {t(
                    'We couldn’t find this page. Our home page is a good place to begin.',
                    'ဤစာမျက်နှာကို ရှာမတွေ့ပါ။ ပင်မစာမျက်နှာမှ ပြန်လည်လေ့လာနိုင်ပါသည်။',
                  )}
                </PageIntro>
                <div className="container py-20">
                  <Link to="/" className="button button-primary">
                    {t('Return home', 'ပင်မစာမျက်နှာသို့')}
                  </Link>
                </div>
              </>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
