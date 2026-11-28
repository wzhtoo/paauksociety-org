import { createClient } from '@supabase/supabase-js'
import type {
  AdminRepository,
  AdminSnapshot,
  Application,
  ApplicationNote,
  AuditEvent,
  Centre,
  Staff,
} from './domain'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined
export const adminClient =
  url && key
    ? createClient(url, key, {
        auth: { persistSession: false, autoRefreshToken: true, detectSessionInUrl: true },
      })
    : null

function client() {
  if (!adminClient) throw new Error('ADMIN_NOT_CONFIGURED')
  return adminClient
}
export async function loadStaff(userId: string): Promise<Staff | null> {
  const { data, error } = await client()
    .from('admin_staff')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle()
  if (error) throw error
  return data as Staff | null
}
async function allRows<T>(table: string, order = 'id'): Promise<T[]> {
  const rows: T[] = []
  for (let offset = 0; ; offset += 1000) {
    const { data, error } = await client()
      .from(table)
      .select('*')
      .order(order)
      .range(offset, offset + 999)
    if (error) throw error
    rows.push(...(data as T[]))
    if (data.length < 1000) return rows
  }
}
async function rpc(name: string, args: Record<string, unknown>) {
  const { error } = await client().rpc(name, args)
  if (error) throw error
}
export const liveRepository: AdminRepository = {
  async load(): Promise<AdminSnapshot> {
    const [centres, applications, staff, notes, activity] = await Promise.all([
      allRows<Centre>('admin_centres'),
      allRows<Application>('admin_applications'),
      allRows<Staff>('admin_staff', 'user_id'),
      allRows<ApplicationNote>('admin_application_notes'),
      allRows<AuditEvent>('admin_audit'),
    ])
    return { centres, applications, staff, notes, activity }
  },
  createApplication: (input) => rpc('admin_create_application', { p_input: input }),
  updateApplication: (input) =>
    rpc('admin_update_application', {
      p_id: input.id,
      p_expected_revision: input.expected_revision,
      p_status: input.status,
      p_centre_id: input.centre_id,
      p_note: input.note,
    }),
  saveCentre: (input, current) =>
    rpc('admin_save_centre', {
      p_input: input,
      p_id: current?.id ?? null,
      p_expected_revision: current?.revision ?? null,
    }),
  saveStaff: (input, current) =>
    rpc('admin_save_staff', {
      p_input: input,
      p_user_id: current?.user_id ?? null,
      p_expected_revision: current?.revision ?? null,
    }),
}
