import { chooseLanguage, renderPage } from './support'
import { describe, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

describe('page navigation', () => {
  it.each([
    ['/', 'A quiet place.A clearer mind.'],
    ['/about', 'In service of the Dhamma.'],
    ['/application', 'Begin with intention.'],
    ['/pariyatti', 'Learning with purpose.'],
    ['/faq', 'Come prepared. Be present.'],
    ['/contact', 'Let’s begin a conversation.'],
    ['/links', 'A wider community.'],
    ['/paliyati', 'Learning with purpose.'],
    ['/contact-us', 'Let’s begin a conversation.'],
    ['/faq/', 'Come prepared. Be present.'],
  ])('renders %s when opened directly', (path, heading) => {
    renderPage(path)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(heading)
    expect(document.title).not.toContain('Page not found')
  })

  it('provides a way home from an unknown route', async () => {
    const user = userEvent.setup()
    renderPage('/missing-page')
    expect(document.title).toContain('Page not found')
    await user.click(screen.getByRole('link', { name: 'Return home' }))
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('A quiet place.')
    expect(document.activeElement).toBe(screen.getByRole('main'))
  })

  it('closes the mobile menu after navigation and supports Escape', async () => {
    const user = userEvent.setup()
    renderPage()
    const toggle = screen.getByRole('button', { name: 'Open menu' })
    expect(document.querySelector('.site-header .container')?.firstElementChild).toBe(toggle)
    await user.click(toggle)
    const drawer = screen.getByRole('dialog', { name: 'Pa-Auk Society' })
    expect(drawer.parentElement?.classList.contains('is-start')).toBe(true)
    expect(document.body.style.position).toBe('fixed')
    const navigation = screen.getByRole('navigation', { name: 'Mobile navigation' })
    await user.click(within(navigation).getByRole('link', { name: 'Visitor guide' }))
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).toBeNull()
    expect(document.body.style.position).toBe('')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Come prepared. Be present.')
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).toBeNull()
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Open menu' }))
  })
})

describe('language preferences', () => {
  it('translates the page and remembers the language when reopened', async () => {
    const user = userEvent.setup()
    const view = renderPage('/contact')
    await chooseLanguage(user, 'my')
    expect(document.documentElement.lang).toBe('my')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('သိလိုသည်များကို မေးမြန်းပါ။')
    expect(localStorage.getItem('paauk-language')).toBe('my')
    view.unmount()
    renderPage('/about')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('တရားဓမ္မအတွက် ပံ့ပိုးကူညီခြင်း။')
    await chooseLanguage(user, 'en')
    expect(document.documentElement.lang).toBe('en')
  })

  it('works when browser storage is unavailable', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage disabled')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage disabled')
    })
    const user = userEvent.setup()
    renderPage('/contact')
    await chooseLanguage(user, 'my')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('သိလိုသည်များကို မေးမြန်းပါ။')
  })
})

describe('visitor information', () => {
  it('filters by topic, searches answers, and recovers from an empty result', async () => {
    const user = userEvent.setup()
    renderPage('/faq')
    expect(screen.getByRole('status').textContent).toBe('7 questions')
    await user.click(screen.getByRole('button', { name: 'Meditation' }))
    expect(screen.getByRole('status').textContent).toBe('1 question')
    expect(screen.getByText('Is meditation taught individually or in a group?')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'All questions' }))
    const search = screen.getByRole('searchbox')
    await user.type(search, 'airport')
    expect(screen.getByRole('status').textContent).toBe('1 question')
    expect(screen.getByText('Which airport is closest to the centre?')).toBeTruthy()
    await user.clear(search)
    await user.type(search, 'nomatchingquestion')
    expect(screen.getByRole('heading', { name: 'No matching questions' })).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Show all questions' }))
    expect(screen.getByRole('status').textContent).toBe('7 questions')
  })

  it('searches Myanmar questions after changing language', async () => {
    const user = userEvent.setup()
    renderPage('/faq')
    await chooseLanguage(user, 'my')
    await user.type(screen.getByRole('searchbox'), 'လေဆိပ်')
    expect(screen.getByRole('status').textContent).toBe('မေးခွန်း 1 ခု')
    expect(screen.getByText('ရိပ်သာနှင့် အနီးဆုံးလေဆိပ်က ဘယ်လေဆိပ်ပါလဲ။')).toBeTruthy()
  })

  it('shows guidance before requiring application fields', async () => {
    const user = userEvent.setup()
    renderPage('/application')
    expect(screen.queryByRole('alert')).toBeNull()
    await user.click(screen.getByRole('button', { name: 'Continue' }))
    expect(screen.getByRole('alert')).toBeTruthy()
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Personal details')
  })

  it('exposes working email, telephone, and map destinations', () => {
    renderPage('/contact')
    const page = within(screen.getByRole('main'))
    expect(page.getByRole('link', { name: 'paauktawya.pol@gmail.com' }).getAttribute('href')).toBe(
      'mailto:paauktawya.pol@gmail.com',
    )
    expect(page.getByRole('link', { name: '+95 99 6236 5225' }).getAttribute('href')).toBe(
      'tel:+959962365225',
    )
    expect(page.getByRole('link', { name: '+95 93 012 6452' }).getAttribute('href')).toBe(
      'tel:+95930126452',
    )
    expect(page.getByRole('link', { name: 'Open in Google Maps' }).getAttribute('href')).toContain(
      'www.google.com/maps/search/',
    )
  })
})
