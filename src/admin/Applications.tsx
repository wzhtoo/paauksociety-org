import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router'
import { Download, FilePlus2, Search, Mail, Phone, CalendarDays, ShieldCheck } from 'lucide-react'
import { useLanguage } from '../i18n'
import { Modal } from '../ui/Modal'
import { useApplicationText } from '../application/copy'
import {
  identityFields,
  stayFields,
  contactFields,
  emergencyFields,
  ordinationFields,
  healthField,
} from '../application/schema'
import { useAdmin } from './context'
import { useAdminText } from './copy'
import {
  can,
  dateLabel,
  exportApplications,
  nextStatuses,
  nights,
  statuses,
  validateIntake,
} from './domain'
import type { Application, ApplicationStatus, NewApplication } from './domain'
import {
  ApplicationTable,
  Avatar,
  EmptyState,
  Field,
  FormActions,
  FormError,
  PageHeading,
  Pagination,
  StatusBadge,
  useSave,
} from './components'

function IntakeForm({ onClose }: { onClose: () => void }) {
  const { data, repository, profile, scope } = useAdmin()
  const a = useAdminText()
  const state = useSave(onClose)
  const centres = data.centres.filter(
    (item) => item.status === 'active' && can(profile, 'applications.update', item.id),
  )
  const [form, setForm] = useState<NewApplication>({
    full_name: '',
    email: '',
    phone: '',
    country: '',
    practitioner: 'lay',
    centre_id: centres.find((item) => item.id === scope)?.id ?? centres[0]?.id ?? '',
    arrival: '',
    departure: '',
  })
  const change = (key: keyof NewApplication, value: string) =>
    setForm((previous) => ({ ...previous, [key]: value }))
  return (
    <Modal title={a('New application')} closeLabel={a('Close')} onClose={state.close}>
      <form
        className="admin-form"
        onSubmit={(event) => {
          event.preventDefault()
          const error = validateIntake(form)
          if (error) {
            state.setError(a(error))
            return
          }
          void state.save(() => repository.createApplication(form))
        }}
      >
        <p className="admin-form-intro">
          {a(
            'Record an application received by your centre. The applicant is not emailed automatically.',
            'ရိပ်သာက လက်ခံရရှိသော လျှောက်လွှာကို မှတ်တမ်းတင်ရန်ဖြစ်သည်။ လျှောက်ထားသူထံ အီးမေးလ် အလိုအလျောက် မပို့ပါ။',
          )}
        </p>
        <div className="admin-form-grid">
          <Field label={a('Full name')} full>
            <input
              required
              minLength={2}
              maxLength={150}
              autoComplete="off"
              value={form.full_name}
              onChange={(event) => change('full_name', event.target.value)}
            />
          </Field>
          <Field label={a('Email address')}>
            <input
              type="email"
              required
              maxLength={254}
              value={form.email}
              onChange={(event) => change('email', event.target.value)}
            />
          </Field>
          <Field label={a('Phone number')}>
            <input
              type="tel"
              required
              maxLength={25}
              value={form.phone}
              onChange={(event) => change('phone', event.target.value)}
            />
          </Field>
          <Field label={a('Country')}>
            <input
              required
              minLength={2}
              maxLength={80}
              value={form.country}
              onChange={(event) => change('country', event.target.value)}
            />
          </Field>
          <Field label={a('Practitioner')}>
            <select
              value={form.practitioner}
              onChange={(event) => change('practitioner', event.target.value)}
            >
              {[
                ['lay', 'Lay practitioner'],
                ['monk', 'Monk'],
                ['novice', 'Novice'],
                ['nun', 'Nun'],
              ].map(([value, label]) => (
                <option key={value} value={value}>
                  {a(label)}
                </option>
              ))}
            </select>
          </Field>
          <Field label={a('Centre')} full>
            <select
              required
              value={form.centre_id}
              onChange={(event) => change('centre_id', event.target.value)}
            >
              {!centres.length && <option value="">{a('No centres yet')}</option>}
              {centres.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label={a('Arrival date')}>
            <input
              type="date"
              required
              value={form.arrival}
              onChange={(event) => change('arrival', event.target.value)}
            />
          </Field>
          <Field label={a('Departure date')}>
            <input
              type="date"
              required
              min={form.arrival || undefined}
              value={form.departure}
              onChange={(event) => change('departure', event.target.value)}
            />
          </Field>
        </div>
        <FormError message={state.error} />
        <FormActions onClose={state.close} busy={state.busy} />
      </form>
    </Modal>
  )
}

function ApplicationDetail({ item, onClose }: { item: Application; onClose: () => void }) {
  const { data, repository, profile } = useAdmin()
  const a = useAdminText()
  const at = useApplicationText()
  const { language } = useLanguage()
  const form = useSave(onClose)
  const [status, setStatus] = useState(item.status)
  const [centre, setCentre] = useState(item.centre_id)
  const [note, setNote] = useState('')
  const [tab, setTab] = useState<'details' | 'notes'>('details')
  const editable = can(profile, 'applications.update', item.centre_id)
  const notes = data.notes
    .filter((note) => note.application_id === item.id)
    .sort((one, two) => one.created_at.localeCompare(two.created_at))
  const fields = [
    ...identityFields,
    ...stayFields,
    ...contactFields,
    ...emergencyFields,
    ...ordinationFields,
    healthField,
  ].filter((field) => !!item.details[field.key])
  return (
    <Modal title={a('Application details')} closeLabel={a('Close')} onClose={form.close} drawer>
      <div className="admin-application-profile">
        <Avatar name={item.full_name} />
        <div>
          <span className="admin-overline">{item.reference}</span>
          <h3>{item.full_name}</h3>
          <p>
            {item.country} ·{' '}
            {a(
              { lay: 'Lay practitioner', monk: 'Monk', novice: 'Novice', nun: 'Nun' }[
                item.practitioner
              ],
            )}
          </p>
        </div>
        <StatusBadge status={item.status} />
      </div>
      <div className="admin-detail-tabs">
        <button type="button" aria-pressed={tab === 'details'} onClick={() => setTab('details')}>
          {a('Application details')}
        </button>
        <button type="button" aria-pressed={tab === 'notes'} onClick={() => setTab('notes')}>
          {a('Notes')} <span>{notes.length}</span>
        </button>
      </div>
      <form
        className="admin-form admin-detail-form"
        onSubmit={(event) => {
          event.preventDefault()
          void form.save(() =>
            repository.updateApplication({
              id: item.id,
              expected_revision: item.revision,
              status,
              centre_id: centre,
              note,
            }),
          )
        }}
      >
        {tab === 'details' ? (
          <>
            <div className="admin-stay-summary">
              <CalendarDays size={21} />
              <div>
                <strong>
                  {dateLabel(item.arrival, language, true)} –{' '}
                  {dateLabel(item.departure, language, true)}
                </strong>
                <span>
                  {nights(item.arrival, item.departure)} {a('nights', 'ည')} ·{' '}
                  {data.centres.find((centre) => centre.id === item.centre_id)?.name}
                </span>
              </div>
            </div>
            <section className="admin-detail-section">
              <h4>{a('Contact details')}</h4>
              <dl className="admin-contact-list">
                <div>
                  <dt>
                    <Mail size={16} />
                    {a('Email address')}
                  </dt>
                  <dd>
                    <a href={`mailto:${item.email}`}>{item.email}</a>
                  </dd>
                </div>
                <div>
                  <dt>
                    <Phone size={16} />
                    {a('Phone number')}
                  </dt>
                  <dd>
                    <a href={`tel:${item.phone.replace(/[^\d+]/g, '')}`}>{item.phone}</a>
                  </dd>
                </div>
              </dl>
            </section>
            {fields.length > 0 && (
              <section className="admin-detail-section">
                <h4>{a('Application details')}</h4>
                <dl className="admin-dossier">
                  {fields.map((field) => (
                    <div key={field.key}>
                      <dt>{at(field.label)}</dt>
                      <dd>
                        {field.options?.find((option) => option.value === item.details[field.key])
                          ? at(
                              field.options.find(
                                (option) => option.value === item.details[field.key],
                              )!.label,
                            )
                          : item.details[field.key]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
            <section className="admin-detail-section">
              <h4>{a('Review decision', 'စစ်ဆေးဆုံးဖြတ်ချက်')}</h4>
              <div className="admin-form-grid">
                <Field label={a('Status')}>
                  <select
                    value={status}
                    disabled={!editable}
                    onChange={(event) => setStatus(event.target.value as ApplicationStatus)}
                  >
                    {[item.status, ...nextStatuses(item.status)].map((status) => (
                      <option key={status} value={status}>
                        {a(statuses[status].label)}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label={a('Centre')}>
                  <select
                    value={centre}
                    disabled={!editable || ['arrived', 'completed'].includes(item.status)}
                    onChange={(event) => setCentre(event.target.value)}
                  >
                    {data.centres
                      .filter(
                        (centre) =>
                          can(profile, 'applications.update', centre.id) ||
                          centre.id === item.centre_id,
                      )
                      .map((centre) => (
                        <option key={centre.id} value={centre.id}>
                          {centre.name}
                        </option>
                      ))}
                  </select>
                </Field>
              </div>
              <p className="admin-help">
                <ShieldCheck size={14} />
                {a(
                  'Decisions are recorded in the activity log. No email is sent automatically.',
                  'ဆုံးဖြတ်ချက်ကို လုပ်ဆောင်မှုမှတ်တမ်းတွင် သိမ်းမည်။ အီးမေးလ် အလိုအလျောက် မပို့ပါ။',
                )}
              </p>
            </section>
          </>
        ) : (
          <section className="admin-notes-list">
            {notes.length ? (
              notes.map((note) => (
                <article key={note.id}>
                  <div>
                    <Avatar name={note.author_name} small />
                    <strong>{note.author_name}</strong>
                    <span>{dateLabel(note.created_at, language, true)}</span>
                  </div>
                  <p>{note.body}</p>
                </article>
              ))
            ) : (
              <p>
                {a(
                  'No notes yet. Add a handover note below.',
                  'မှတ်ချက် မရှိသေးပါ။ အောက်တွင် မှတ်ချက်ထည့်နိုင်သည်။',
                )}
              </p>
            )}
          </section>
        )}
        {editable && (
          <Field
            label={a('Internal note')}
            hint={a(
              'Visible to authorized staff only. Required when declining or cancelling.',
              'ခွင့်ပြုထားသော ဝန်ထမ်းများသာ မြင်နိုင်သည်။ ငြင်းပယ်/ပယ်ဖျက်လျှင် အကြောင်းပြချက် ရေးရန်လိုသည်။',
            )}
            full
          >
            <textarea
              rows={3}
              maxLength={2000}
              minLength={
                status !== item.status && ['declined', 'cancelled'].includes(status) ? 3 : undefined
              }
              required={status !== item.status && ['declined', 'cancelled'].includes(status)}
              value={note}
              disabled={!editable}
              onChange={(event) => setNote(event.target.value)}
            />
          </Field>
        )}
        <FormError message={form.error} />
        {editable ? (
          <FormActions onClose={form.close} busy={form.busy} />
        ) : (
          <button type="button" className="button button-outline" onClick={onClose}>
            {a('Close')}
          </button>
        )}
      </form>
    </Modal>
  )
}

export function Applications({ base }: { base: string }) {
  const { data, profile, scope } = useAdmin()
  const a = useAdminText()
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const [intake, setIntake] = useState(false)
  const query = params.get('q') ?? ''
  const status = params.get('status') ?? 'all'
  const order = params.get('sort') ?? 'newest'
  const pageSize = 8
  const filtered = data.applications
    .filter(
      (item) =>
        (scope === 'all' || item.centre_id === scope) &&
        (status === 'all' || item.status === status) &&
        `${item.full_name} ${item.reference} ${item.email} ${item.country}`
          .toLocaleLowerCase()
          .includes(query.toLocaleLowerCase()),
    )
    .sort((one, two) =>
      order === 'arrival'
        ? one.arrival.localeCompare(two.arrival)
        : order === 'name'
          ? one.full_name.localeCompare(two.full_name)
          : two.submitted_at.localeCompare(one.submitted_at),
    )
  const page = Math.min(
    Math.max(1, Math.floor(Number(params.get('page'))) || 1),
    Math.max(1, Math.ceil(filtered.length / pageSize)),
  )
  const change = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    next.set(key, value)
    if (key !== 'page') next.delete('page')
    setParams(next, { replace: true })
  }
  const close = () => navigate(`${base}/applications${location.search}`)
  const selected = data.applications.find((item) => item.id === id)
  function download() {
    const url = URL.createObjectURL(
      new Blob([exportApplications(filtered, data.centres)], { type: 'text/csv;charset=utf-8;' }),
    )
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `pa-auk-applications-${new Date().toISOString().slice(0, 10)}.csv`
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return (
    <>
      <PageHeading
        eyebrow={a('A WELCOME, WELL PREPARED', 'ကြိုတင်ပြင်ဆင်ထားသော ကြိုဆိုမှု')}
        title={a('Applications')}
        description={a(
          'Review each journey with care. Keep every decision in one place.',
          'တရားအားထုတ်မည့် ခရီးစဉ်တစ်ခုစီကို ဂရုစိုက်စစ်ဆေးပြီး ဆုံးဖြတ်ချက်များကို တစ်နေရာတည်းတွင် စီမံပါ။',
        )}
      >
        <button className="button button-outline" onClick={download} disabled={!filtered.length}>
          <Download size={16} />
          {a('Export CSV')}
        </button>
        {data.centres.some((centre) => can(profile, 'applications.update', centre.id)) && (
          <button className="button button-primary" onClick={() => setIntake(true)}>
            <FilePlus2 size={17} />
            {a('New application')}
          </button>
        )}
      </PageHeading>
      <div className="admin-panel">
        <div className="admin-list-tabs">
          {[
            ['all', 'All applications'],
            ['submitted', 'New'],
            ['reviewing', 'In review'],
            ['approved', 'Approved'],
            ['waitlisted', 'Waitlisted'],
          ].map(([value, label]) => (
            <button
              key={value}
              aria-pressed={status === value}
              onClick={() => change('status', value)}
            >
              {a(label)}
              {value === 'submitted' && (
                <span>
                  {
                    data.applications.filter(
                      (item) =>
                        item.status === value && (scope === 'all' || item.centre_id === scope),
                    ).length
                  }
                </span>
              )}
            </button>
          ))}
        </div>
        <div className="admin-filter-bar">
          <label className="admin-search">
            <Search size={18} />
            <input
              type="search"
              value={query}
              onChange={(event) => change('q', event.target.value)}
              placeholder={a('Search applications…')}
              aria-label={a('Search applications…')}
            />
          </label>
          <label>
            <span className="sr-only">{a('Status')}</span>
            <select value={status} onChange={(event) => change('status', event.target.value)}>
              <option value="all">{a('All statuses')}</option>
              {Object.entries(statuses).map(([value, config]) => (
                <option value={value} key={value}>
                  {a(config.label)}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">{a('Sort applications', 'လျှောက်လွှာ စီရန်')}</span>
            <select value={order} onChange={(event) => change('sort', event.target.value)}>
              <option value="newest">{a('Newest first')}</option>
              <option value="arrival">{a('Arrival date first')}</option>
              <option value="name">{a('Name A–Z')}</option>
            </select>
          </label>
        </div>
        {filtered.length ? (
          <>
            <ApplicationTable
              items={filtered.slice((page - 1) * pageSize, page * pageSize)}
              base={base}
            />
            <Pagination
              page={page}
              pageSize={pageSize}
              total={filtered.length}
              onChange={(page) => change('page', String(page))}
            />
          </>
        ) : (
          <EmptyState
            title={a('No matching applications')}
            description={a(
              'Try another name, reference, status or centre.',
              'အမည်၊ လျှောက်လွှာနံပါတ်၊ အခြေအနေ သို့မဟုတ် ရိပ်သာ ပြောင်းရှာပါ။',
            )}
          >
            <button className="button button-outline" onClick={() => setParams({})}>
              {a('Clear filters')}
            </button>
          </EmptyState>
        )}
      </div>
      <p className="admin-page-note">
        {a(
          'Application decisions and internal notes are visible only to authorized staff.',
          'လျှောက်လွှာဆုံးဖြတ်ချက်နှင့် အတွင်းရေးမှတ်ချက်များကို ခွင့်ပြုထားသော ဝန်ထမ်းများသာ ကြည့်ရှုနိုင်သည်။',
        )}
      </p>
      {intake && <IntakeForm onClose={() => setIntake(false)} />}
      {id && selected && (
        <ApplicationDetail
          key={`${selected.id}-${selected.revision}`}
          item={selected}
          onClose={close}
        />
      )}
      {id && !selected && (
        <Modal title={a('Application details')} closeLabel={a('Close')} onClose={close}>
          <EmptyState
            title={a('Application unavailable', 'လျှောက်လွှာကို မရရှိနိုင်ပါ')}
            description={a(
              'It may have moved to a different centre or you may not have access.',
              'အခြားရိပ်သာသို့ ပြောင်းထားခြင်း သို့မဟုတ် ကြည့်ရှုခွင့်မရှိခြင်း ဖြစ်နိုင်သည်။',
            )}
          >
            <Link className="button button-outline" to={`${base}/applications`}>
              {a('Applications')}
            </Link>
          </EmptyState>
        </Modal>
      )}
    </>
  )
}
