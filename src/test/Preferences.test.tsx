import { chooseLanguage, renderPage } from './support'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

it('ignores a saved dark preference and the device appearance on public pages', () => {
  localStorage.setItem('paauk-theme', 'dark')
  const matchMedia = vi.fn(() => ({ matches: true }))
  vi.stubGlobal('matchMedia', matchMedia)
  renderPage()
  expect(screen.queryByRole('button', { name: 'Appearance' })).toBeNull()
  expect(document.documentElement.hasAttribute('data-theme')).toBe(false)
  expect(matchMedia).not.toHaveBeenCalled()
  expect(screen.getByRole('button', { name: 'Language' })).toBeTruthy()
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
      expect(screen.getByRole('heading', { name: heading }).textContent).toBe(heading)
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
    expect(screen.getByRole('heading', { name: 'Hãy bắt đầu cuộc trò chuyện.' }).textContent).toBe(
      'Hãy bắt đầu cuộc trò chuyện.',
    )
    view.unmount()
    localStorage.setItem('paauk-language', 'unsupported')
    renderPage('/contact')
    expect(screen.getByRole('heading', { name: 'Let’s begin a conversation.' }).textContent).toBe(
      'Let’s begin a conversation.',
    )
  })
})
