import { ChevronDown, Globe2 } from 'lucide-react'
import { languages, useLanguage } from './i18n'
import { PreferenceMenu } from './ui/PreferenceMenu'

export function LanguagePicker() {
  const { language, setLanguage, t } = useLanguage()
  const current = languages.find((item) => item.code === language)!
  return (
    <PreferenceMenu
      id="language-options"
      label={t('Language', 'ဘာသာစကား')}
      value={language}
      onChange={setLanguage}
      className="language-picker"
      triggerClassName="language-trigger"
      options={languages.map((item) => ({
        value: item.code,
        label: item.name,
        language: item.code,
        short: item.short,
      }))}
    >
      <Globe2 size={17} aria-hidden="true" />
      <span className="language-label" lang={language}>
        {current.name}
      </span>
      <span className="language-code" aria-hidden="true">
        {current.short}
      </span>
      <ChevronDown className="language-chevron" size={14} aria-hidden="true" />
    </PreferenceMenu>
  )
}
