import { useCallback } from 'react'
import { useLanguage } from '../i18n'
import type { Language } from '../i18n'
import { applicationRows } from './messages'

type Message = Record<Language, string>
export type ApplicationText = keyof typeof applicationRows
export const applicationCopy = Object.fromEntries(
  Object.entries(applicationRows).map(([en, values]) => [
    en,
    { en, my: values[0], zh: values[1], th: values[2], si: values[3], vi: values[4] },
  ]),
) as Record<ApplicationText, Message>
export function useApplicationText() {
  const { language } = useLanguage()
  return useCallback((key: ApplicationText) => applicationCopy[key][language], [language])
}
