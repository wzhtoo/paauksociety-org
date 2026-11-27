import { render, screen } from '@testing-library/react'
import type { UserEvent } from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import App from '../App'
import { languages, LanguageProvider } from '../i18n'
import { ThemeProvider } from '../theme'

export function renderPage(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <ThemeProvider>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </ThemeProvider>
    </MemoryRouter>,
  )
}

export async function chooseLanguage(user: UserEvent, code: string) {
  const language = languages.find((item) => item.code === code)
  if (!language) throw new Error(`Unsupported test language: ${code}`)
  await user.click(
    screen.getByRole('button', { name: /^(Language|ဘာသာစကား|语言|ภาษา|භාෂාව|Ngôn ngữ)$/ }),
  )
  await user.click(screen.getByRole('menuitemradio', { name: language.name }))
}
