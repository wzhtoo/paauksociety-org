import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import {
  BookOpen,
  ChevronDown,
  ExternalLink,
  HeartHandshake,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react'
import { contact, navigation, sectionHref } from './content'
import type { PublicSectionId } from './content'
import { useLanguage } from './i18n'
import { LanguagePicker } from './Preferences'
import { Modal } from './ui/Modal'

function NavigationLinks({
  activeSection,
  onNavigate,
}: {
  activeSection?: PublicSectionId
  onNavigate?: () => void
}) {
  const { localize } = useLanguage()
  return navigation.map((item) => (
    <Link
      key={item.to}
      to={item.to}
      className={activeSection === item.section ? 'active' : undefined}
      aria-current={activeSection === item.section ? 'location' : undefined}
      onClick={onNavigate}
    >
      {localize(item.label)}
    </Link>
  ))
}

export function Header({ activeSection }: { activeSection?: PublicSectionId }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.key])
  useEffect(() => {
    if (!open) return
    const onResize = () => {
      if (menuButton.current && getComputedStyle(menuButton.current).display === 'none')
        setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [open])

  return (
    <>
      <a href="#main" className="skip-link">
        {t('Skip to content', 'အကြောင်းအရာသို့ သွားရန်')}
      </a>
      <div className="topbar">
        <div className="container flex items-center justify-between gap-4">
          <span className="flex items-center gap-2">
            <MapPin size={13} aria-hidden="true" />
            {t('Pyin Oo Lwin, Myanmar', 'ပြင်ဦးလွင်၊ မြန်မာနိုင်ငံ')}
          </span>
          <a href={`mailto:${contact.email}`} className="hidden items-center gap-2 sm:flex">
            <Mail size={13} aria-hidden="true" />
            {contact.email}
          </a>
          <span className="sm:hidden">International Pa-Auk Tawya Society</span>
        </div>
      </div>
      <header className="site-header">
        <div className="container flex min-h-24 items-center justify-between gap-5">
          <button
            ref={menuButton}
            className="mobile-toggle"
            aria-label={open ? t('Close menu', 'မီနူးပိတ်ရန်') : t('Open menu', 'မီနူးဖွင့်ရန်')}
            aria-controls="mobile-navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <Link
            to="/"
            className="brand"
            aria-label={t('Pa-Auk Society home', 'ဖားအောက်အသင်း ပင်မစာမျက်နှာ')}
          >
            <img src="/images/asoka-lions.png" alt="" width="25" height="60" />
            <span>
              <span className="brand-name">{t('Pa-Auk Society', 'ဖားအောက်အသင်း')}</span>
              <span className="brand-subtitle">
                {t('INTERNATIONAL PA-AUK TAWYA SOCIETY', 'အပြည်ပြည်ဆိုင်ရာ ဖားအောက်တောရအသင်း')}
              </span>
            </span>
          </Link>
          <nav aria-label={t('Main navigation', 'ပင်မလမ်းညွှန်')} className="desktop-nav">
            <NavigationLinks activeSection={activeSection} />
          </nav>
          <div className="header-controls">
            <LanguagePicker />
            <Link to="/application" className="button button-primary header-apply">
              {t('Apply to meditate', 'လျှောက်ထားရန်')}
            </Link>
          </div>
        </div>
        {open && (
          <Modal
            title={t('Pa-Auk Society', 'ဖားအောက်အသင်း')}
            closeLabel={t('Close menu', 'မီနူးပိတ်ရန်')}
            onClose={() => setOpen(false)}
            drawer
            placement="start"
          >
            <nav
              id="mobile-navigation"
              className="mobile-nav"
              aria-label={t('Mobile navigation', 'ဖုန်းအတွက် လမ်းညွှန်')}
            >
              <NavigationLinks activeSection={activeSection} onNavigate={() => setOpen(false)} />
              <Link to={sectionHref('links')} onClick={() => setOpen(false)}>
                {t('Dhamma connections', 'ဓမ္မဆိုင်ရာ လင့်ခ်များ')}
              </Link>
              <Link
                to="/application"
                className="button button-primary"
                onClick={() => setOpen(false)}
              >
                {t('Apply to meditate', 'လျှောက်ထားရန်')}
              </Link>
            </nav>
          </Modal>
        )}
      </header>
    </>
  )
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>
      <span aria-hidden="true" />
      {children}
    </p>
  )
}

export function PageIntro({
  eyebrow,
  title,
  children,
  image = '/images/forest-kutis.jpg',
  headingLevel = 1,
}: {
  eyebrow: string
  title: string
  children: ReactNode
  image?: string
  headingLevel?: 1 | 2
}) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2'
  return (
    <section className="page-intro">
      <img className="page-intro-photo" src={image} alt="" loading="lazy" />
      <div className="container relative z-10">
        <Eyebrow light>{eyebrow}</Eyebrow>
        <Heading className="page-intro-title">{title}</Heading>
        <p>{children}</p>
      </div>
    </section>
  )
}

export function Principles() {
  const { t } = useLanguage()
  const items = [
    {
      icon: HeartHandshake,
      pali: 'SĪLA',
      title: t('A foundation of virtue', 'သီလအခြေခံ'),
      text: t(
        'Cultivating care and integrity in the way we live.',
        'နေထိုင်ပြုမူမှုတွင် စောင့်ထိန်းခြင်းနှင့် ဖြောင့်မတ်ခြင်းကို ပျိုးထောင်ရန်။',
      ),
    },
    {
      icon: Leaf,
      pali: 'SAMĀDHI',
      title: t('A collected mind', 'တည်ကြည်သောစိတ်'),
      text: t(
        'Developing steadiness through dedicated meditation.',
        'အလေးထား တရားအားထုတ်ခြင်းဖြင့် စိတ်တည်ငြိမ်မှုကို ပွားများရန်။',
      ),
    },
    {
      icon: BookOpen,
      pali: 'PAÑÑĀ',
      title: t('The growth of wisdom', 'ဉာဏ်ပညာပွားများခြင်း'),
      text: t(
        'Deepening understanding through study and practice.',
        'လေ့လာခြင်းနှင့် ကျင့်ကြံခြင်းဖြင့် အသိဉာဏ် နက်ရှိုင်းစေရန်။',
      ),
    },
  ]
  return (
    <div className="principles">
      {items.map(({ icon: Icon, pali, title, text }) => (
        <article key={pali}>
          <Icon size={29} strokeWidth={1.25} aria-hidden="true" />
          <div>
            <span className="small-label">{pali}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </article>
      ))}
    </div>
  )
}

export function Accordion({
  id,
  question,
  children,
  defaultOpen = false,
}: {
  id: string
  question: string
  children: ReactNode
  defaultOpen?: boolean
}) {
  return (
    <details className="faq-item" name="visitor-questions" open={defaultOpen || undefined}>
      <summary id={`${id}-question`}>
        {question}
        <ChevronDown size={19} aria-hidden="true" />
      </summary>
      <div className="faq-answer" aria-labelledby={`${id}-question`}>
        {children}
      </div>
    </details>
  )
}

export function VisitBanner() {
  const { t } = useLanguage()
  return (
    <section className="visit-banner">
      <div className="container flex flex-col justify-between gap-8 md:flex-row md:items-center">
        <div>
          <Eyebrow light>{t('YOUR PRACTICE STARTS HERE', 'တရားအားထုတ်ရန် အစပြုခြင်း')}</Eyebrow>
          <h2>{t('Make space for what matters.', 'တရားဓမ္မအတွက် အချိန်ပေးပါ။')}</h2>
          <p>
            {t(
              'Prepare for your stay at Pa-Auk Tawya, Pyin Oo Lwin.',
              'ပြင်ဦးလွင် ဖားအောက်တောရတွင် နေထိုင်အားထုတ်ရန် ပြင်ဆင်ပါ။',
            )}
          </p>
        </div>
        <Link to="/application" className="button button-primary">
          {t('Plan your visit', 'လာရောက်ရန် ပြင်ဆင်မည်')}
        </Link>
      </div>
    </section>
  )
}

export function Footer() {
  const { localize, t } = useLanguage()
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-about">
            <Link to="/" className="brand">
              <img src="/images/asoka-lions.png" alt="" width="25" height="60" />
              <span>
                <span className="brand-name">{t('Pa-Auk Society', 'ဖားအောက်အသင်း')}</span>
                <span className="brand-subtitle">INTERNATIONAL PA-AUK TAWYA SOCIETY</span>
              </span>
            </Link>
            <p>
              {t(
                'Supporting the study and practice of the Buddha’s teaching in Pyin Oo Lwin, Myanmar.',
                'မြန်မာနိုင်ငံ၊ ပြင်ဦးလွင်မြို့တွင် ဗုဒ္ဓတရားတော်များကို လေ့လာကျင့်ကြံနိုင်ရန် ပံ့ပိုးကူညီခြင်း။',
              )}
            </p>
            <a
              href="https://www.facebook.com/paauksociety"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social"
            >
              Facebook <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
          <div>
            <h3>{t('Explore', 'လေ့လာရန်')}</h3>
            <div className="footer-links">
              {navigation.slice(1).map((item) => (
                <Link key={item.to} to={item.to}>
                  {localize(item.label)}
                </Link>
              ))}
              <Link to={sectionHref('links')}>{t('Dhamma connections', 'ဓမ္မဆိုင်ရာ လင့်ခ်များ')}</Link>
            </div>
          </div>
          <div className="footer-contact">
            <h3>{t('Get in touch', 'ဆက်သွယ်ရန်')}</h3>
            <a href={`mailto:${contact.email}`}>
              <Mail size={16} aria-hidden="true" />
              <span>{contact.email}</span>
            </a>
            {contact.phones.map((phone) => (
              <a key={phone.href} href={phone.href}>
                <Phone size={16} aria-hidden="true" />
                {phone.display}
              </a>
            ))}
            <a href={contact.map} target="_blank" rel="noopener noreferrer">
              <MapPin size={16} aria-hidden="true" />
              <span>
                {t('Pyin Oo Lwin, Mandalay Region, Myanmar', 'ပြင်ဦးလွင်၊ မန္တလေးတိုင်း၊ မြန်မာနိုင်ငံ')}
              </span>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()}{' '}
            {t('International Pa-Auk Tawya Society.', 'အပြည်ပြည်ဆိုင်ရာ ဖားအောက်တောရအသင်း။')}
          </span>
          <a href="https://paauksociety.org/" target="_blank" rel="noopener noreferrer">
            {t('Content & photography: paauksociety.org', 'အချက်အလက်နှင့် ဓာတ်ပုံများ — paauksociety.org')}
          </a>
        </div>
      </div>
    </footer>
  )
}
