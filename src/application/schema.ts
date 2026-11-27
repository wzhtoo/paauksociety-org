import type { ApplicationText } from './copy'
import { createRegionFormatter } from '../lib/browser'

export const emptyApplication = {
  fullName: '',
  identityNumber: '',
  dateOfBirth: '',
  gender: '',
  country: '',
  status: '',
  arrival: '',
  departure: '',
  referral: '',
  referralPhone: '',
  previousPractice: '',
  currentPractice: '',
  physicalCondition: '',
  mentalCondition: '',
  healthDetails: '',
  alternateName: '',
  maritalStatus: '',
  occupation: '',
  education: '',
  phone: '',
  email: '',
  address: '',
  fatherName: '',
  motherName: '',
  emergencyName: '',
  emergencyRelationship: '',
  emergencyPhone: '',
  emergencyEmail: '',
  emergencyAddress: '',
  dhammaName: '',
  ordinationDate: '',
  ordinationTime: '',
  ordinationPlace: '',
  preceptor: '',
  monastery: '',
}
export type ApplicationData = typeof emptyApplication
export type FieldKey = keyof ApplicationData
export type FieldErrors = Partial<Record<FieldKey | 'photo' | 'agreement', ApplicationText>>
export type Photo = { name: string; type: string; dataUrl: string }
export type Field = {
  key: FieldKey
  label: ApplicationText
  type?: 'text' | 'date' | 'email' | 'tel' | 'time' | 'textarea' | 'select' | 'radio' | 'country'
  required?: boolean
  full?: boolean
  autoComplete?: string
  hint?: ApplicationText
  options?: readonly { value: string; label: ApplicationText }[]
}

const yesNo = [
  { value: 'no', label: 'No' },
  { value: 'yes', label: 'Yes' },
] as const
export const identityFields: Field[] = [
  {
    key: 'fullName',
    label: 'Full name',
    required: true,
    autoComplete: 'name',
    hint: 'As shown on your passport or NRC.',
  },
  { key: 'identityNumber', label: 'Passport / NRC number', required: true },
  {
    key: 'dateOfBirth',
    label: 'Date of birth',
    type: 'date',
    required: true,
    autoComplete: 'bday',
  },
  {
    key: 'gender',
    label: 'Gender',
    type: 'select',
    required: true,
    options: [
      { value: 'male', label: 'Male' },
      { value: 'female', label: 'Female' },
    ],
  },
  {
    key: 'country',
    label: 'Country / nationality',
    type: 'country',
    required: true,
    autoComplete: 'country',
  },
  {
    key: 'status',
    label: 'Practitioner status',
    type: 'select',
    required: true,
    options: [
      { value: 'lay', label: 'Lay practitioner' },
      { value: 'monk', label: 'Monk' },
      { value: 'novice', label: 'Novice' },
      { value: 'nun', label: 'Nun' },
    ],
  },
]
export const stayFields: Field[] = [
  { key: 'arrival', label: 'Arrival date', type: 'date', required: true },
  { key: 'departure', label: 'Departure date', type: 'date', required: true },
  { key: 'referral', label: 'Recommending teacher or monastery' },
  { key: 'referralPhone', label: 'Referrer phone number', type: 'tel' },
  {
    key: 'previousPractice',
    label: 'Previous meditation experience',
    type: 'textarea',
    full: true,
  },
  {
    key: 'currentPractice',
    label: 'Current meditation method / stage',
    type: 'textarea',
    full: true,
  },
  {
    key: 'physicalCondition',
    label: 'Do you have a serious physical health condition?',
    type: 'radio',
    required: true,
    full: true,
    options: yesNo,
  },
  {
    key: 'mentalCondition',
    label: 'Do you have a mental health condition to disclose?',
    type: 'radio',
    required: true,
    full: true,
    options: yesNo,
  },
]
export const contactFields: Field[] = [
  { key: 'alternateName', label: 'Other name' },
  {
    key: 'maritalStatus',
    label: 'Marital status',
    type: 'select',
    options: [
      { value: 'single', label: 'Single' },
      { value: 'married', label: 'Married' },
      { value: 'other', label: 'Other' },
    ],
  },
  { key: 'occupation', label: 'Occupation', required: true, autoComplete: 'organization-title' },
  { key: 'education', label: 'Education', required: true },
  { key: 'phone', label: 'Phone number', type: 'tel', required: true, autoComplete: 'tel' },
  { key: 'email', label: 'Email address', type: 'email', required: true, autoComplete: 'email' },
  {
    key: 'address',
    label: 'Home address',
    type: 'textarea',
    required: true,
    full: true,
    autoComplete: 'street-address',
  },
  { key: 'fatherName', label: 'Father’s name' },
  { key: 'motherName', label: 'Mother’s name' },
]
export const emergencyFields: Field[] = [
  { key: 'emergencyName', label: 'Contact person’s name', required: true },
  { key: 'emergencyRelationship', label: 'Relationship', required: true },
  { key: 'emergencyPhone', label: 'Emergency phone number', type: 'tel', required: true },
  { key: 'emergencyEmail', label: 'Emergency email address', type: 'email', required: true },
  {
    key: 'emergencyAddress',
    label: 'Emergency contact address',
    type: 'textarea',
    required: true,
    full: true,
  },
]
export const ordinationFields: Field[] = [
  { key: 'dhammaName', label: 'Dhamma name', required: true },
  { key: 'ordinationDate', label: 'Ordination date', type: 'date', required: true },
  { key: 'ordinationTime', label: 'Ordination time', type: 'time' },
  { key: 'ordinationPlace', label: 'Place of ordination', required: true },
  { key: 'preceptor', label: 'Preceptor’s name', required: true },
  { key: 'monastery', label: 'Current monastery', required: true, full: true },
]
export const healthField: Field = {
  key: 'healthDetails',
  label: 'Health details / support needs',
  type: 'textarea',
  required: true,
  full: true,
}
export const stepTitles: ApplicationText[] = [
  'Personal details',
  'Stay & practice',
  'Contact details',
  'Emergency contact',
  'Photo & ordination',
  'Review application',
]
export const stepDescriptions: ApplicationText[] = [
  'Let us get to know you.',
  'Tell us about your intended stay and practice.',
  'How can the centre reach you?',
  'Someone the centre can contact if needed.',
  'Add a recent portrait and any monastic details.',
  'Take a moment to check everything.',
]
export const isOrdained = (data: ApplicationData) => ['monk', 'novice', 'nun'].includes(data.status)
export const hasHealthDetails = (data: ApplicationData) =>
  data.physicalCondition === 'yes' || data.mentalCondition === 'yes'
export function fieldsForStep(step: number, data: ApplicationData): Field[] {
  if (step === 0) return identityFields
  if (step === 1) return [...stayFields, ...(hasHealthDetails(data) ? [healthField] : [])]
  if (step === 2) return contactFields
  if (step === 3) return emergencyFields
  if (step === 4) return isOrdained(data) ? ordinationFields : []
  return []
}

const countryCodes =
  'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(
    ' ',
  )
export function countries(language: string) {
  const display = createRegionFormatter(language)
  return countryCodes
    .map((code) => ({ code, name: display(code) }))
    .sort((a, b) => a.name.localeCompare(b.name, language))
}
export function todayInMyanmar() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Rangoon',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())
  const get = (type: string) => parts.find((part) => part.type === type)!.value
  return `${get('year')}-${get('month')}-${get('day')}`
}
function validDate(value: string) {
  const date = new Date(`${value}T00:00:00Z`)
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(date.valueOf()) &&
    date.toISOString().slice(0, 10) === value
  )
}
export function validateStep(
  step: number,
  data: ApplicationData,
  photo: Photo | null,
  today = todayInMyanmar(),
): FieldErrors {
  const errors: FieldErrors = {}
  for (const field of fieldsForStep(step, data)) {
    const value = data[field.key].trim()
    if (!value && field.required) {
      errors[field.key] = 'Please complete this field.'
      continue
    }
    if (!value) continue
    if (field.options && !field.options.some((option) => option.value === value))
      errors[field.key] = 'Please choose an option.'
    if (field.type === 'country' && !countryCodes.includes(value))
      errors[field.key] = 'Please choose an option.'
    if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      errors[field.key] = 'Enter a valid email address.'
    if (
      field.type === 'tel' &&
      (!/^[+\d\s().-]+$/.test(value) ||
        value.replace(/\D/g, '').length < 6 ||
        value.replace(/\D/g, '').length > 18)
    )
      errors[field.key] = 'Enter a valid phone number.'
    if (field.type === 'date' && !validDate(value)) errors[field.key] = 'Enter a valid date.'
  }
  if (
    step === 0 &&
    data.dateOfBirth &&
    (data.dateOfBirth >= today || data.dateOfBirth < '1900-01-01')
  )
    errors.dateOfBirth = 'Enter a date of birth in the past.'
  if (step === 1 && data.arrival && data.arrival < today)
    errors.arrival = 'Choose an arrival date from today onward.'
  if (step === 1 && data.departure && data.arrival && data.departure <= data.arrival)
    errors.departure = 'Departure must be after arrival.'
  if (step === 4) {
    if (!photo) errors.photo = 'Please add your personal photo.'
    if (
      isOrdained(data) &&
      data.ordinationDate &&
      (data.ordinationDate > today || data.ordinationDate < data.dateOfBirth)
    )
      errors.ordinationDate = 'Check your ordination date.'
  }
  return errors
}
