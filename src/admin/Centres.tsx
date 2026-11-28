import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Building2, Mail, MapPin, Pencil, Plus, Search } from 'lucide-react'
import { Modal } from '../ui/Modal'
import { useAdmin } from './context'
import { useAdminText } from './copy'
import { can, occupancy } from './domain'
import type { Centre, CentreInput } from './domain'
import {
  EmptyState,
  Field,
  FormActions,
  FormError,
  PageHeading,
  StatusBadge,
  useSave,
} from './components'

function CentreForm({ current, onClose }: { current?: Centre; onClose: () => void }) {
  const { repository } = useAdmin()
  const a = useAdminText()
  const state = useSave(onClose)
  const [input, setInput] = useState<CentreInput>(
    current
      ? {
          code: current.code,
          name: current.name,
          location: current.location,
          country: current.country,
          capacity: current.capacity,
          status: current.status,
          email: current.email,
          phone: current.phone,
          description: current.description,
        }
      : {
          code: '',
          name: '',
          location: '',
          country: '',
          capacity: 30,
          status: 'active',
          email: '',
          phone: '',
          description: '',
        },
  )
  const change = (key: keyof CentreInput, value: string | number) =>
    setInput((previous) => ({ ...previous, [key]: value }))
  return (
    <Modal
      title={a(current ? 'Edit centre' : 'Add centre')}
      closeLabel={a('Close')}
      onClose={state.close}
    >
      <form
        className="admin-form"
        onSubmit={(event) => {
          event.preventDefault()
          void state.save(() => repository.saveCentre(input, current))
        }}
      >
        <p className="admin-form-intro">
          {a(
            'Keep admissions, contact information and available capacity up to date.',
            'လျှောက်လွှာလက်ခံမှု၊ ဆက်သွယ်ရန်နှင့် နေထိုင်နိုင်ဦးရေတို့ကို မှန်ကန်အောင် ထိန်းသိမ်းပါ။',
          )}
        </p>
        <div className="admin-form-grid">
          <Field label={a('Centre name')} full>
            <input
              required
              minLength={2}
              maxLength={150}
              value={input.name}
              onChange={(event) => change('name', event.target.value)}
            />
          </Field>
          <Field label={a('Centre code')} hint="A–Z, 0–9 · 2–12">
            <input
              required
              pattern="[A-Z0-9-]{2,12}"
              maxLength={12}
              value={input.code}
              onChange={(event) => change('code', event.target.value.toUpperCase())}
            />
          </Field>
          <Field label={a('Status')}>
            <select value={input.status} onChange={(event) => change('status', event.target.value)}>
              <option value="active">{a('Active')}</option>
              <option value="paused">{a('Paused')}</option>
            </select>
          </Field>
          <Field label={a('Location')}>
            <input
              required
              minLength={2}
              maxLength={200}
              value={input.location}
              onChange={(event) => change('location', event.target.value)}
            />
          </Field>
          <Field label={a('Country')}>
            <input
              required
              minLength={2}
              maxLength={80}
              value={input.country}
              onChange={(event) => change('country', event.target.value)}
            />
          </Field>
          <Field
            label={a('Capacity')}
            hint={a('Maximum simultaneous confirmed stays.', 'တစ်ချိန်တည်း နေထိုင်နိုင်သည့် အများဆုံးဦးရေ။')}
            full
          >
            <input
              type="number"
              min={1}
              max={10000}
              step={1}
              required
              value={input.capacity}
              onChange={(event) => change('capacity', Number(event.target.value))}
            />
          </Field>
          <Field label={a('Email address')}>
            <input
              type="email"
              maxLength={254}
              value={input.email}
              onChange={(event) => change('email', event.target.value)}
            />
          </Field>
          <Field label={a('Phone number')}>
            <input
              type="tel"
              maxLength={40}
              value={input.phone}
              onChange={(event) => change('phone', event.target.value)}
            />
          </Field>
          <Field label={a('Description')} full>
            <textarea
              maxLength={2000}
              rows={3}
              value={input.description}
              onChange={(event) => change('description', event.target.value)}
            />
          </Field>
        </div>
        <p className="admin-help">
          {a(
            'Pausing admissions keeps existing applications and confirmed stays intact.',
            'လျှောက်လွှာအသစ်လက်ခံမှုကို ရပ်နားသော်လည်း ရှိပြီးသားလျှောက်လွှာနှင့် နေထိုင်မှုများကို ဆက်ထိန်းထားမည်။',
          )}
        </p>
        <FormError message={state.error} />
        <FormActions onClose={state.close} busy={state.busy} />
      </form>
    </Modal>
  )
}
export function Centres({ base }: { base: string }) {
  const { data, profile, scope, setScope } = useAdmin()
  const a = useAdminText()
  const [params] = useSearchParams()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [edit, setEdit] = useState<Centre | 'new' | null>(null)
  const centres = data.centres.filter(
    (item) =>
      (scope === 'all' || item.id === scope) &&
      (!params.get('centre') || item.id === params.get('centre')) &&
      (filter === 'all' || item.status === filter) &&
      `${item.name} ${item.location} ${item.country} ${item.code}`
        .toLocaleLowerCase()
        .includes(query.toLocaleLowerCase()),
  )
  return (
    <>
      <PageHeading
        eyebrow={a('ONE SOCIETY, MANY PLACES OF PRACTICE', 'ရိပ်သာများအတွက် တစ်နေရာတည်းမှ စီမံခြင်း')}
        title={a('Meditation centres')}
        description={a(
          'Care for each centre, from admissions to daily capacity.',
          'ရိပ်သာတစ်ခုစီ၏ လက်ခံမှုနှင့် နေထိုင်နိုင်ဦးရေကို စီမံပါ။',
        )}
      >
        {can(profile, 'centres.create') && (
          <button className="button button-primary" onClick={() => setEdit('new')}>
            <Plus size={18} />
            {a('Add centre')}
          </button>
        )}
      </PageHeading>
      <div className="admin-centre-filters">
        <label className="admin-search">
          <Search size={18} />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={a('Search centres…')}
            placeholder={a('Search centres…')}
          />
        </label>
        <div className="admin-segmented">
          {[
            ['all', 'All centres'],
            ['active', 'Active'],
            ['paused', 'Paused'],
          ].map(([value, label]) => (
            <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>
              {a(label)}
            </button>
          ))}
        </div>
      </div>
      <div className="admin-centre-grid">
        {centres.map((centre) => {
          const count = occupancy(data.applications, centre.id)
          const pending = data.applications.filter(
            (item) =>
              item.centre_id === centre.id && ['submitted', 'reviewing'].includes(item.status),
          ).length
          return (
            <article className="admin-centre-card" key={centre.id}>
              <div className="admin-centre-card-top">
                <span className="admin-centre-symbol">
                  <Building2 size={24} />
                </span>
                <StatusBadge status={centre.status} />
              </div>
              <span className="admin-overline">{centre.code}</span>
              <h2>{centre.name}</h2>
              <p className="admin-centre-location">
                <MapPin size={15} />
                {centre.location}, {centre.country}
              </p>
              <div className="admin-centre-count">
                <div>
                  <strong>
                    {count}
                    <small> / {centre.capacity}</small>
                  </strong>
                  <span>{a('Confirmed stays today', 'ယနေ့ အတည်ပြု နေထိုင်သူ')}</span>
                </div>
                <span className="admin-capacity-percent">
                  {Math.round((count / centre.capacity) * 100)}%
                </span>
              </div>
              <progress
                value={count}
                max={centre.capacity}
                aria-label={`${centre.name} ${a('Centre occupancy')}`}
              />
              <div className="admin-centre-meta">
                <span>{a('Awaiting review')}</span>
                <strong>{pending}</strong>
              </div>
              {centre.email && (
                <a className="admin-centre-email" href={`mailto:${centre.email}`}>
                  <Mail size={15} />
                  {centre.email}
                </a>
              )}
              <div className="admin-centre-card-actions">
                <Link
                  className="button button-outline"
                  to={`${base}/applications`}
                  onClick={() => setScope(centre.id)}
                >
                  {a('Applications')}
                </Link>
                {can(profile, 'centres.update', centre.id) && (
                  <button
                    className="admin-icon-button"
                    aria-label={`${a('Edit centre')} ${centre.name}`}
                    onClick={() => setEdit(centre)}
                  >
                    <Pencil size={18} />
                  </button>
                )}
              </div>
            </article>
          )
        })}
      </div>
      {!centres.length && (
        <div className="admin-panel">
          <EmptyState
            title={a('No centres yet')}
            description={a(
              'Add a centre or adjust your search and centre selection.',
              'ရိပ်သာ ထည့်ရန် သို့မဟုတ် ရှာဖွေမှုနှင့် ရိပ်သာရွေးချယ်မှုကို ပြောင်းပါ။',
            )}
          />
        </div>
      )}
      {edit && (
        <CentreForm current={edit === 'new' ? undefined : edit} onClose={() => setEdit(null)} />
      )}
    </>
  )
}
