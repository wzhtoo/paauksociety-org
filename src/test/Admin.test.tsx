import { describe, expect, it, vi } from 'vitest'
import { act, screen, within, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderPage, chooseLanguage } from './support'
import { createDemoRepository, demoUser } from '../admin/demo'
import {
  can,
  capacityAvailable,
  csvCell,
  exportApplications,
  validateIntake,
} from '../admin/domain'

// Local/CI Supabase configuration must never turn these UI tests into network calls.
vi.mock('../admin/supabase', () => ({
  adminClient: null,
  liveRepository: {},
  loadStaff: vi.fn(),
}))

describe('admin workspace', () => {
  it('opens the account menu, shows the current identity and signs out to staff sign-in', async () => {
    const user = userEvent.setup()
    renderPage('/admin/demo/applications')
    const trigger = await screen.findByRole('button', { name: 'Account menu' })
    await user.click(trigger)
    const menu = screen.getByRole('menu', { name: 'Account menu' })
    expect(within(menu).getByText(demoUser.full_name)).toBeTruthy()
    expect(within(menu).getByText(demoUser.email)).toBeTruthy()
    expect(within(menu).getByText('Administrator')).toBeTruthy()
    expect(within(menu).getByRole('menuitem', { name: 'Sign in' }).getAttribute('href')).toBe(
      '/admin',
    )
    await user.click(within(menu).getByRole('menuitem', { name: 'Sign out' }))
    expect(await screen.findByRole('heading', { name: 'Welcome back.' })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeTruthy()
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('supports keyboard navigation, focus restoration and outside dismissal for the account menu', async () => {
    const user = userEvent.setup()
    renderPage('/admin/demo')
    const trigger = await screen.findByRole('button', { name: 'Account menu' })
    trigger.focus()
    await user.keyboard('{ArrowUp}')
    expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Sign out' }))
    await user.keyboard('{Home}')
    expect(document.activeElement).toBe(
      screen.getByRole('menuitem', { name: 'Return to website' }),
    )
    await user.keyboard('s')
    expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Sign in' }))
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('menu')).toBeNull()
    expect(document.activeElement).toBe(trigger)
    await user.click(trigger)
    await user.click(document.body)
    expect(screen.queryByRole('menu')).toBeNull()
    await user.click(trigger)
    await user.keyboard('{End}{ArrowUp} ')
    expect(await screen.findByRole('heading', { name: 'Welcome back.' })).toBeTruthy()
  })

  it('keeps the Myanmar account menu inside a 320px viewport', async () => {
    vi.stubGlobal('innerWidth', 320)
    vi.stubGlobal('innerHeight', 480)
    const user = userEvent.setup()
    renderPage('/admin/demo')
    await screen.findByRole('button', { name: 'Account menu' })
    await chooseLanguage(user, 'my')
    await user.click(screen.getByRole('button', { name: 'အကောင့် မီနူး' }))
    const menu = screen.getByRole('menu', { name: 'အကောင့် မီနူး' })
    expect(menu.parentElement).toBe(document.body)
    expect(menu.style.left).toBe('12px')
    expect(menu.style.width).toBe('296px')
    expect(within(menu).getByRole('menuitem', { name: 'ထွက်ရန်' })).toBeTruthy()
    expect(within(menu).getByRole('menuitem', { name: 'ဝင်ရောက်ရန်' })).toBeTruthy()
  })

  it.each([320, 375, 414])(
    'keeps one semantic application table at a %s px phone width',
    async (width) => {
      vi.stubGlobal('innerWidth', width)
      vi.stubGlobal('innerHeight', 667)
      vi.stubGlobal('visualViewport', undefined)
      renderPage('/admin/demo')
      const table = await screen.findByRole('table', { name: 'Applications' })
      expect(screen.getAllByRole('table', { name: 'Applications' })).toHaveLength(1)
      expect(within(table).getAllByRole('row')).toHaveLength(6)
      expect(within(table).getAllByRole('columnheader')).toHaveLength(5)
      expect(document.documentElement.style.getPropertyValue('--workspace-viewport-height')).toBe(
        '667px',
      )
      expect(within(table).getByRole('link', { name: 'Review May Thiri' })).toBeTruthy()
    },
  )

  it('opens a left navigation drawer, follows a link and releases the iOS scroll lock', async () => {
    const user = userEvent.setup()
    renderPage('/admin/demo')
    await screen.findByRole('heading', { name: 'Welcome back.' })
    const toggle = screen.getByRole('button', { name: 'Open navigation' })
    expect(document.querySelector('.admin-header-breadcrumb')?.firstElementChild).toBe(toggle)
    await user.click(toggle)
    const menu = screen.getByRole('dialog', { name: 'Administration' })
    expect(menu.parentElement?.classList.contains('is-start')).toBe(true)
    expect(document.body.style.position).toBe('fixed')
    await user.click(within(menu).getByRole('link', { name: 'Meditation centres' }))
    expect(await screen.findByRole('heading', { name: 'Meditation centres' })).toBeTruthy()
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.body.style.position).toBe('')
  })

  it('updates dialog height when the phone keyboard changes the visual viewport', async () => {
    const viewport = new EventTarget()
    Object.assign(viewport, { width: 375, height: 667, offsetLeft: 0, offsetTop: 0 })
    vi.stubGlobal('visualViewport', viewport)
    const user = userEvent.setup()
    const view = renderPage('/admin/demo/applications/sample-1')
    const dialog = await screen.findByRole('dialog', { name: 'Application details' })
    Object.assign(viewport, { height: 335, offsetTop: 30 })
    act(() => {
      viewport.dispatchEvent(new Event('resize'))
    })
    expect(document.documentElement.style.getPropertyValue('--workspace-viewport-height')).toBe(
      '335px',
    )
    expect(document.documentElement.style.getPropertyValue('--workspace-viewport-top')).toBe('30px')
    await user.click(within(dialog).getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    view.unmount()
    expect(document.documentElement.style.getPropertyValue('--workspace-viewport-height')).toBe('')
  })

  it('reuses the same responsive table for staff access', async () => {
    renderPage('/admin/demo/team')
    const table = await screen.findByRole('table', { name: 'Team & access' })
    expect(within(table).getAllByRole('row')).toHaveLength(4)
    expect(within(table).getAllByRole('columnheader')).toHaveLength(5)
    expect(within(table).getAllByRole('cell')).toHaveLength(15)
    expect(table.querySelectorAll('.data-cell-label[aria-hidden="true"]')).toHaveLength(15)
  })

  it('keeps live staff access behind sign-in and clearly separates the demo', async () => {
    renderPage('/admin')
    expect(await screen.findByRole('heading', { name: 'Welcome back.' })).toBeTruthy()
    expect((screen.getByRole('button', { name: 'Sign in' }) as HTMLButtonElement).disabled).toBe(
      true,
    )
    expect(screen.getByRole('link', { name: 'Open demo workspace' }).getAttribute('href')).toBe(
      '/admin/demo',
    )
    expect(screen.queryByRole('navigation', { name: 'Administration' })).toBeNull()
  })

  it('renders the dedicated shell, real computed statistics and sample-data notice', async () => {
    renderPage('/admin/demo')
    expect(await screen.findByRole('heading', { name: 'Welcome back.' })).toBeTruthy()
    expect(screen.getByRole('navigation', { name: 'Administration' })).toBeTruthy()
    expect(
      screen.getByText('Sample data only. Changes last until you leave or reload.'),
    ).toBeTruthy()
    expect(screen.getByRole('link', { name: /Total applications/ }).textContent).toContain('18')
    expect(screen.queryByRole('link', { name: 'Begin your journey' })).toBeNull()
    expect(screen.getByRole('contentinfo').textContent).toContain('Private workspace')
  })

  it('filters by applicant search, centre and status without losing the workspace', async () => {
    const user = userEvent.setup()
    renderPage('/admin/demo/applications')
    const main = await screen.findByRole('main')
    await screen.findByRole('heading', { name: 'Applications' })
    await user.type(
      within(main).getByRole('searchbox', { name: 'Search applications…' }),
      'May Thiri',
    )
    expect(screen.getByRole('link', { name: 'May Thiri' })).toBeTruthy()
    expect(screen.queryByRole('link', { name: 'Daniel Chen' })).toBeNull()
    await user.selectOptions(screen.getByLabelText('Centre'), 'sg')
    expect(screen.getByRole('heading', { name: 'No matching applications' })).toBeTruthy()
  })

  it('reviews an application, adds an internal note and records the decision', async () => {
    const user = userEvent.setup()
    renderPage('/admin/demo/applications/sample-1')
    const dialog = await screen.findByRole('dialog', { name: 'Application details' })
    await user.selectOptions(within(dialog).getByLabelText('Status'), 'reviewing')
    await user.type(
      within(dialog).getByLabelText('Internal note'),
      'Confirmed arrival details by phone.',
    )
    await user.click(within(dialog).getByRole('button', { name: 'Save changes' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    expect((await screen.findByRole('status')).textContent).toContain('Changes saved.')
    await user.click(screen.getByRole('link', { name: 'Review May Thiri' }))
    const updated = await screen.findByRole('dialog')
    expect((within(updated).getByLabelText('Status') as HTMLSelectElement).value).toBe('reviewing')
    await user.click(within(updated).getByRole('button', { name: 'Notes 1' }))
    expect(within(updated).getByText('Confirmed arrival details by phone.')).toBeTruthy()
  })

  it('paginates applications and returns to the first page when search narrows the results', async () => {
    const user = userEvent.setup()
    renderPage('/admin/demo/applications')
    expect(await screen.findByRole('link', { name: 'May Thiri' })).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.queryByRole('link', { name: 'May Thiri' })).toBeNull()
    await user.click(screen.getByRole('button', { name: 'Previous' }))
    expect(screen.getByRole('link', { name: 'May Thiri' })).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Next' }))
    await user.type(
      within(screen.getByRole('main')).getByRole('searchbox', { name: 'Search applications…' }),
      'May Thiri',
    )
    expect(screen.getByRole('link', { name: 'May Thiri' })).toBeTruthy()
    expect((screen.getByRole('button', { name: 'Next' }) as HTMLButtonElement).disabled).toBe(true)
    expect((screen.getByRole('button', { name: 'Previous' }) as HTMLButtonElement).disabled).toBe(
      true,
    )
  })

  it('records manual intake and displays it in the application list', async () => {
    const user = userEvent.setup()
    renderPage('/admin/demo/applications')
    await user.click(await screen.findByRole('button', { name: 'New application' }))
    const dialog = await screen.findByRole('dialog')
    await user.type(within(dialog).getByLabelText('Full name'), 'Test Practitioner')
    await user.type(within(dialog).getByLabelText('Email address'), 'test@example.org')
    await user.type(within(dialog).getByLabelText('Phone number'), '+959123456789')
    await user.type(within(dialog).getByLabelText('Country'), 'Myanmar')
    await user.type(within(dialog).getByLabelText('Arrival date'), '2027-01-01')
    await user.type(within(dialog).getByLabelText('Departure date'), '2027-02-01')
    await user.click(within(dialog).getByRole('button', { name: 'Save changes' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    expect(await screen.findByRole('link', { name: 'Test Practitioner' })).toBeTruthy()
  })

  it('creates a centre and makes it available to the shared centre selector', async () => {
    const user = userEvent.setup()
    renderPage('/admin/demo/centres')
    await user.click(await screen.findByRole('button', { name: 'Add centre' }))
    const dialog = screen.getByRole('dialog')
    await user.type(within(dialog).getByLabelText('Centre name'), 'Test Retreat')
    await user.type(within(dialog).getByLabelText(/Centre code/), 'TEST')
    await user.type(within(dialog).getByLabelText('Location'), 'Test location')
    await user.type(within(dialog).getByLabelText('Country'), 'Myanmar')
    await user.click(within(dialog).getByRole('button', { name: 'Save changes' }))
    expect(await screen.findByRole('heading', { name: 'Test Retreat' })).toBeTruthy()
    expect(screen.getByRole('option', { name: 'Test Retreat' })).toBeTruthy()
  })

  it('restores focus and closes an application drawer with Escape', async () => {
    const user = userEvent.setup()
    renderPage('/admin/demo/applications')
    const trigger = await screen.findByRole('link', { name: 'Review May Thiri' })
    await user.click(trigger)
    const dialog = await screen.findByRole('dialog')
    expect(document.activeElement).toBe(dialog)
    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    expect(document.activeElement).toBe(trigger)
  })

  it('keeps six-language controls without an appearance selector in the admin shell', async () => {
    const user = userEvent.setup()
    renderPage('/admin/demo')
    await screen.findByRole('heading', { name: 'Welcome back.' })
    expect(screen.queryByRole('button', { name: 'Appearance' })).toBeNull()
    await chooseLanguage(user, 'my')
    expect(screen.getByRole('heading', { name: 'မင်္ဂလာပါ။' })).toBeTruthy()
    expect(
      within(screen.getByRole('navigation')).getByRole('link', { name: /လျှောက်လွှာများ/ }),
    ).toBeTruthy()
    await chooseLanguage(user, 'zh')
    expect(screen.getByRole('navigation', { name: '管理' })).toBeTruthy()
  })

  it('does not expose an out-of-scope application through a guessed detail URL', async () => {
    renderPage('/admin/demo/applications/not-a-record')
    expect(await screen.findByRole('heading', { name: 'Application unavailable' })).toBeTruthy()
    expect(screen.queryByRole('button', { name: 'Save changes' })).toBeNull()
  })
})

describe('shared admin rules', () => {
  it('limits permissions by role, centre and suspension', () => {
    const reviewer = { ...demoUser, role: 'reviewer' as const, centre_ids: ['pol'] }
    expect(can(reviewer, 'applications.update', 'pol')).toBe(true)
    expect(can(reviewer, 'applications.update', 'sg')).toBe(false)
    expect(can(reviewer, 'team.manage')).toBe(false)
    expect(can({ ...reviewer, active: false }, 'applications.read', 'pol')).toBe(false)
  })
  it('rejects stale and invalid decisions without recording a false success', async () => {
    const repository = createDemoRepository()
    await repository.updateApplication({
      id: 'sample-1',
      expected_revision: 1,
      status: 'reviewing',
      centre_id: 'pol',
      note: '',
    })
    await expect(
      repository.updateApplication({
        id: 'sample-1',
        expected_revision: 1,
        status: 'approved',
        centre_id: 'pol',
        note: '',
      }),
    ).rejects.toThrow('APP_CONFLICT')
    await expect(
      repository.updateApplication({
        id: 'sample-1',
        expected_revision: 2,
        status: 'completed',
        centre_id: 'pol',
        note: '',
      }),
    ).rejects.toThrow('INVALID_TRANSITION')
    expect(
      (await repository.load()).applications.find((item) => item.id === 'sample-1')?.status,
    ).toBe('reviewing')
  })
  it('allows back-to-back stays but prevents an overlapping reservation', async () => {
    const data = await createDemoRepository().load()
    const centre = { ...data.centres[0], capacity: 1 }
    const stay = {
      ...data.applications[0],
      status: 'approved' as const,
      arrival: '2027-01-01',
      departure: '2027-02-01',
    }
    expect(capacityAvailable([stay], centre, '2027-01-10', '2027-01-20')).toBe(false)
    expect(capacityAvailable([stay], centre, '2027-02-01', '2027-03-01')).toBe(true)
  })
  it('escapes CSV cells and neutralizes spreadsheet formulas', async () => {
    expect(csvCell('=HYPERLINK("bad")')).toBe('"\'=HYPERLINK(""bad"")"')
    expect(csvCell(' name, text')).toBe('" name, text"')
    const data = await createDemoRepository().load()
    expect(exportApplications(data.applications.slice(0, 1), data.centres)).toContain('May Thiri')
  })
  it('rejects an invalid manual intake', () => {
    expect(
      validateIntake({
        full_name: 'Name',
        country: 'Myanmar',
        email: 'bad',
        phone: '123456789',
        practitioner: 'lay',
        centre_id: 'pol',
        arrival: '2027-02-01',
        departure: '2027-01-01',
      }),
    ).toBe('Enter a valid email address.')
  })
  it('accepts leap-day intake but rejects impossible calendar dates', () => {
    const input = {
      full_name: 'Test Practitioner',
      country: 'Myanmar',
      email: 'staff@example.org',
      phone: '+959123456789',
      practitioner: 'lay' as const,
      centre_id: 'pol',
      arrival: '2028-02-29',
      departure: '2028-03-01',
    }
    expect(validateIntake(input)).toBeNull()
    for (const arrival of ['2027-02-29', '2027-04-31']) {
      expect(validateIntake({ ...input, arrival })).toBe('Departure must be after arrival.')
    }
    expect(validateIntake({ ...input, departure: '2028-02-30' })).toBe(
      'Departure must be after arrival.',
    )
  })
  it('leaves real applicant details out of browser persistence', async () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem')
    const repository = createDemoRepository()
    await repository.updateApplication({
      id: 'sample-1',
      expected_revision: 1,
      status: 'reviewing',
      centre_id: 'pol',
      note: 'Synthetic test note',
    })
    expect(spy).not.toHaveBeenCalled()
    const reset = await createDemoRepository().load()
    expect(reset.applications.find((item) => item.id === 'sample-1')?.status).toBe('submitted')
  })
})
