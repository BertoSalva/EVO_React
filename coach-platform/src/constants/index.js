export const SPORT_OPTIONS = ['Rugby', 'Football', 'Netball', 'Cricket', 'Hockey', 'Athletics', 'Multi-sport']

export const COACH_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Elite']

export const PROVINCES = [
  'Eastern Cape',
  'Free State',
  'Gauteng',
  'KwaZulu-Natal',
  'Limpopo',
  'Mpumalanga',
  'North West',
  'Northern Cape',
  'Western Cape',
]

export const BANK_ACCOUNT_TYPES = ['Cheque', 'Savings', 'Transmission']

export const DOCUMENT_LABELS = {
  IdDocument: 'ID document',
  Qualification: 'Coaching qualification',
  FirstAid: 'First aid certificate',
  PoliceClearance: 'Police clearance',
  Other: 'Other',
}

export const documentLabel = (type) => DOCUMENT_LABELS[type] || type

export const MAX_DOCUMENT_BYTES = 10 * 1024 * 1024

export const SCREENING_QUEUE_STATUSES = ['Pending', 'Verified', 'Rejected', 'Suspended', 'Draft']
