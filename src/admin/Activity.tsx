import { useState } from 'react'
import { Activity as ActivityIcon, Building2, FileText, Users } from 'lucide-react'
import { useLanguage } from '../i18n'
import { paginationRange } from '../ui/pagination'
import { useAdmin } from './context'
import { useAdminText } from './copy'
import { dateLabel } from './domain'
import { Avatar, EmptyState, PageHeading, Pagination } from './components'

export function Activity() {
  const { data, scope } = useAdmin()
  const a = useAdminText()
  const { language } = useLanguage()
  const [entity, setEntity] = useState('all')
  const [page, setPage] = useState(1)
  const pageSize = 12
  const items = data.activity
    .filter(
      (item) =>
        (entity === 'all' || item.entity === entity) &&
        (scope === 'all' || item.centre_id === scope),
    )
    .sort((one, two) => two.created_at.localeCompare(one.created_at))
  const { page: current, start, end } = paginationRange(page, pageSize, items.length)
  return (
    <>
      <PageHeading
        eyebrow={a('ACCOUNTABILITY, WITH CLARITY', 'ဆောင်ရွက်မှုတိုင်းကို မှတ်တမ်းတင်ခြင်း')}
        title={a('Activity log')}
        description={a(
          'An automatic record of application, centre and access changes.',
          'လျှောက်လွှာ၊ ရိပ်သာနှင့် ခွင့်ပြုချက် ပြောင်းလဲမှုများကို အလိုအလျောက် မှတ်တမ်းတင်ထားသည်။',
        )}
      />
      <div className="admin-panel">
        <div className="admin-filter-bar">
          <label>
            <span className="sr-only">{a('Activity type', 'လုပ်ဆောင်မှု အမျိုးအစား')}</span>
            <select
              value={entity}
              onChange={(event) => {
                setEntity(event.target.value)
                setPage(1)
              }}
            >
              <option value="all">{a('All activity', 'လုပ်ဆောင်မှု အားလုံး')}</option>
              <option value="application">{a('Applications')}</option>
              <option value="centre">{a('Meditation centres')}</option>
              <option value="staff">{a('Team & access')}</option>
            </select>
          </label>
          <p className="admin-muted">
            {a('Audit records cannot be edited.', 'လုပ်ဆောင်မှုမှတ်တမ်းကို ပြင်ဆင်မရပါ။')}
          </p>
        </div>
        {items.length ? (
          <>
            <div className="admin-audit-list">
              {items.slice(start, end).map((item) => {
                const Icon =
                  item.entity === 'application'
                    ? FileText
                    : item.entity === 'centre'
                      ? Building2
                      : Users
                return (
                  <article key={item.id}>
                    <span className="admin-audit-icon">
                      <Icon size={20} />
                    </span>
                    <div>
                      <span className="admin-audit-label">
                        {a(
                          item.entity === 'application'
                            ? 'Applications'
                            : item.entity === 'centre'
                              ? 'Meditation centres'
                              : 'Team & access',
                        )}{' '}
                        ·{' '}
                        {a(
                          item.action === 'insert' ? 'Created' : 'Updated',
                          item.action === 'insert' ? 'ဖန်တီးပြီး' : 'ပြင်ဆင်ပြီး',
                        )}
                      </span>
                      <h2>{item.summary}</h2>
                      <div className="admin-audit-actor">
                        <Avatar name={item.actor_name} small />
                        <span>{item.actor_name}</span>
                        {item.centre_id && (
                          <span>
                            · {data.centres.find((centre) => centre.id === item.centre_id)?.name}
                          </span>
                        )}
                      </div>
                    </div>
                    <time dateTime={item.created_at}>
                      {dateLabel(item.created_at, language, true)}
                      <span>
                        {new Intl.DateTimeFormat(language, {
                          hour: '2-digit',
                          minute: '2-digit',
                        }).format(new Date(item.created_at))}
                      </span>
                    </time>
                  </article>
                )
              })}
            </div>
            <Pagination page={current} pageSize={pageSize} total={items.length} onChange={setPage} />
          </>
        ) : (
          <EmptyState
            title={a('No activity yet')}
            description={a(
              'Changes made by your team will appear here.',
              'သင့်ဝန်ထမ်းများ၏ လုပ်ဆောင်ချက်များကို ဤနေရာတွင် မြင်ရမည်။',
            )}
          >
            <ActivityIcon size={20} />
          </EmptyState>
        )}
      </div>
    </>
  )
}
