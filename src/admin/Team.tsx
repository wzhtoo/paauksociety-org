import { useState } from 'react'
import { ShieldCheck, UserPlus } from 'lucide-react'
import { Modal } from '../ui/Modal'
import { DataTable } from '../ui/DataTable'
import { useAdmin } from './context'
import { useAdminText } from './copy'
import { can, roles } from './domain'
import type { Role, Staff, StaffInput } from './domain'
import {
  Avatar,
  EmptyState,
  Field,
  FormActions,
  FormError,
  PageHeading,
  StatusBadge,
  useSave,
} from './components'

function StaffForm({ current, onClose }: { current?: Staff; onClose: () => void }) {
  const { data, repository } = useAdmin()
  const a = useAdminText()
  const state = useSave(onClose)
  const [input, setInput] = useState<StaffInput>(
    current
      ? {
          full_name: current.full_name,
          email: current.email,
          role: current.role,
          centre_ids: current.centre_ids,
          active: current.active,
        }
      : { full_name: '', email: '', role: 'reviewer', centre_ids: [], active: true },
  )
  return (
    <Modal
      title={a(current ? 'Edit access' : 'Add staff access')}
      closeLabel={a('Close')}
      onClose={state.close}
    >
      <form
        className="admin-form"
        onSubmit={(event) => {
          event.preventDefault()
          void state.save(() => repository.saveStaff(input, current))
        }}
      >
        <p className="admin-form-intro">
          {a(
            'Use an existing staff account. Grant access only to the centres this person supports.',
            'ရှိပြီးသား ဝန်ထမ်းအကောင့်ကို အသုံးပြုပါ။ တာဝန်ယူသည့် ရိပ်သာများအတွက်သာ ခွင့်ပြုချက်ပေးပါ။',
          )}
        </p>
        <div className="admin-form-grid">
          <Field label={a('Full name')} full>
            <input
              required
              minLength={2}
              maxLength={100}
              value={input.full_name}
              onChange={(event) => setInput({ ...input, full_name: event.target.value })}
            />
          </Field>
          <Field label={a('Email address')} full>
            <input
              type="email"
              required
              disabled={!!current}
              value={input.email}
              onChange={(event) => setInput({ ...input, email: event.target.value })}
            />
          </Field>
          <Field label={a('Role')}>
            <select
              value={input.role}
              onChange={(event) => setInput({ ...input, role: event.target.value as Role })}
            >
              {Object.entries(roles).map(([value, label]) => (
                <option key={value} value={value}>
                  {a(label)}
                </option>
              ))}
            </select>
          </Field>
          <Field label={a('Status')}>
            <select
              value={String(input.active)}
              onChange={(event) => setInput({ ...input, active: event.target.value === 'true' })}
            >
              <option value="true">{a('Active')}</option>
              <option value="false">{a('Suspended')}</option>
            </select>
          </Field>
        </div>
        <fieldset className="admin-centre-assignment">
          <legend>{a('Assigned centres')}</legend>
          {input.role === 'administrator' ? (
            <p>
              {a(
                'Administrators can manage every centre and staff access.',
                'စီမံခန့်ခွဲသူသည် ရိပ်သာအားလုံးနှင့် ဝန်ထမ်းခွင့်ပြုချက်ကို စီမံနိုင်သည်။',
              )}
            </p>
          ) : (
            data.centres.map((centre) => (
              <label key={centre.id}>
                <input
                  type="checkbox"
                  checked={input.centre_ids.includes(centre.id)}
                  onChange={(event) =>
                    setInput({
                      ...input,
                      centre_ids: event.target.checked
                        ? [...input.centre_ids, centre.id]
                        : input.centre_ids.filter((id) => id !== centre.id),
                    })
                  }
                />
                <span>
                  {centre.name}
                  <small>
                    {centre.code} · {centre.country}
                  </small>
                </span>
              </label>
            ))
          )}
        </fieldset>
        <FormError message={state.error} />
        <FormActions onClose={state.close} busy={state.busy} />
      </form>
    </Modal>
  )
}
export function Team() {
  const { data, profile } = useAdmin()
  const a = useAdminText()
  const [edit, setEdit] = useState<Staff | 'new' | null>(null)
  if (!can(profile, 'team.read'))
    return (
      <EmptyState
        title={a('Access restricted', 'ကြည့်ရှုခွင့် မရှိပါ')}
        description={a(
          'Only administrators can manage team access.',
          'စီမံခန့်ခွဲသူများသာ ဝန်ထမ်းခွင့်ပြုချက်ကို စီမံနိုင်သည်။',
        )}
      />
    )
  return (
    <>
      <PageHeading
        eyebrow={a('THE PEOPLE BEHIND THE PRACTICE', 'ဝန်ဆောင်မှုပေးသူများကို စီမံခြင်း')}
        title={a('Team & access')}
        description={a(
          'Give each person the right access, in the right centres.',
          'ဝန်ထမ်းတစ်ဦးစီကို သက်ဆိုင်ရာ ရိပ်သာအတွက် သင့်လျော်သည့် ခွင့်ပြုချက် ပေးပါ။',
        )}
      >
        <button className="button button-primary" onClick={() => setEdit('new')}>
          <UserPlus size={17} />
          {a('Add staff access')}
        </button>
      </PageHeading>
      <div className="admin-panel">
        <DataTable
          label={a('Team & access')}
          items={data.staff}
          rowKey={(staff) => staff.user_id}
          columns={[
            {
              key: 'person',
              label: a('Full name'),
              primary: true,
              render: (staff) => (
                <div className="admin-person">
                  <Avatar name={staff.full_name} small />
                  <div>
                    <strong className="data-cell-title">{staff.full_name}</strong>
                    <span>{staff.email}</span>
                  </div>
                </div>
              ),
            },
            {
              key: 'role',
              label: a('Role'),
              render: (staff) => (
                <span className="admin-role">
                  <ShieldCheck size={15} />
                  {a(roles[staff.role])}
                </span>
              ),
            },
            {
              key: 'centres',
              label: a('Assigned centres'),
              render: (staff) =>
                staff.role === 'administrator'
                  ? a('All centres')
                  : data.centres
                      .filter((centre) => staff.centre_ids.includes(centre.id))
                      .map((centre) => centre.name)
                      .join(', '),
            },
            {
              key: 'status',
              label: a('Status'),
              render: (staff) => <StatusBadge status={staff.active ? 'active' : 'suspended'} />,
            },
            {
              key: 'access',
              label: a('Manage access'),
              action: true,
              render: (staff) =>
                staff.user_id === profile.user_id ? (
                  <span className="admin-muted">{a('You', 'သင်')}</span>
                ) : (
                  <button className="admin-text-link" onClick={() => setEdit(staff)}>
                    {a('Edit access')}
                  </button>
                ),
            },
          ]}
        />
      </div>
      <div className="admin-permission-cards">
        {Object.entries(roles).map(([role, label]) => (
          <article key={role}>
            <ShieldCheck size={22} />
            <h2>{a(label)}</h2>
            <p>
              {role === 'administrator'
                ? a(
                    'All centres, applications, team permissions and activity.',
                    'ရိပ်သာအားလုံး၊ လျှောက်လွှာ၊ ဝန်ထမ်းခွင့်ပြုချက်နှင့် မှတ်တမ်း။',
                  )
                : role === 'centre_manager'
                  ? a(
                      'Applications, centre settings and activity for assigned centres.',
                      'တာဝန်ယူရိပ်သာများ၏ လျှောက်လွှာ၊ ရိပ်သာအချက်အလက်နှင့် မှတ်တမ်း။',
                    )
                  : a(
                      'Application review and activity for assigned centres.',
                      'တာဝန်ယူရိပ်သာများ၏ လျှောက်လွှာစစ်ဆေးမှုနှင့် မှတ်တမ်း။',
                    )}
            </p>
          </article>
        ))}
      </div>
      {edit && (
        <StaffForm current={edit === 'new' ? undefined : edit} onClose={() => setEdit(null)} />
      )}
    </>
  )
}
