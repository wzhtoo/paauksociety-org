import { chooseLanguage, renderPage } from './support'
import { act, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

describe('appearance preference', () => {
  it('supports keyboard selection and restores the warm theme', async () => {
    const user = userEvent.setup()
    const view = renderPage()
    const trigger = screen.getByRole('button', { name: 'Appearance' })
    await user.click(trigger)
    expect(document.activeElement).toBe(screen.getByRole('menuitemradio', { name: 'Light' }))
    await user.keyboard('{End}{Enter}')
    expect(document.documentElement.dataset.theme).toBe('warm')
    expect(document.activeElement).toBe(trigger)
    expect(screen.queryByRole('menu')).toBeNull()
    view.unmount()
    renderPage()
    expect(document.documentElement.dataset.theme).toBe('warm')
    expect(
      screen.getByRole('button', { name: 'Appearance' }).querySelector('.lucide-flame'),
    ).not.toBeNull()
    await user.click(screen.getByRole('button', { name: 'Appearance' }))
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('switches between light and dark and restores the saved choice', async () => {
    const user = userEvent.setup()
    const view = renderPage('/contact')
    expect(document.documentElement.dataset.theme).toBe('light')
    const darkButton = screen.getByRole('button', { name: 'Appearance' })
    expect(darkButton.querySelector('.lucide-sun')).not.toBeNull()
    await user.click(darkButton)
    await user.click(screen.getByRole('menuitemradio', { name: 'Dark' }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(document.documentElement.style.colorScheme).toBe('dark')
    expect(localStorage.getItem('paauk-theme')).toBe('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
    view.unmount()
    renderPage('/about')
    const lightButton = screen.getByRole('button', { name: 'Appearance' })
    expect(lightButton.querySelector('.lucide-moon')).not.toBeNull()
    await user.click(lightButton)
    await user.click(screen.getByRole('menuitemradio', { name: 'Light' }))
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem('paauk-theme')).toBe('light')
  })

  it('follows device appearance until a manual choice is made', async () => {
    const user = userEvent.setup()
    const media = { matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() }
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => media),
    )
    renderPage()
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem('paauk-theme')).toBeNull()
    const onChange = media.addEventListener.mock.calls[0][1]
    act(() => onChange({ matches: false }))
    expect(document.documentElement.dataset.theme).toBe('light')
    await user.click(screen.getByRole('button', { name: 'Appearance' }))
    await user.click(screen.getByRole('menuitemradio', { name: 'Dark' }))
    act(() => onChange({ matches: false }))
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('keeps the theme when navigating and changing language', async () => {
    const user = userEvent.setup()
    renderPage()
    await user.click(screen.getByRole('button', { name: 'Appearance' }))
    await user.click(screen.getByRole('menuitemradio', { name: 'Dark' }))
    await chooseLanguage(user, 'zh')
    await user.click(within(screen.getByRole('main')).getByRole('link', { name: '认识我们的学会' }))
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('护持佛法。')
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(screen.getByRole('button', { name: '外观' })).toBeTruthy()
  })

  it('continues to work when saving preferences is blocked', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage blocked')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage blocked')
    })
    const user = userEvent.setup()
    renderPage()
    await user.click(screen.getByRole('button', { name: 'Appearance' }))
    await user.click(screen.getByRole('menuitemradio', { name: 'Dark' }))
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
})

describe('international language selection', () => {
  it('offers six languages using their native names', async () => {
    renderPage()
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: 'Language' }))
    const picker = screen.getByRole('menu', { name: 'Language' })
    expect(
      within(picker)
        .getAllByRole('menuitemradio')
        .map((option) => option.querySelector('.preference-option-label')?.textContent),
    ).toEqual(['English', 'မြန်မာ', '简体中文', 'ไทย', 'සිංහල', 'Tiếng Việt'])
  })

  it.each([
    ['zh', '让我们开始交流。', '联系我们'],
    ['th', 'เริ่มต้นการสนทนากับเรา', 'ติดต่อเรา'],
    ['si', 'අපි කතාබහක් අරඹමු.', 'අප අමතන්න'],
    ['vi', 'Hãy bắt đầu cuộc trò chuyện.', 'Liên hệ'],
  ])(
    'translates content and page titles into %s and saves the choice',
    async (language, heading, title) => {
      const user = userEvent.setup()
      renderPage('/contact')
      await chooseLanguage(user, language)
      expect(document.documentElement.lang).toBe(language)
      expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(heading)
      expect(document.title).toContain(title)
      expect(localStorage.getItem('paauk-language')).toBe(language)
      expect(
        within(screen.getByRole('main'))
          .getByRole('link', { name: 'paauktawya.pol@gmail.com' })
          .getAttribute('href'),
      ).toBe('mailto:paauktawya.pol@gmail.com')
    },
  )

  it.each([
    ['zh', '机场', '1 个问题'],
    ['th', 'สนามบิน', '1 คำถาม'],
    ['si', 'ගුවන්තොටුපළ', 'ප්‍රශ්න 1'],
    ['vi', 'sân bay', '1 câu hỏi'],
  ])('searches translated FAQ content in %s', async (language, search, count) => {
    const user = userEvent.setup()
    renderPage('/faq')
    await chooseLanguage(user, language)
    await user.type(screen.getByRole('searchbox'), search)
    expect(screen.getByRole('status').textContent).toBe(count)
    expect(screen.getByRole('main').textContent).not.toContain('Which airport is closest')
  })

  it('restores an additional language and falls back safely for invalid stored values', () => {
    localStorage.setItem('paauk-language', 'vi')
    const view = renderPage('/contact')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      'Hãy bắt đầu cuộc trò chuyện.',
    )
    view.unmount()
    localStorage.setItem('paauk-language', 'unsupported')
    renderPage('/contact')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      'Let’s begin a conversation.',
    )
  })
})
