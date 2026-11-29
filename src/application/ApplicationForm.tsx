import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  ExternalLink,
  LockKeyhole,
  Mail,
  Printer,
  Upload,
  UserRound,
} from 'lucide-react'
import { contact, sectionHref } from '../content'
import { Eyebrow } from '../components'
import { useLanguage } from '../i18n'
import { createRegionFormatter } from '../lib/browser'
import { useApplicationText } from './copy'
import {
  countries,
  emptyApplication,
  fieldsForStep,
  isOrdained,
  stepDescriptions,
  stepTitles,
  todayInMyanmar,
  validateStep,
} from './schema'
import type { ApplicationData, Field, FieldErrors, FieldKey, Photo } from './schema'

function ApplicationField({
  field,
  value,
  error,
  data,
  onChange,
}: {
  field: Field
  value: string
  error?: string
  data: ApplicationData
  onChange: (key: FieldKey, value: string) => void
}) {
  const at = useApplicationText()
  const { language } = useLanguage()
  const countryOptions = useMemo(
    () => (field.type === 'country' ? countries(language) : []),
    [field.type, language],
  )
  const id = `application-${field.key}`
  const hint = field.hint ? at(field.hint) : undefined
  const describedBy =
    [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined
  const label = (
    <>
      {at(field.label)}
      {field.required ? (
        <span className="required-mark" aria-hidden="true">
          {' '}
          *
        </span>
      ) : (
        <span className="field-optional">{at('Optional')}</span>
      )}
    </>
  )
  const shared = {
    id,
    name: field.key,
    value,
    required: field.required,
    'aria-invalid': Boolean(error),
    'aria-describedby': describedBy,
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) => onChange(field.key, event.target.value),
  }
  return (
    <div
      className={`application-field ${field.full ? 'field-wide' : ''} ${error ? 'field-has-error' : ''}`}
    >
      {field.type === 'radio' ? (
        <fieldset id={id} aria-describedby={describedBy} aria-invalid={Boolean(error)}>
          <legend>{label}</legend>
          <div className="radio-options">
            {field.options?.map((option) => (
              <label
                key={option.value}
                className={value === option.value ? 'is-selected' : undefined}
              >
                <input
                  type="radio"
                  name={field.key}
                  value={option.value}
                  checked={value === option.value}
                  required={field.required}
                  onChange={() => onChange(field.key, option.value)}
                />
                <span>{at(option.label)}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <>
          <label htmlFor={id}>{label}</label>
          {field.type === 'textarea' ? (
            <textarea
              {...shared}
              rows={3}
              maxLength={3000}
              autoComplete={field.autoComplete ?? 'off'}
            />
          ) : field.type === 'select' || field.type === 'country' ? (
            <div className="application-select">
              <select {...shared}>
                <option value="">{at('Choose an option')}</option>
                {field.type === 'country'
                  ? countryOptions.map((country) => (
                      <option key={country.code} value={country.code}>
                        {country.name}
                      </option>
                    ))
                  : field.options?.map((option) => (
                      <option key={option.value} value={option.value}>
                        {at(option.label)}
                      </option>
                    ))}
              </select>
              <ChevronDown size={17} aria-hidden="true" />
            </div>
          ) : (
            <input
              {...shared}
              type={field.type ?? 'text'}
              maxLength={field.type === 'date' || field.type === 'time' ? undefined : 250}
              autoComplete={field.autoComplete ?? 'off'}
              min={
                field.key === 'arrival'
                  ? todayInMyanmar()
                  : field.key === 'departure'
                    ? data.arrival || todayInMyanmar()
                    : field.type === 'date'
                      ? '1900-01-01'
                      : undefined
              }
              max={
                field.key === 'dateOfBirth' || field.key === 'ordinationDate'
                  ? todayInMyanmar()
                  : undefined
              }
            />
          )}
        </>
      )}
      {hint && (
        <p className="field-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="field-error" id={`${id}-error`}>
          <AlertCircle size={14} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

export function ApplicationForm() {
  const { language, t } = useLanguage()
  const at = useApplicationText()
  const [data, setData] = useState<ApplicationData>({ ...emptyApplication })
  const [step, setStep] = useState(0)
  const [visited, setVisited] = useState(0)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [photo, setPhoto] = useState<Photo | null>(null)
  const [photoBusy, setPhotoBusy] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const title = useRef<HTMLHeadingElement>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  const reader = useRef<FileReader | null>(null)
  const readId = useRef(0)

  useEffect(() => () => reader.current?.abort(), [])
  useEffect(() => {
    const first = Object.keys(errors)[0]
    if (first) {
      const element = document.getElementById(`application-${first}`)
      const focusable = element?.matches('fieldset')
        ? element.querySelector<HTMLInputElement>('input')
        : element
      focusable?.focus()
    }
  }, [errors])

  const update = (key: FieldKey, value: string) => {
    setData((previous) => ({ ...previous, [key]: value }))
    setConfirmed(false)
    setErrors((previous) => {
      const next = { ...previous }
      delete next[key]
      return next
    })
  }
  const moveTo = (target: number) => {
    if (target > step) {
      for (let i = 0; i < target; i++) {
        const invalid = validateStep(i, data, photo)
        if (Object.keys(invalid).length) {
          setStep(i)
          setErrors(invalid)
          return
        }
      }
    }
    setErrors({})
    setStep(target)
    setVisited((previous) => Math.max(previous, target))
    window.setTimeout(() => {
      title.current?.focus({ preventScroll: true })
      title.current?.scrollIntoView?.({ block: 'start' })
    }, 0)
  }
  const next = () => moveTo(Math.min(step + 1, stepTitles.length - 1))
  const choosePhoto = (file: File | undefined) => {
    if (!file) return
    reader.current?.abort()
    const current = ++readId.current
    setPhotoBusy(false)
    setPhoto(null)
    setConfirmed(false)
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setErrors((previous) => ({ ...previous, photo: 'Please choose a JPG, PNG or WebP image.' }))
      return
    }
    if (file.size === 0) {
      setErrors((previous) => ({
        ...previous,
        photo: 'This image could not be read. Please try another.',
      }))
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((previous) => ({ ...previous, photo: 'Please choose an image smaller than 5 MB.' }))
      return
    }
    setPhotoBusy(true)
    const pending = new FileReader()
    reader.current = pending
    pending.onload = () => {
      if (current !== readId.current) return
      setPhoto({ name: file.name, type: file.type, dataUrl: String(pending.result) })
      setPhotoBusy(false)
      setErrors((previous) => {
        const nextErrors = { ...previous }
        delete nextErrors.photo
        return nextErrors
      })
    }
    pending.onerror = () => {
      if (current !== readId.current) return
      setPhotoBusy(false)
      setErrors((previous) => ({
        ...previous,
        photo: 'This image could not be read. Please try another.',
      }))
    }
    pending.readAsDataURL(file)
  }
  const removePhoto = () => {
    ++readId.current
    reader.current?.abort()
    setPhoto(null)
    setPhotoBusy(false)
    setConfirmed(false)
    if (fileInput.current) fileInput.current.value = ''
  }
  const savePdf = () => {
    for (let i = 0; i < 5; i++) {
      const invalid = validateStep(i, data, photo)
      if (Object.keys(invalid).length) {
        setStep(i)
        setErrors(invalid)
        return
      }
    }
    if (!confirmed) {
      setErrors({ agreement: 'Please confirm before saving.' })
      return
    }
    setErrors({})
    window.print()
  }
  const displayValue = (field: Field) => {
    const value = data[field.key]
    if (!value.trim()) return at('Not provided')
    if (field.options) return at(field.options.find((option) => option.value === value)!.label)
    if (field.type === 'country') return createRegionFormatter(language)(value)
    if (field.type === 'date')
      return new Intl.DateTimeFormat(language, {
        timeZone: 'UTC',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(new Date(`${value}T00:00:00Z`))
    return value
  }
  const stepLabel = at('Step {current} of {total}')
    .replace('{current}', String(step + 1))
    .replace('{total}', String(stepTitles.length))

  return (
    <div className="application-page">
      <section className="application-intro container">
        <div>
          <Eyebrow>{t('MEDITATION APPLICATION', 'တရားအားထုတ်ရန် လျှောက်ထားခြင်း')}</Eyebrow>
          <h1>{t('Begin with intention.', 'ရည်ရွယ်ချက်ဖြင့် အစပြုပါ။')}</h1>
          <p>{at('Complete your application, one step at a time.')}</p>
        </div>
        <span className="application-status">
          <ClipboardList size={17} aria-hidden="true" />
          {at('Application worksheet')}
        </span>
      </section>
      <div className="container application-workspace">
        <aside className="application-sidebar no-print">
          <div className="application-progress-heading">
            <span className="small-label">{at('Your application')}</span>
            <span>{stepLabel}</span>
          </div>
          <progress value={step} max={5} aria-label={at('Application progress')} />
          <nav className="application-stepper" aria-label={at('Application progress')}>
            <ol>
              {stepTitles.map((label, index) => (
                <li key={label}>
                  <button
                    type="button"
                    disabled={index > visited}
                    aria-label={at(label)}
                    aria-current={index === step ? 'step' : undefined}
                    onClick={() => moveTo(index)}
                  >
                    <span className="step-marker">
                      {index < step ? <Check size={16} aria-hidden="true" /> : index + 1}
                    </span>
                    <span>{at(label)}</span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
          <div className="application-help">
            <Mail size={21} strokeWidth={1.4} aria-hidden="true" />
            <h3>{at('Need a hand?')}</h3>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <Link to={sectionHref('contact')}>{t('Contact the centre', 'ရိပ်သာကို ဆက်သွယ်ရန်')}</Link>
          </div>
        </aside>

        <div className="application-main">
          <div className="application-privacy no-print">
            <LockKeyhole size={16} aria-hidden="true" />
            <span>{at('Your details stay in this tab until you leave or reload.')}</span>
          </div>
          <form
            className="application-card"
            noValidate
            onSubmit={(event) => {
              event.preventDefault()
              if (step < 5) next()
            }}
          >
            <header className="application-card-header">
              <div>
                <span className="small-label">{stepLabel}</span>
                <h2 ref={title} tabIndex={-1}>
                  {at(stepTitles[step])}
                </h2>
                <p>{at(stepDescriptions[step])}</p>
              </div>
              <span className="application-status status-subtle">{at('Not submitted')}</span>
            </header>
            <div className="application-card-body">
              {Object.keys(errors).length > 0 && (
                <div className="application-error-summary no-print" role="alert">
                  <AlertCircle size={18} aria-hidden="true" />
                  {at('Please review the highlighted fields.')}
                </div>
              )}
              {step === 0 && (
                <div className="application-centre">
                  <span className="small-label">{at('Meditation centre')}</span>
                  <strong>Pa-Auk Tawya Meditation Centre</strong>
                  <span>Pyin Oo Lwin, Myanmar</span>
                </div>
              )}
              {step < 5 && (
                <>
                  <p className="required-note">{at('Required fields are marked *.')}</p>
                  <div className="application-fields">
                    {fieldsForStep(step, data).map((field) => (
                      <ApplicationField
                        key={field.key}
                        field={field}
                        value={data[field.key]}
                        error={errors[field.key] ? at(errors[field.key]!) : undefined}
                        data={data}
                        onChange={update}
                      />
                    ))}
                  </div>
                </>
              )}
              {step === 4 && (
                <>
                  {isOrdained(data) && <div className="form-section-divider" />}
                  <div className="photo-section">
                    <div>
                      <h3>
                        {at('Personal photo')} <span className="required-mark">*</span>
                      </h3>
                      <p>
                        {at(
                          'Use a colour portrait taken within the last six months, with a plain light background and your full face visible.',
                        )}
                      </p>
                      <p className="field-hint">{at('JPG, PNG or WebP. Maximum 5 MB.')}</p>
                    </div>
                    <div className="photo-upload">
                      <div className={`photo-preview ${photo ? 'has-photo' : ''}`}>
                        {photo ? (
                          <img
                            src={photo.dataUrl}
                            alt={at('Personal photo')}
                            onError={() => {
                              removePhoto()
                              setErrors((previous) => ({
                                ...previous,
                                photo: 'This image could not be read. Please try another.',
                              }))
                            }}
                          />
                        ) : (
                          <UserRound size={43} strokeWidth={1.1} aria-hidden="true" />
                        )}
                      </div>
                      <label className="button button-outline photo-choose">
                        <Upload size={15} aria-hidden="true" />
                        {photo ? at('Replace photo') : at('Choose photo')}
                        <input
                          ref={fileInput}
                          id="application-photo"
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          aria-label={at('Personal photo')}
                          aria-describedby={errors.photo ? 'application-photo-error' : undefined}
                          aria-invalid={Boolean(errors.photo)}
                          onChange={(event) => {
                            const file = event.target.files?.[0]
                            event.target.value = ''
                            choosePhoto(file)
                          }}
                        />
                      </label>
                      {photo && (
                        <>
                          <span className="photo-filename">{photo.name}</span>
                          <button className="photo-remove" type="button" onClick={removePhoto}>
                            {at('Remove photo')}
                          </button>
                        </>
                      )}
                      {errors.photo && (
                        <p id="application-photo-error" className="field-error">
                          {at(errors.photo)}
                        </p>
                      )}
                    </div>
                  </div>
                  {!isOrdained(data) && (
                    <p className="application-inline-note">
                      <CheckCircle2 size={17} aria-hidden="true" />
                      {at('No ordination details are needed for lay practitioners.')}
                    </p>
                  )}
                </>
              )}

              {step === 5 && (
                <>
                  <div className="review-print-heading">
                    <img src="/images/asoka-lions.png" alt="" />
                    <div>
                      <h2>{at('Prepared application')}</h2>
                      <p>International Pa-Auk Tawya Society · Pyin Oo Lwin</p>
                    </div>
                  </div>
                  <p className="review-notice">
                    <ClipboardList size={17} aria-hidden="true" />
                    {at('This application has not been submitted to the centre.')}
                  </p>
                  {Array.from({ length: 5 }, (_, index) => (
                    <section className="review-group" key={index}>
                      <div className="review-group-heading">
                        <h3>{at(stepTitles[index])}</h3>
                        <button
                          type="button"
                          className="review-edit no-print"
                          onClick={() => moveTo(index)}
                          aria-label={`${at('Edit')}: ${at(stepTitles[index])}`}
                        >
                          {at('Edit')}
                        </button>
                      </div>
                      <dl>
                        {fieldsForStep(index, data).map((field) => (
                          <div key={field.key} className={field.full ? 'field-wide' : ''}>
                            <dt>{at(field.label)}</dt>
                            <dd>{displayValue(field)}</dd>
                          </div>
                        ))}
                      </dl>
                      {index === 4 && photo && (
                        <div className="review-photo">
                          <img src={photo.dataUrl} alt={at('Personal photo')} />
                          <span>{photo.name}</span>
                        </div>
                      )}
                    </section>
                  ))}
                  <section className="application-guidelines">
                    <h3>{at('Centre guidelines')}</h3>
                    <ul>
                      {[
                        'Accommodation may occasionally be shared.',
                        'Food and lodging are supported by donors; personal expenses remain your responsibility.',
                        'Follow the centre’s meditation method and rules during your stay.',
                      ].map((guideline) => (
                        <li key={guideline}>
                          <Check size={15} aria-hidden="true" />
                          {at(guideline as Parameters<typeof at>[0])}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={contact.application}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link no-print"
                    >
                      {at('Read the full conditions in the official portal.')}
                    </a>
                    <label className="application-confirm no-print">
                      <input
                        id="application-agreement"
                        type="checkbox"
                        checked={confirmed}
                        onChange={(event) => {
                          setConfirmed(event.target.checked)
                          setErrors({})
                        }}
                        aria-describedby={
                          errors.agreement ? 'application-agreement-error' : undefined
                        }
                      />
                      <span>{at('I have checked my details and read the centre’s guidance.')}</span>
                    </label>
                    {errors.agreement && (
                      <p id="application-agreement-error" className="field-error no-print">
                        {at(errors.agreement)}
                      </p>
                    )}
                  </section>
                </>
              )}
            </div>
            <footer className="application-actions no-print">
              <button
                type="button"
                className="button button-outline"
                disabled={step === 0}
                onClick={() => moveTo(step - 1)}
              >
                {at('Back')}
              </button>
              {step < 5 ? (
                <button className="button button-primary" type="submit" disabled={photoBusy}>
                  {at('Continue')}
                </button>
              ) : (
                <button type="button" className="button button-primary" onClick={savePdf}>
                  <Printer size={16} aria-hidden="true" />
                  {at('Save as PDF')}
                </button>
              )}
            </footer>
          </form>
          {step === 5 && (
            <div className="application-submit-note no-print">
              <div>
                <h3>{at('Complete your submission in the centre’s official portal.')}</h3>
                <p>{at('Print or choose Save as PDF in your browser.')}</p>
              </div>
              <a
                href={contact.application}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-outline"
              >
                {t('Open official application', 'မူရင်းလျှောက်လွှာသို့ သွားမည်')}
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          )}
          <p className="application-bottom-note no-print">
            {at('Please confirm availability with the centre before travelling.')}
          </p>
        </div>
      </div>
    </div>
  )
}
