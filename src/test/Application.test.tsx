import { chooseLanguage, renderPage } from './support'
import { fireEvent, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { applicationCopy } from '../application/copy'
import {
  emptyApplication,
  fieldsForStep,
  todayInMyanmar,
  validateStep,
} from '../application/schema'

const renderApplication = () => renderPage('/application')

function futureDate(days: number) {
  const date = new Date(`${todayInMyanmar()}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

describe('application validation', () => {
  it('validates identity, contact formats, and chronological dates', () => {
    const data = { ...emptyApplication }
    expect(Object.keys(validateStep(0, data, null))).toHaveLength(6)
    data.fullName = 'Example Applicant'
    data.identityNumber = 'EXAMPLE-123'
    data.dateOfBirth = '2000-02-30'
    data.gender = 'female'
    data.country = 'MM'
    data.status = 'lay'
    expect(validateStep(0, data, null).dateOfBirth).toBeTruthy()
    data.dateOfBirth = '1990-01-01'
    expect(validateStep(0, data, null)).toEqual({})
    data.arrival = futureDate(7)
    data.departure = futureDate(6)
    expect(validateStep(1, data, null).departure).toBe('Departure must be after arrival.')
    data.email = 'not-an-email'
    data.phone = 'phone'
    const errors = validateStep(2, data, null)
    expect(errors.email).toBe('Enter a valid email address.')
    expect(errors.phone).toBe('Enter a valid phone number.')
  })

  it('requires relevant health and monastic details only when applicable', () => {
    const data = { ...emptyApplication, status: 'lay' }
    expect(fieldsForStep(4, data)).toHaveLength(0)
    expect(fieldsForStep(1, data).some((field) => field.key === 'healthDetails')).toBe(false)
    data.physicalCondition = 'yes'
    expect(validateStep(1, data, null).healthDetails).toBeTruthy()
    data.status = 'monk'
    expect(fieldsForStep(4, data).some((field) => field.key === 'dhammaName')).toBe(true)
    const errors = validateStep(4, data, null)
    expect(errors.photo).toBeTruthy()
    expect(errors.dhammaName).toBeTruthy()
    expect(errors.preceptor).toBeTruthy()
  })

  it('provides every application label and message in all six languages', () => {
    for (const message of Object.values(applicationCopy)) {
      for (const language of ['en', 'my', 'zh', 'th', 'si', 'vi'] as const)
        expect(message[language].trim()).not.toBe('')
    }
  })
})

describe('guided application', () => {
  it('keeps entries when language and theme change', async () => {
    const user = userEvent.setup()
    renderApplication()
    await user.type(screen.getByLabelText(/^Full name/), 'Example Applicant')
    await chooseLanguage(user, 'my')
    expect((screen.getByLabelText(/^အမည်အပြည့်အစုံ/) as HTMLInputElement).value).toBe(
      'Example Applicant',
    )
    await user.click(screen.getByRole('button', { name: 'အပြင်အဆင်' }))
    await user.click(screen.getByRole('menuitemradio', { name: 'နွေးထွေး' }))
    expect(document.documentElement.dataset.theme).toBe('warm')
    expect(document.documentElement.style.colorScheme).toBe('light')
    expect(localStorage.getItem('paauk-theme')).toBe('warm')
    expect(localStorage.getItem('fullName')).toBeNull()
  })

  it('completes a lay application, previews a photo, reviews details, and prints without sending', async () => {
    const user = userEvent.setup({ applyAccept: false })
    const print = vi.spyOn(window, 'print').mockImplementation(() => {})
    renderApplication()
    const next = () => user.click(screen.getByRole('button', { name: 'Continue' }))
    const fill = (name: RegExp, value: string) => user.type(screen.getByLabelText(name), value)
    await fill(/^Full name/, 'Example Applicant')
    await fill(/^Passport/, 'EXAMPLE-123')
    fireEvent.change(screen.getByLabelText(/^Date of birth/), { target: { value: '1990-01-01' } })
    await user.selectOptions(screen.getByLabelText(/^Gender/), 'female')
    await user.selectOptions(screen.getByLabelText(/^Country/), 'MM')
    await user.selectOptions(screen.getByLabelText(/^Practitioner status/), 'lay')
    await next()
    fireEvent.change(screen.getByLabelText(/^Arrival date/), { target: { value: futureDate(7) } })
    fireEvent.change(screen.getByLabelText(/^Departure date/), {
      target: { value: futureDate(37) },
    })
    await user.click(
      within(screen.getByRole('group', { name: /serious physical/ })).getByLabelText('No'),
    )
    await user.click(
      within(screen.getByRole('group', { name: /mental health/ })).getByLabelText('No'),
    )
    await next()
    await fill(/^Occupation/, 'Teacher')
    await fill(/^Education/, 'Graduate')
    await fill(/^Phone number/, '+959123456789')
    await fill(/^Email address/, 'example@example.test')
    await fill(/^Home address/, 'Example address, Myanmar')
    await next()
    await fill(/^Contact person/, 'Example Contact')
    await fill(/^Relationship/, 'Sibling')
    await fill(/^Emergency phone/, '+959987654321')
    await fill(/^Emergency email/, 'contact@example.test')
    await fill(/^Emergency contact address/, 'Example emergency address')
    await next()
    expect(screen.queryByLabelText(/^Dhamma name/)).toBeNull()
    await next()
    expect(screen.getByText('Please add your personal photo.')).toBeTruthy()
    const photoInput = screen.getByLabelText('Personal photo', { selector: 'input' })
    await user.upload(photoInput, new File(['text'], 'photo.svg', { type: 'image/svg+xml' }))
    expect(screen.getByText('Please choose a JPG, PNG or WebP image.')).toBeTruthy()
    const largePhoto = new File(['photo'], 'large.png', { type: 'image/png' })
    Object.defineProperty(largePhoto, 'size', { value: 6 * 1024 * 1024 })
    await user.upload(photoInput, largePhoto)
    expect(screen.getByText('Please choose an image smaller than 5 MB.')).toBeTruthy()
    const photo = new File([new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10])], 'portrait.png', {
      type: 'image/png',
    })
    await user.upload(screen.getByLabelText('Personal photo', { selector: 'input' }), photo)
    await screen.findByText('portrait.png')
    await next()
    expect(screen.getByRole('heading', { level: 2, name: 'Review application' })).toBeTruthy()
    expect(screen.getByText('Example Applicant')).toBeTruthy()
    expect(screen.getByText('example@example.test')).toBeTruthy()
    expect(screen.getByText('This application has not been submitted to the centre.')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Save as PDF' }))
    expect(print).not.toHaveBeenCalled()
    expect(screen.getByText('Please confirm before saving.')).toBeTruthy()
    await user.click(screen.getByRole('checkbox'))
    await user.click(screen.getByRole('button', { name: 'Save as PDF' }))
    expect(print).toHaveBeenCalledTimes(1)
    expect(
      screen.getByRole('link', { name: 'Open official application' }).getAttribute('href'),
    ).toBe('https://apply.paauksociety.org/')
    await user.click(screen.getByRole('button', { name: 'Edit: Personal details' }))
    expect((screen.getByLabelText(/^Full name/) as HTMLInputElement).value).toBe(
      'Example Applicant',
    )
    await user.clear(screen.getByLabelText(/^Full name/))
    await user.click(screen.getByRole('button', { name: 'Review application' }))
    expect(screen.getByRole('heading', { level: 2, name: 'Personal details' })).toBeTruthy()
    expect(screen.getByText('Please complete this field.')).toBeTruthy()
  }, 15000)
})
