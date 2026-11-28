import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { PGlite } from '@electric-sql/pglite'

// Execute the actual migrations against PostgreSQL WASM, with Supabase's JWT UID
// boundary simulated locally. No hosted credentials or applicant data are used.
let db
const uid = {
  admin: '10000000-0000-4000-8000-000000000001',
  manager: '10000000-0000-4000-8000-000000000002',
  reviewer: '10000000-0000-4000-8000-000000000003',
  inactive: '10000000-0000-4000-8000-000000000004',
  outsider: '10000000-0000-4000-8000-000000000005',
  new: '10000000-0000-4000-8000-000000000006',
}
const centre = {
  a: '20000000-0000-4000-8000-000000000001',
  b: '20000000-0000-4000-8000-000000000002',
}
const application = {
  a: '30000000-0000-4000-8000-000000000001',
  b: '30000000-0000-4000-8000-000000000002',
  booked1: '30000000-0000-4000-8000-000000000003',
  booked2: '30000000-0000-4000-8000-000000000004',
}
function day(offset) {
  const date = new Date()
  date.setUTCDate(date.getUTCDate() + offset)
  return date.toISOString().slice(0, 10)
}
const intake = (id = centre.a, start = day(3), end = day(5)) => ({
  full_name: 'Synthetic Applicant',
  email: 'test@example.org',
  phone: '+959000000000',
  country: 'Myanmar',
  practitioner: 'lay',
  centre_id: id,
  arrival: start,
  departure: end,
})
const centreInput = (overrides = {}) => ({
  code: 'AA',
  name: 'Test Centre A',
  location: 'Test location',
  country: 'Myanmar',
  capacity: 2,
  status: 'active',
  email: '',
  phone: '',
  description: '',
  ...overrides,
})
const rollback = Symbol('rollback fixture')
async function asUser(id, callback, role = 'authenticated') {
  let value
  try {
    await db.transaction(async (tx) => {
      await tx.exec(`set local role ${role}`)
      await tx.query("select set_config('request.jwt.claim.sub', $1, true)", [id ?? ''])
      value = await callback(tx)
      throw rollback
    })
  } catch (error) {
    if (error !== rollback) throw error
  }
  return value
}
before(
  async () => {
    db = new PGlite()
    await db.exec(`create role anon; create role authenticated; create schema auth;
    create table auth.users(id uuid primary key, email text);
    create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid$$;
    grant usage on schema auth to anon, authenticated;
    grant execute on function auth.uid() to anon, authenticated;`)
    for (const file of fs.readdirSync('supabase/migrations').sort())
      await db.exec(fs.readFileSync(`supabase/migrations/${file}`, 'utf8'))
    for (const [name, id] of Object.entries(uid))
      await db.query('insert into auth.users values ($1,$2)', [id, `${name}@example.org`])
    await db.query(
      "insert into public.admin_centres(id, code, name, location, country, capacity) values ($1,'AA','Test Centre A','Test location','Myanmar',2), ($2,'BB','Test Centre B','Test location','Myanmar',20)",
      [centre.a, centre.b],
    )
    await db.query(
      `insert into public.admin_staff(user_id,full_name,email,role,centre_ids,active) values
    ($1,'Administrator','admin@example.org','administrator','{}',true),
    ($2,'Manager','manager@example.org','centre_manager',array[$5::uuid],true),
    ($3,'Reviewer','reviewer@example.org','reviewer',array[$6::uuid],true),
    ($4,'Suspended','inactive@example.org','reviewer',array[$5::uuid],false)`,
      [uid.admin, uid.manager, uid.reviewer, uid.inactive, centre.a, centre.b],
    )
    for (const [key, id] of Object.entries(application)) {
      await db.query(
        `insert into public.admin_applications(id,full_name,email,phone,country,practitioner,centre_id,arrival,departure,status)
      values($1,'Synthetic Applicant','test@example.org','+959000000000','Myanmar','lay',$2,$3,$4,$5)`,
        [
          id,
          key === 'b' ? centre.b : centre.a,
          day(2),
          day(10),
          key.startsWith('booked') ? 'approved' : 'submitted',
        ],
      )
    }
    await db.query(
      "insert into public.admin_application_notes(application_id,body,author_name) values($1,'Private handover note','Administrator')",
      [application.a],
    )
  },
  { timeout: 30000 },
)
after(async () => {
  await db?.close()
})

test('anonymous visitors cannot read applications or execute staff RPCs', async () => {
  await assert.rejects(
    asUser(null, (tx) => tx.query('select * from admin_applications'), 'anon'),
    /permission denied/,
  )
  await assert.rejects(
    asUser(null, (tx) => tx.query('select admin_create_application($1)', [intake()]), 'anon'),
    /permission denied/,
  )
})
test('an authenticated person without a staff profile has no operational access', async () => {
  const result = await asUser(uid.outsider, (tx) => tx.query('select * from admin_applications'))
  assert.equal(result.rows.length, 0)
  await assert.rejects(
    asUser(uid.outsider, (tx) => tx.query('select admin_create_application($1)', [intake()])),
    /FORBIDDEN/,
  )
})
test('suspended staff lose record access and write permissions', async () => {
  assert.equal(
    (await asUser(uid.inactive, (tx) => tx.query('select * from admin_centres'))).rows.length,
    0,
  )
  await assert.rejects(
    asUser(uid.inactive, (tx) => tx.query('select admin_create_application($1)', [intake()])),
    /FORBIDDEN/,
  )
})
test('centre managers see only their assigned centre, applications and notes', async () => {
  const result = await asUser(uid.manager, async (tx) => ({
    centres: await tx.query('select id from admin_centres'),
    applications: await tx.query('select centre_id from admin_applications'),
    notes: await tx.query('select body from admin_application_notes'),
  }))
  assert.deepEqual(
    result.centres.rows.map((item) => item.id),
    [centre.a],
  )
  assert.ok(result.applications.rows.every((item) => item.centre_id === centre.a))
  assert.equal(result.notes.rows[0].body, 'Private handover note')
  assert.equal(
    (await asUser(uid.reviewer, (tx) => tx.query('select body from admin_application_notes'))).rows
      .length,
    0,
  )
})
test('even administrators cannot bypass the RPC guard with a direct table write', async () => {
  await assert.rejects(
    asUser(uid.admin, (tx) =>
      tx.query("update admin_applications set status='approved' where id=$1", [application.a]),
    ),
    /permission denied/,
  )
  await assert.rejects(
    asUser(uid.admin, (tx) =>
      tx.query("update admin_staff set role='administrator' where user_id=$1", [uid.manager]),
    ),
    /permission denied/,
  )
})
test('reviewers cannot edit centre settings, manage staff or transfer across scope', async () => {
  await assert.rejects(
    asUser(uid.reviewer, (tx) =>
      tx.query('select admin_save_centre($1,$2,1)', [centreInput(), centre.b]),
    ),
    /FORBIDDEN/,
  )
  await assert.rejects(
    asUser(uid.reviewer, (tx) =>
      tx.query('select admin_save_staff($1)', [
        {
          full_name: 'Escalation',
          email: 'new@example.org',
          role: 'administrator',
          centre_ids: [],
          active: true,
        },
      ]),
    ),
    /FORBIDDEN/,
  )
  await assert.rejects(
    asUser(uid.manager, (tx) =>
      tx.query("select admin_update_application($1,1,'reviewing',$2,'')", [
        application.a,
        centre.b,
      ]),
    ),
    /FORBIDDEN/,
  )
})
test('a valid review decision and note are committed with an automatic audit event', async () => {
  const result = await asUser(uid.manager, async (tx) => {
    await tx.query(
      "select admin_update_application($1,1,'reviewing',$2,'Reviewed identity documents')",
      [application.a, centre.a],
    )
    return {
      app: (
        await tx.query('select status,revision from admin_applications where id=$1', [
          application.a,
        ])
      ).rows[0],
      note: (
        await tx.query(
          'select body from admin_application_notes where application_id=$1 order by created_at',
          [application.a],
        )
      ).rows,
      audit: (
        await tx.query(
          "select actor_name,summary from admin_audit where entity_id=$1 and action='update'",
          [application.a],
        )
      ).rows,
    }
  })
  assert.deepEqual(result.app, { status: 'reviewing', revision: 2 })
  assert.ok(result.note.some((note) => note.body === 'Reviewed identity documents'))
  assert.equal(result.audit[0].actor_name, 'Manager')
})
test('illegal status transitions and stale revisions are rejected', async () => {
  await assert.rejects(
    asUser(uid.admin, (tx) =>
      tx.query("select admin_update_application($1,1,'completed',$2,'')", [
        application.a,
        centre.a,
      ]),
    ),
    /INVALID_TRANSITION/,
  )
  await assert.rejects(
    asUser(uid.admin, async (tx) => {
      await tx.query("select admin_update_application($1,1,'reviewing',$2,'')", [
        application.a,
        centre.a,
      ])
      await tx.query("select admin_update_application($1,1,'reviewing',$2,'Stale')", [
        application.a,
        centre.a,
      ])
    }),
    /APP_CONFLICT/,
  )
})
test('declining a reviewed application requires a recorded reason', async () => {
  await assert.rejects(
    asUser(uid.admin, async (tx) => {
      await tx.query("select admin_update_application($1,1,'reviewing',$2,'')", [
        application.a,
        centre.a,
      ])
      await tx.query("select admin_update_application($1,2,'declined',$2,'')", [
        application.a,
        centre.a,
      ])
    }),
    /NOTE_REQUIRED/,
  )
  await assert.rejects(
    asUser(uid.admin, async (tx) => {
      await tx.query("select admin_update_application($1,1,'reviewing',$2,'')", [
        application.a,
        centre.a,
      ])
      await tx.query("select admin_update_application($1,2,'declined',$2,null)", [
        application.a,
        centre.a,
      ])
    }),
    /NOTE_REQUIRED/,
  )
  await assert.rejects(
    asUser(uid.admin, (tx) =>
      tx.query("select admin_update_application($1,null,'reviewing',$2,'')", [
        application.a,
        centre.a,
      ]),
    ),
    /APP_CONFLICT/,
  )
})
test('overlapping stays cannot be approved beyond capacity', async () => {
  await assert.rejects(
    asUser(uid.admin, async (tx) => {
      const id = (await tx.query('select admin_create_application($1) as id', [intake()])).rows[0]
        .id
      await tx.query("select admin_update_application($1,1,'reviewing',$2,'')", [id, centre.a])
      await tx.query("select admin_update_application($1,2,'approved',$2,'')", [id, centre.a])
    }),
    /CAPACITY_FULL/,
  )
})
test('departure day frees capacity for the next arrival', async () => {
  await asUser(uid.admin, async (tx) => {
    const id = (
      await tx.query('select admin_create_application($1) as id', [
        intake(centre.a, day(10), day(20)),
      ])
    ).rows[0].id
    await tx.query("select admin_update_application($1,1,'reviewing',$2,'')", [id, centre.a])
    await tx.query("select admin_update_application($1,2,'approved',$2,'')", [id, centre.a])
    assert.equal(
      (await tx.query('select status from admin_applications where id=$1', [id])).rows[0].status,
      'approved',
    )
  })
})
test('centre capacity cannot be reduced below confirmed future reservations', async () => {
  await assert.rejects(
    asUser(uid.admin, (tx) =>
      tx.query('select admin_save_centre($1,$2,1)', [centreInput({ capacity: 1 }), centre.a]),
    ),
    /CAPACITY_FULL/,
  )
})
test('paused admissions reject new intake but preserve notes on confirmed stays', async () => {
  await asUser(uid.admin, async (tx) => {
    await tx.query('select admin_save_centre($1,$2,1)', [
      centreInput({ status: 'paused' }),
      centre.a,
    ])
    await tx.query("select admin_update_application($1,1,'approved',$2,'Travel confirmation')", [
      application.booked1,
      centre.a,
    ])
    assert.equal(
      (
        await tx.query('select body from admin_application_notes where application_id=$1', [
          application.booked1,
        ])
      ).rows[0].body,
      'Travel confirmation',
    )
  })
  await assert.rejects(
    asUser(uid.admin, async (tx) => {
      await tx.query('select admin_save_centre($1,$2,1)', [
        centreInput({ status: 'paused' }),
        centre.a,
      ])
      await tx.query('select admin_create_application($1)', [intake()])
    }),
    /CENTRE_PAUSED/,
  )
})
test('invalid dates are rejected on the server even without client validation', async () => {
  await assert.rejects(
    asUser(uid.admin, (tx) =>
      tx.query('select admin_create_application($1)', [{ ...intake(), departure: day(1) }]),
    ),
    /check constraint/,
  )
})
test('administrators can grant existing accounts scoped staff access', async () => {
  await asUser(uid.admin, async (tx) => {
    await tx.query('select admin_save_staff($1)', [
      {
        full_name: 'New Reviewer',
        email: 'new@example.org',
        role: 'reviewer',
        centre_ids: [centre.a],
        active: true,
      },
    ])
    assert.equal(
      (await tx.query('select role from admin_staff where user_id=$1', [uid.new])).rows[0].role,
      'reviewer',
    )
  })
})
test('staff cannot assign nonexistent centres or demote their own account', async () => {
  await assert.rejects(
    asUser(uid.admin, (tx) =>
      tx.query('select admin_save_staff($1,$2,1)', [
        { full_name: 'Admin', role: 'reviewer', centre_ids: [centre.a], active: true },
        uid.admin,
      ]),
    ),
    /CANNOT_EDIT_SELF/,
  )
  await assert.rejects(
    asUser(uid.admin, (tx) =>
      tx.query('select admin_save_staff($1)', [
        {
          full_name: 'New Reviewer',
          email: 'new@example.org',
          role: 'reviewer',
          centre_ids: [uid.new],
          active: true,
        },
      ]),
    ),
    /INVALID_INPUT/,
  )
})
test('audit records and the role policy cannot be tampered with by client accounts', async () => {
  await assert.rejects(
    asUser(uid.admin, (tx) => tx.query('delete from admin_audit')),
    /permission denied/,
  )
  await assert.rejects(
    asUser(uid.manager, (tx) => tx.query('select * from admin_private.role_permissions')),
    /permission denied/,
  )
})

test('bootstrap refuses to replace an existing active administrator', async () => {
  await assert.rejects(db.exec(fs.readFileSync('supabase/bootstrap.sql', 'utf8')), /already exists/)
})
