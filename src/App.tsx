import { lazy, Suspense, useEffect, useRef } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router'
import { Footer, Header, PageIntro } from './components'
import { useLanguage } from './i18n'
import { focusWithoutScroll } from './lib/browser'
import { LoadingState } from './ui/LoadingState'
import { useViewportMetrics } from './ui/useViewportMetrics'
import { Home } from './pages/Home'
import { About, Application, Contact, Faq, Pariyatti, Resources } from './pages/Pages'

const titles: Record<string, [string, string]> = {
  '/': ['A place for the practice of Dhamma', 'တရားဓမ္မ ကျင့်ကြံရာ'],
  '/about': ['Our society', 'အသင်းအကြောင်း'],
  '/application': ['Apply to meditate', 'တရားအားထုတ်ရန် လျှောက်ထားခြင်း'],
  '/pariyatti': ['Pariyatti education', 'ပရိယတ္တိပညာရေး'],
  '/faq': ['Visitor guide', 'ဧည့်သည်လမ်းညွှန်'],
  '/contact': ['Contact us', 'ဆက်သွယ်ရန်'],
  '/links': ['Dhamma connections', 'ဓမ္မဆိုင်ရာ လင့်ခ်များ'],
  '/paliyati': ['Pariyatti education', 'ပရိယတ္တိပညာရေး'],
  '/contact-us': ['Contact us', 'ဆက်သွယ်ရန်'],
}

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
  const { pathname, hash } = useLocation()
  const { language, t } = useLanguage()
  const previousPath = useRef(pathname)
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    const title = titles[pathname.replace(/\/+$/, '') || '/']
    document.title = `${title ? t(title[0], title[1]) : t('Page not found', 'စာမျက်နှာ မတွေ့ပါ')} · Pa-Auk Society`
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else if (pathname !== previousPath.current) {
      window.scrollTo(0, 0)
      focusWithoutScroll(main.current)
    }
    previousPath.current = pathname
  }, [pathname, hash, language, t])

  return (
    <>
      <Header />
      <main id="main" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/application" element={<Application />} />
          <Route path="/pariyatti" element={<Pariyatti />} />
          <Route path="/paliyati" element={<Pariyatti />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/links" element={<Resources />} />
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
