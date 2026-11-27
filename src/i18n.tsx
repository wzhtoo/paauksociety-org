import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { translations, myanmarControls } from './locales/catalogue'

export const languages = [
  { code: 'en', name: 'English', short: 'EN' },
  { code: 'my', name: 'မြန်မာ', short: 'MM' },
  { code: 'zh', name: '简体中文', short: 'ZH' },
  { code: 'th', name: 'ไทย', short: 'TH' },
  { code: 'si', name: 'සිංහල', short: 'SI' },
  { code: 'vi', name: 'Tiếng Việt', short: 'VI' },
] as const
export type Language = (typeof languages)[number]['code']
export type AdditionalLanguage = Exclude<Language, 'en' | 'my'>
export type Localized = { en: string; my: string }
export function isLanguage(value: unknown): value is Language {
  return languages.some((language) => language.code === value)
}
type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  t: (en: string, my?: string) => string
  localize: (value: Localized) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('paauk-language')
      return isLanguage(saved) ? saved : 'en'
    } catch {
      return 'en'
    }
  })

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = 'ltr'
    try {
      localStorage.setItem('paauk-language', language)
    } catch {
      /* Storage is optional. */
    }
  }, [language])

  const t = useCallback(
    (en: string, my?: string): string => {
      if (language === 'en') return en
      if (language === 'my') return my ?? myanmarControls[en] ?? en
      return translations[en]?.[language] ?? en
    },
    [language],
  )
  const localize = useCallback((value: Localized) => t(value.en, value.my), [t])
  const value = useMemo(() => ({ language, setLanguage, t, localize }), [language, t, localize])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useLanguage must be used within LanguageProvider')
  return value
}
