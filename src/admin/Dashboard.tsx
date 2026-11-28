import { Link } from 'react-router'
import { Building2, CalendarCheck2, ClipboardList, Clock3, FileText } from 'lucide-react'
import { useLanguage } from '../i18n'
import { useAdmin } from './context'
import { useAdminText } from './copy'
import { dateLabel, occupancy, statuses, todayIso } from './domain'
import { ApplicationTable, EmptyState, PageHeading, Panel, StatusBadge } from './components'

export function Dashboard({ base }: { base: string }) {
  const { data, scope, profile } = useAdmin()
  const a = useAdminText()
  const { language } = useLanguage()
  const applications = data.applications.filter(
    (item) => scope === 'all' || item.centre_id === scope,
  )
  const centres = data.centres.filter((item) => scope === 'all' || item.id === scope)
  const recent = [...applications]
    .sort((one, two) => two.submitted_at.localeCompare(one.submitted_at))
    .slice(0, 5)
  const activity = [...data.activity]
    .filter((item) => scope === 'all' || item.centre_id === scope)
    .sort((one, two) => two.created_at.localeCompare(one.created_at))
    .slice(0, 4)
  const pending = applications.filter((item) =>
    ['submitted', 'reviewing'].includes(item.status),
  ).length
  const confirmed = applications.filter((item) =>
    ['approved', 'arrived'].includes(item.status),
  ).length
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date()
    date.setDate(1)
    date.setMonth(date.getMonth() - 5 + index)
    const yearMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    return {
      label: new Intl.DateTimeFormat(language, { month: 'short' }).format(date),
      count: applications.filter((item) => item.submitted_at.startsWith(yearMonth)).length,
    }
  })
  const maximum = Math.max(1, ...months.map((item) => item.count))
  const upcoming = applications
    .filter((item) => item.status === 'approved' && item.arrival >= todayIso())
    .sort((one, two) => one.arrival.localeCompare(two.arrival))[0]
  const pipeline = Object.entries(statuses)
    .map(([status, config]) => ({
      status,
      ...config,
      count: applications.filter((item) => item.status === status).length,
    }))
    .filter((item) => item.count > 0)
  let offset = 0
  return (
    <>
      <PageHeading
        eyebrow={a('A PLACE FOR PRACTICE. A SPACE FOR CARE.', 'ကျင့်ကြံရာဌာနကို ဂရုစိုက်စီမံခြင်း')}
        title={a('Welcome back.', 'မင်္ဂလာပါ။')}
        description={`${profile.full_name} · ${a('Here is how your centres are doing today.', 'ယနေ့ ရိပ်သာများ၏ အခြေအနေကို ကြည့်ရှုနိုင်ပါသည်။')}`}
      >
        <Link className="button button-primary" to={`${base}/applications?status=submitted`}>
          {a('Review applications', 'လျှောက်လွှာများ စစ်ဆေးရန်')}
        </Link>
      </PageHeading>
      <div className="admin-stats">
        {[
          {
            label: 'Total applications',
            count: applications.length,
            icon: ClipboardList,
            detail: a('Across your selected centres', 'ရွေးထားသော ရိပ်သာများအတွက်'),
            link: '/applications',
          },
          {
            label: 'Awaiting review',
            count: pending,
            icon: Clock3,
            detail: a('New and in-review applications', 'အသစ်နှင့် စစ်ဆေးဆဲ လျှောက်လွှာများ'),
            link: '/applications?status=submitted',
          },
          {
            label: 'Confirmed stays',
            count: confirmed,
            icon: CalendarCheck2,
            detail: a('Approved and checked-in practitioners', 'လက်ခံပြီးနှင့် ရောက်ရှိပြီးသူများ'),
            link: '/applications?status=approved',
          },
          {
            label: 'Active centres',
            count: centres.filter((item) => item.status === 'active').length,
            icon: Building2,
            detail: a('Currently accepting applications', 'လက်ရှိ လျှောက်လွှာလက်ခံနေသည်'),
            link: '/centres',
          },
        ].map((item) => (
          <Link className="admin-stat" key={item.label} to={base + item.link}>
            <div>
              <span>{a(item.label)}</span>
              <item.icon size={18} />
            </div>
            <strong>{item.count.toLocaleString(language)}</strong>
            <small>{item.detail}</small>
          </Link>
        ))}
      </div>
      <div className="admin-dashboard-charts">
        <Panel
          title={a('Monthly intake')}
          description={a(
            'Applications received in the last six months',
            'လွန်ခဲ့သော ခြောက်လအတွင်း လက်ခံရရှိသည့်လျှောက်လွှာများ',
          )}
          action={
            <span className="admin-chart-total">
              {months.reduce((total, item) => total + item.count, 0)}{' '}
              <small>{a('Applications')}</small>
            </span>
          }
        >
          <div
            className="admin-bar-chart"
            role="img"
            aria-label={months.map((item) => `${item.label}: ${item.count}`).join(', ')}
          >
            {months.map((month, index) => (
              <div className="admin-bar-column" key={index}>
                <div className="admin-bar-track">
                  <span
                    className={index === 5 ? 'is-current' : ''}
                    style={{
                      height: `${Math.max(month.count ? 4 : 0, (month.count / maximum) * 100)}%`,
                    }}
                  >
                    <b>{month.count}</b>
                  </span>
                </div>
                <span>{month.label}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel
          title={a('Application pipeline')}
          description={a('Every application, at a glance', 'လျှောက်လွှာအားလုံး၏ လက်ရှိအခြေအနေ')}
        >
          <div className="admin-pipeline">
            <div className="admin-donut">
              <svg viewBox="0 0 120 120" role="img" aria-label={a('Application pipeline')}>
                <circle cx="60" cy="60" r="49" className="admin-donut-track" />
                {pipeline.map((item) => {
                  const length = (item.count / Math.max(1, applications.length)) * 307.88
                  const start = offset
                  offset += length
                  return (
                    <circle
                      key={item.status}
                      cx="60"
                      cy="60"
                      r="49"
                      className={`donut-${item.tone}`}
                      strokeDasharray={`${length} ${307.88 - length}`}
                      strokeDashoffset={-start}
                    />
                  )
                })}
              </svg>
              <div>
                <strong>{applications.length}</strong>
                <span>{a('Applications')}</span>
              </div>
            </div>
            <div className="admin-pipeline-legend">
              {pipeline.length ? (
                pipeline.map((item) => (
                  <Link key={item.status} to={`${base}/applications?status=${item.status}`}>
                    <StatusBadge status={item.status as keyof typeof statuses} />
                    <strong>{item.count}</strong>
                  </Link>
                ))
              ) : (
                <p>{a('No activity yet')}</p>
              )}
            </div>
          </div>
        </Panel>
      </div>
      <Panel
        title={a('Recent applications')}
        description={a('A thoughtful welcome starts here.', 'ဧည့်သည်တစ်ဦးချင်းကို ဂရုစိုက်လက်ခံရန်။')}
        action={
          <Link className="admin-text-link" to={`${base}/applications`}>
            {a('View all')}
          </Link>
        }
      >
        {recent.length ? (
          <ApplicationTable items={recent} base={base} />
        ) : (
          <EmptyState
            title={a('No matching applications')}
            description={a('New applications will appear here.', 'လျှောက်လွှာအသစ်များကို ဤနေရာတွင် တွေ့ရမည်။')}
          />
        )}
      </Panel>
      <div className="admin-dashboard-bottom">
        <Panel
          title={a('Centre occupancy')}
          description={a('Confirmed stays today', 'ယနေ့ အတည်ပြုထားသော နေထိုင်သူများ')}
          action={
            <Link className="admin-text-link" to={`${base}/centres`}>
              {a('View all')}
            </Link>
          }
        >
          <div className="admin-occupancy-list">
            {centres.map((centre) => {
              const count = occupancy(data.applications, centre.id)
              return (
                <Link to={`${base}/centres?centre=${centre.id}`} key={centre.id}>
                  <div>
                    <span className="admin-centre-monogram">{centre.code}</span>
                    <div>
                      <strong>{centre.name}</strong>
                      <small>{centre.location}</small>
                    </div>
                    <span>
                      {count}
                      <small> / {centre.capacity}</small>
                    </span>
                  </div>
                  <progress
                    value={count}
                    max={centre.capacity}
                    aria-label={`${centre.name} ${a('Centre occupancy')}`}
                  />
                </Link>
              )
            })}
            {!centres.length && <p>{a('No centres yet')}</p>}
          </div>
        </Panel>
        <Panel
          title={a('Recent activity')}
          action={
            <Link className="admin-text-link" to={`${base}/activity`}>
              {a('View all')}
            </Link>
          }
        >
          <div className="admin-timeline">
            {activity.map((item) => (
              <div key={item.id}>
                <span className="admin-timeline-icon">
                  <FileText size={15} />
                </span>
                <div>
                  <strong>{item.summary}</strong>
                  <p>{item.actor_name}</p>
                  <small>{dateLabel(item.created_at, language, true)}</small>
                </div>
              </div>
            ))}
            {!activity.length && <p>{a('No activity yet')}</p>}
          </div>
        </Panel>
      </div>
      {upcoming && (
        <div className="admin-upcoming">
          <CalendarCheck2 size={22} />
          <div>
            <strong>{a('Next expected arrival', 'နောက်လာမည့် ဧည့်သည်')}</strong>
            <p>
              {upcoming.full_name} · {dateLabel(upcoming.arrival, language, true)} ·{' '}
              {data.centres.find((item) => item.id === upcoming.centre_id)?.name}
            </p>
          </div>
          <Link className="admin-text-link" to={`${base}/applications/${upcoming.id}`}>
            {a('Review')}
          </Link>
        </div>
      )}
    </>
  )
}
