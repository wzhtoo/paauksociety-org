import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router'
import App from '../App'
import { LanguageProvider } from '../i18n'

vi.mock('../admin/supabase', () => ({
  adminClient: null,
  liveRepository: {},
  loadStaff: vi.fn(),
}))

function Location() {
  return <output aria-label="Current path">{useLocation().pathname}</output>
}

function renderProduction(path: string) {
  vi.stubEnv('DEV', false)
  return render(
    <MemoryRouter initialEntries={[path]}>
      <LanguageProvider>
        <App />
        <Location />
      </LanguageProvider>
    </MemoryRouter>,
  )
}

afterEach(() => vi.unstubAllEnvs())

describe('released admin workspace', () => {
  it('offers staff sign-in without a demo entry or misleading demo setup advice', async () => {
    renderProduction('/admin')
    expect(await screen.findByRole('heading', { name: 'Welcome back.' })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeTruthy()
    expect(screen.queryByRole('link', { name: 'Open demo workspace' })).toBeNull()
    expect(screen.queryByText('Take a look around')).toBeNull()
    expect(
      screen.getByText('Staff sign-in is currently unavailable. Contact your administrator.'),
    ).toBeTruthy()
  })

  it.each(['/admin/demo', '/admin/demo/applications', '/admin/demo/applications/sample-1'])(
    'redirects the old demo URL %s to staff sign-in',
    async (path) => {
      renderProduction(path)
      expect(await screen.findByRole('heading', { name: 'Welcome back.' })).toBeTruthy()
      expect(screen.getByRole('status', { name: 'Current path' }).textContent).toBe('/admin')
      expect(screen.queryByRole('navigation', { name: 'Administration' })).toBeNull()
      expect(screen.queryByRole('link', { name: 'Open demo workspace' })).toBeNull()
    },
  )
})
