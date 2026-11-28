import policy from './policy.json'
import type { ApplicationData } from '../application/schema'
import { todayInMyanmar } from '../application/schema'

export type Role = keyof typeof policy.roles
export type ApplicationStatus = keyof typeof policy.statuses
export type Permission = (typeof policy.roles.administrator)[number]
export const statuses = policy.statuses
export const roles: Record<Role, string> = {
  administrator: 'Administrator',
  centre_manager: 'Centre manager',
  reviewer: 'Reviewer',
}

export type Staff = {
  user_id: string
  full_name: string
  email: string
  role: Role
  centre_ids: string[]
  active: boolean
  revision: number
  updated_at: string
}
export type Centre = {
  id: string
  code: string
  name: string
  location: string
  country: string
  capacity: number
  status: 'active' | 'paused'
  email: string
  phone: string
  description: string
  revision: number
  updated_at: string
}
export type Application = {
  id: string
  reference: string
  full_name: string
  email: string
  phone: string
  country: string
  practitioner: 'lay' | 'monk' | 'novice' | 'nun'
  centre_id: string
  arrival: string
  departure: string
  status: ApplicationStatus
  submitted_at: string
  updated_at: string
  revision: number
  details: Partial<ApplicationData>
}
export type ApplicationNote = {
  id: string
  application_id: string
  body: string
  author_name: string
  created_at: string
}
export type AuditEvent = {
  id: string
  entity: 'application' | 'centre' | 'staff'
  entity_id: string
  centre_id: string | null
  action: string
  summary: string
  actor_name: string
  created_at: string
}
export type AdminSnapshot = {
  centres: Centre[]
  applications: Application[]
  staff: Staff[]
  notes: ApplicationNote[]
  activity: AuditEvent[]
}
export type NewApplication = Pick<
  Application,
  | 'full_name'
  | 'email'
  | 'phone'
  | 'country'
  | 'practitioner'
  | 'centre_id'
  | 'arrival'
  | 'departure'
>
export type ApplicationUpdate = {
  id: string
  expected_revision: number
  status: ApplicationStatus
  centre_id: string
  note: string
}
export type CentreInput = Omit<Centre, 'id' | 'revision' | 'updated_at'>
export type StaffInput = Pick<Staff, 'email' | 'full_name' | 'role' | 'centre_ids' | 'active'>
export interface AdminRepository {
  load(): Promise<AdminSnapshot>
  createApplication(input: NewApplication): Promise<void>
  updateApplication(input: ApplicationUpdate): Promise<void>
  saveCentre(input: CentreInput, current?: Centre): Promise<void>
  saveStaff(input: StaffInput, current?: Staff): Promise<void>
}

export function can(staff: Staff, permission: Permission, centreId?: string) {
  return (
    staff.active &&
    (policy.roles[staff.role] as string[]).includes(permission) &&
    (staff.role === 'administrator' || (!!centreId && staff.centre_ids.includes(centreId)))
  )
}
export function nextStatuses(status: ApplicationStatus): ApplicationStatus[] {
  return [...statuses[status].next] as ApplicationStatus[]
}
export const todayIso = todayInMyanmar
export function dateLabel(value: string, language = 'en', includeYear = false) {
  const date = new Date(value.length === 10 ? `${value}T12:00:00` : value)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat(language, {
    day: 'numeric',
    month: 'short',
    ...(includeYear ? { year: 'numeric' } : {}),
  }).format(date)
}
export function nights(arrival: string, departure: string) {
  return Math.max(0, Math.round((Date.parse(departure) - Date.parse(arrival)) / 86400000))
}
export function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => Array.from(part)[0])
    .join('')
    .toUpperCase()
}
export function occupancy(applications: Application[], centreId: string, date = todayIso()) {
  return applications.filter(
    (item) =>
      item.centre_id === centreId &&
      ['approved', 'arrived'].includes(item.status) &&
      item.arrival <= date &&
      item.departure > date,
  ).length
}
export function capacityAvailable(
  applications: Application[],
  centre: Centre,
  arrival: string,
  departure: string,
  excluding?: string,
) {
  const stays = applications.filter(
    (item) =>
      item.id !== excluding &&
      item.centre_id === centre.id &&
      ['approved', 'arrived'].includes(item.status) &&
      item.arrival < departure &&
      item.departure > arrival,
  )
  const checkpoints = [
    arrival,
    ...stays.filter((item) => item.arrival > arrival).map((item) => item.arrival),
  ]
  return checkpoints.every(
    (point) =>
      stays.filter((item) => item.arrival <= point && item.departure > point).length <
      centre.capacity,
  )
}
export function validateIntake(input: NewApplication): string | null {
  if (!input.full_name.trim() || !input.centre_id || !input.country.trim())
    return 'Complete all required fields.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) return 'Enter a valid email address.'
  if (!/^\+?[\d\s().-]{6,25}$/.test(input.phone)) return 'Enter a valid phone number.'
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(input.arrival) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(input.departure) ||
    !Number.isFinite(Date.parse(input.arrival)) ||
    !Number.isFinite(Date.parse(input.departure)) ||
    input.departure <= input.arrival
  )
    return 'Departure must be after arrival.'
  return null
}
export function csvCell(value: unknown) {
  let text = String(value ?? '')
  if (/^[\s]*[=+\-@\t\r]/.test(text)) text = `'${text}`
  return `"${text.replace(/"/g, '""')}"`
}
export function exportApplications(items: Application[], centres: Centre[]) {
  const rows: unknown[][] = [
    ['Reference', 'Name', 'Email', 'Country', 'Centre', 'Arrival', 'Departure', 'Status'],
  ]
  items.forEach((item) =>
    rows.push([
      item.reference,
      item.full_name,
      item.email,
      item.country,
      centres.find((centre) => centre.id === item.centre_id)?.name ?? '',
      item.arrival,
      item.departure,
      statuses[item.status].label,
    ]),
  )
  return '\uFEFF' + rows.map((row) => row.map(csvCell).join(',')).join('\r\n')
}
