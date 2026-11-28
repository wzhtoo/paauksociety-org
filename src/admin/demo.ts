import { can, capacityAvailable, nextStatuses, occupancy, todayIso, validateIntake } from './domain'
import type {
  AdminRepository,
  AdminSnapshot,
  Application,
  ApplicationUpdate,
  Centre,
  CentreInput,
  NewApplication,
  Staff,
  StaffInput,
} from './domain'

function shifted(days: number) {
  const date = new Date()
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}
export const demoUser: Staff = {
  user_id: 'demo-administrator',
  full_name: 'Society Administrator',
  email: 'admin@example.org',
  role: 'administrator',
  centre_ids: [],
  active: true,
  revision: 1,
  updated_at: new Date().toISOString(),
}
function seed(): AdminSnapshot {
  const now = new Date().toISOString()
  const centres: Centre[] = [
    {
      id: 'pol',
      code: 'POL',
      name: 'Pyin Oo Lwin',
      location: 'Mandalay Region',
      country: 'Myanmar',
      capacity: 80,
      status: 'active',
      email: 'pol@example.org',
      phone: '+95 9 000 000 001',
      description:
        'Sample main meditation centre. All figures and contact details are illustrative.',
      revision: 1,
      updated_at: now,
    },
    {
      id: 'maw',
      code: 'MAW',
      name: 'Mawlamyine',
      location: 'Mon State',
      country: 'Myanmar',
      capacity: 60,
      status: 'active',
      email: 'maw@example.org',
      phone: '+95 9 000 000 002',
      description: 'Illustrative branch for demonstrating centre management.',
      revision: 1,
      updated_at: now,
    },
    {
      id: 'sg',
      code: 'SG',
      name: 'Singapore',
      location: 'Singapore',
      country: 'Singapore',
      capacity: 24,
      status: 'active',
      email: 'sg@example.org',
      phone: '+65 6000 0000',
      description:
        'Illustrative international branch; no affiliation or real capacity is asserted.',
      revision: 1,
      updated_at: now,
    },
    {
      id: 'ret',
      code: 'RET',
      name: 'Forest Retreat',
      location: 'Shan State',
      country: 'Myanmar',
      capacity: 20,
      status: 'paused',
      email: 'retreat@example.org',
      phone: '',
      description: 'Sample centre with admissions temporarily paused.',
      revision: 1,
      updated_at: now,
    },
  ]
  const people = [
    ['May Thiri', 'Myanmar'],
    ['Daniel Chen', 'Singapore'],
    ['Saman Perera', 'Sri Lanka'],
    ['Nguyen Minh', 'Vietnam'],
    ['Su Htet', 'Myanmar'],
    ['Ananya Sharma', 'India'],
    ['James Wilson', 'United Kingdom'],
    ['Li Wei', 'China'],
    ['Somchai Prasert', 'Thailand'],
    ['Hnin Ei', 'Myanmar'],
    ['Alex Morgan', 'Australia'],
    ['Soe Min', 'Myanmar'],
    ['Mei Lin', 'Malaysia'],
    ['Yuki Tanaka', 'Japan'],
    ['Thandar Aye', 'Myanmar'],
    ['Nimal Silva', 'Sri Lanka'],
    ['Anna Schmidt', 'Germany'],
    ['Min Khant', 'Myanmar'],
  ]
  const statusList: Application['status'][] = [
    'submitted',
    'reviewing',
    'approved',
    'waitlisted',
    'submitted',
    'arrived',
    'reviewing',
    'completed',
    'approved',
    'submitted',
    'declined',
    'reviewing',
    'approved',
    'waitlisted',
    'arrived',
    'cancelled',
    'submitted',
    'completed',
  ]
  const applications: Application[] = people.map(([name, country], index) => {
    const status = statusList[index]
    const arrival =
      status === 'arrived'
        ? shifted(-6)
        : status === 'completed'
          ? shifted(-40)
          : shifted((index % 8) + 2)
    return {
      id: `sample-${index + 1}`,
      reference: `PA-${new Date().getFullYear()}-${String(118 + index).padStart(4, '0')}`,
      full_name: name,
      country,
      email: `practitioner${index + 1}@example.org`,
      phone: '+95 9 000 000 000',
      practitioner: index % 7 === 0 ? 'monk' : 'lay',
      centre_id: centres[index % 3].id,
      arrival,
      departure: status === 'completed' ? shifted(-10) : shifted((index % 8) + 32),
      status,
      submitted_at: `${shifted(-[0, 2, 5, 17, 24, 8, 31, 61, 3, 11, 94, 9, 12, 34, 42, 124, 6, 153][index])}T09:00:00Z`,
      updated_at: now,
      revision: 1,
      details: {
        previousPractice: 'Sample record: previously attended a short meditation retreat.',
        currentPractice: 'Mindfulness of breathing.',
      },
    }
  })
  return {
    centres,
    applications,
    staff: [
      demoUser,
      {
        ...demoUser,
        user_id: 'demo-manager',
        full_name: 'Centre Coordinator',
        email: 'coordinator@example.org',
        role: 'centre_manager',
        centre_ids: ['pol'],
      },
      {
        ...demoUser,
        user_id: 'demo-reviewer',
        full_name: 'Application Reviewer',
        email: 'reviewer@example.org',
        role: 'reviewer',
        centre_ids: ['maw', 'sg'],
      },
    ],
    notes: [
      {
        id: 'note-1',
        application_id: 'sample-2',
        body: 'Sample note: confirm the requested arrival date with the practitioner.',
        author_name: 'Centre Coordinator',
        created_at: now,
      },
    ],
    activity: applications
      .slice(0, 5)
      .map((item, index) => ({
        id: `event-${index}`,
        entity: 'application',
        entity_id: item.id,
        centre_id: item.centre_id,
        action: 'insert',
        summary: `${item.reference} · ${item.status}`,
        actor_name: 'Centre Coordinator',
        created_at: item.submitted_at,
      })),
  }
}

// Deliberately memory-only. Demo records and edits never become production data.
export function createDemoRepository(actor = demoUser): AdminRepository {
  let state = seed()
  let serial = 200
  const id = () => `demo-${++serial}`
  const record = (
    entity: 'application' | 'centre' | 'staff',
    entityId: string,
    centreId: string | null,
    summary: string,
    action = 'update',
  ) => {
    state.activity.unshift({
      id: id(),
      entity,
      entity_id: entityId,
      centre_id: centreId,
      summary,
      action,
      actor_name: actor.full_name,
      created_at: new Date().toISOString(),
    })
  }
  return {
    async load() {
      return JSON.parse(JSON.stringify(state)) as AdminSnapshot
    },
    async createApplication(input: NewApplication) {
      const error = validateIntake(input)
      if (error) throw new Error(error)
      if (!can(actor, 'applications.update', input.centre_id)) throw new Error('FORBIDDEN')
      if (state.centres.find((item) => item.id === input.centre_id)?.status !== 'active')
        throw new Error('CENTRE_PAUSED')
      const now = new Date().toISOString()
      const item: Application = {
        ...input,
        id: id(),
        reference: `PA-${new Date().getFullYear()}-${serial}`,
        status: 'submitted',
        submitted_at: now,
        updated_at: now,
        revision: 1,
        details: {},
      }
      state.applications.unshift(item)
      record('application', item.id, item.centre_id, `${item.reference} · submitted`, 'insert')
    },
    async updateApplication(input: ApplicationUpdate) {
      const item = state.applications.find((item) => item.id === input.id)
      if (
        !item ||
        !can(actor, 'applications.update', item.centre_id) ||
        !can(actor, 'applications.update', input.centre_id)
      )
        throw new Error('FORBIDDEN')
      if (item.revision !== input.expected_revision) throw new Error('APP_CONFLICT')
      if (item.status !== input.status && !nextStatuses(item.status).includes(input.status))
        throw new Error('INVALID_TRANSITION')
      if (['arrived', 'completed'].includes(item.status) && input.centre_id !== item.centre_id)
        throw new Error('INVALID_TRANSITION')
      if (
        input.note.length > 2000 ||
        (input.status !== item.status &&
          ['declined', 'cancelled'].includes(input.status) &&
          input.note.trim().length < 3)
      )
        throw new Error('NOTE_REQUIRED')
      if (
        ['approved', 'arrived'].includes(input.status) &&
        (!['approved', 'arrived'].includes(item.status) || input.centre_id !== item.centre_id)
      ) {
        const centre = state.centres.find((item) => item.id === input.centre_id)!
        if (centre.status !== 'active') throw new Error('CENTRE_PAUSED')
        if (!capacityAvailable(state.applications, centre, item.arrival, item.departure, item.id))
          throw new Error('CAPACITY_FULL')
      }
      Object.assign(item, {
        status: input.status,
        centre_id: input.centre_id,
        revision: item.revision + 1,
        updated_at: new Date().toISOString(),
      })
      if (input.note.trim())
        state.notes.push({
          id: id(),
          application_id: item.id,
          body: input.note.trim(),
          author_name: actor.full_name,
          created_at: new Date().toISOString(),
        })
      record('application', item.id, item.centre_id, `${item.reference} · ${item.status}`)
    },
    async saveCentre(input: CentreInput, current?: Centre) {
      if (!can(actor, current ? 'centres.update' : 'centres.create', current?.id))
        throw new Error('FORBIDDEN')
      const existing = state.centres.find((item) => item.id === current?.id)
      if (current && (!existing || existing.revision !== current.revision))
        throw new Error('APP_CONFLICT')
      if (
        !/^[A-Z0-9-]{2,12}$/.test(input.code) ||
        !input.name.trim() ||
        !input.location.trim() ||
        !input.country.trim() ||
        !Number.isInteger(input.capacity) ||
        input.capacity < 1 ||
        input.capacity > 10000
      )
        throw new Error('INVALID_INPUT')
      if (state.centres.some((item) => item.code === input.code && item.id !== current?.id))
        throw new Error('DUPLICATE_CODE')
      if (existing) {
        const points = [
          todayIso(),
          ...state.applications
            .filter((item) => item.centre_id === existing.id && item.arrival >= todayIso())
            .map((item) => item.arrival),
        ]
        if (
          points.some((point) => occupancy(state.applications, existing.id, point) > input.capacity)
        )
          throw new Error('CAPACITY_FULL')
        Object.assign(existing, input, {
          revision: existing.revision + 1,
          updated_at: new Date().toISOString(),
        })
      } else
        state.centres.push({
          ...input,
          id: id(),
          revision: 1,
          updated_at: new Date().toISOString(),
        })
      const item = existing ?? state.centres[state.centres.length - 1]
      record(
        'centre',
        item.id,
        item.id,
        `${item.code} · ${item.status}`,
        current ? 'update' : 'insert',
      )
    },
    async saveStaff(input: StaffInput, current?: Staff) {
      if (!can(actor, 'team.manage')) throw new Error('FORBIDDEN')
      if (current?.user_id === actor.user_id) throw new Error('CANNOT_EDIT_SELF')
      if (input.role !== 'administrator' && !input.centre_ids.length)
        throw new Error('CENTRE_REQUIRED')
      const existing = state.staff.find((item) => item.user_id === current?.user_id)
      if (current && existing?.revision !== current.revision) throw new Error('APP_CONFLICT')
      if (existing)
        Object.assign(existing, input, {
          revision: existing.revision + 1,
          updated_at: new Date().toISOString(),
        })
      else {
        if (state.staff.some((item) => item.email.toLowerCase() === input.email.toLowerCase()))
          throw new Error('DUPLICATE_EMAIL')
        state.staff.push({
          ...input,
          user_id: id(),
          revision: 1,
          updated_at: new Date().toISOString(),
        })
      }
      const item = existing ?? state.staff[state.staff.length - 1]
      record(
        'staff',
        item.user_id,
        null,
        `${item.full_name} · ${item.role}`,
        current ? 'update' : 'insert',
      )
    },
  }
}
