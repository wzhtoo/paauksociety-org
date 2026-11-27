import { ChevronDown, Flame, Globe2, Moon, Sun } from 'lucide-react'
import { languages, useLanguage } from './i18n'
import { useTheme } from './theme'
import type { Theme } from './theme'
import { useApplicationText } from './application/copy'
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

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const at = useApplicationText()
  const choices = [
    { value: 'light' as Theme, label: at('Light'), icon: <Sun size={17} aria-hidden="true" /> },
    { value: 'dark' as Theme, label: at('Dark'), icon: <Moon size={17} aria-hidden="true" /> },
    { value: 'warm' as Theme, label: at('Warm'), icon: <Flame size={17} aria-hidden="true" /> },
  ]
  const Icon = theme === 'dark' ? Moon : theme === 'warm' ? Flame : Sun
  return (
    <PreferenceMenu
      id="appearance-options"
      label={at('Appearance')}
      value={theme}
      onChange={setTheme}
      options={choices}
      triggerClassName="theme-toggle"
      width={192}
    >
      <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
    </PreferenceMenu>
  )
}
