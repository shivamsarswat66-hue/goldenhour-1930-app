/** Complaint / dispute text builders and the shared form model. Pure, offline. */

export const BANKS = [
  'State Bank of India (SBI)',
  'HDFC Bank',
  'ICICI Bank',
  'Axis Bank',
  'Kotak Mahindra Bank',
  'Punjab National Bank (PNB)',
  'Bank of Baroda',
  'Canara Bank',
  'Union Bank of India',
  'Bank of India',
  'Indian Bank',
  'IndusInd Bank',
  'Yes Bank',
  'IDFC FIRST Bank',
  'Federal Bank',
  'Central Bank of India',
  'Indian Overseas Bank',
  'UCO Bank',
  'Bank of Maharashtra',
  'AU Small Finance Bank',
  'India Post Payments Bank',
  'Paytm Payments Bank',
  'Airtel Payments Bank',
  'Other',
] as const

export interface CaseForm {
  name: string
  bank: string
  otherBank: string
  amount: string
  utr: string
  scammer: string
  datetime: string // yyyy-MM-ddTHH:mm (datetime-local)
}

export const EMPTY_FORM: CaseForm = {
  name: '',
  bank: '',
  otherBank: '',
  amount: '',
  utr: '',
  scammer: '',
  datetime: '',
}

export function bankName(f: CaseForm) {
  if (f.bank === 'Other') return f.otherBank.trim() || 'My Bank'
  return f.bank || 'My Bank'
}

export function formatINR(amount: string) {
  const n = Number(amount.replace(/[^\d.]/g, ''))
  if (!amount || Number.isNaN(n)) return '₹ ____'
  return '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 })
}

export function formatWhen(dt: string) {
  if (!dt) return '__/__/____, __:__'
  const d = new Date(dt)
  if (Number.isNaN(d.getTime())) return dt
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}

export function formatDate(d: Date) {
  return d.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

/** Adds N working days (skips Sat/Sun; public holidays vary by state and are not modelled). */
export function addWorkingDays(from: Date, days: number) {
  const d = new Date(from)
  let added = 0
  while (added < days) {
    d.setDate(d.getDate() + 1)
    const day = d.getDay()
    if (day !== 0 && day !== 6) added++
  }
  return d
}

export function reportingDeadline(dt: string) {
  if (!dt) return null
  const d = new Date(dt)
  if (Number.isNaN(d.getTime())) return null
  return addWorkingDays(d, 3)
}

export const isValidUTR = (utr: string) =>
  /^\d{12}$/.test(utr.replace(/\s/g, ''))

const v = (s: string, fallback = '__________') => s.trim() || fallback

export function bankLetter(f: CaseForm) {
  const today = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
  const deadline = reportingDeadline(f.datetime)
  const bank = bankName(f)
  return `To,
The Branch Manager / Grievance Redressal Officer
${bank}

Date: ${today}

Subject: URGENT – Report of Unauthorised UPI / Electronic Transaction and Request for Immediate Freeze / Lien on Disputed Funds

Respected Sir/Madam,

I, ${v(f.name)}, an account holder of ${bank}, am writing to formally report an unauthorised / fraudulent electronic transaction from my account, carried out through deception by a cyber fraudster.

TRANSACTION DETAILS
• Amount debited: ${formatINR(f.amount)}
• UTR / Transaction Reference No.: ${v(f.utr)}
• Beneficiary UPI ID / Phone No.: ${v(f.scammer)}
• Date & time of transaction: ${formatWhen(f.datetime)}

I am reporting this promptly and within three (3) working days of the transaction${deadline ? ` (i.e. on or before ${formatDate(deadline)})` : ''}, in accordance with the RBI circular "Customer Protection – Limiting Liability of Customers in Unauthorised Electronic Banking Transactions" (RBI/2017-18/15, DBR.No.Leg.BC.78/09.07.005/2017-18 dated 6 July 2017). As per this framework, I request that my liability be treated as zero for this reported transaction.

I have also reported / am reporting this incident to the National Cyber Crime Helpline 1930 and the National Cyber Crime Reporting Portal (cybercrime.gov.in).

I kindly request you to urgently:
1. Block / freeze my UPI, debit card and net-banking access to prevent any further debit.
2. Immediately raise a dispute with the beneficiary bank / NPCI and request a freeze or lien on the beneficiary account for the disputed amount.
3. Provide shadow-credit / reversal of the disputed amount as per the RBI timelines.
4. Share a written acknowledgement with a complaint / ticket reference number.

I am ready to share screenshots, call logs and any other evidence required. Please treat this as an emergency.

Thanking you,

${v(f.name)}
Account holder, ${bank}
Registered mobile: __________
Account No. (last 4 digits): XXXX____
`
}

export function evidenceSummary(f: CaseForm, flags: string[]) {
  const lines = [
    'CYBER FRAUD EVIDENCE SUMMARY',
    'For: National Cyber Crime Helpline 1930 / cybercrime.gov.in',
    '------------------------------------------',
    `Complainant name     : ${v(f.name)}`,
    `Category             : Financial Fraud – UPI Related Fraud`,
    `Victim bank          : ${bankName(f)}`,
    `Amount lost          : ${formatINR(f.amount)}`,
    `UTR / Txn Ref No.    : ${v(f.utr)}`,
    `Suspect UPI / Phone  : ${v(f.scammer)}`,
    `Date & time          : ${formatWhen(f.datetime)}`,
    `Reported within 3 WD : ${deadlineText(f.datetime)}`,
    '------------------------------------------',
  ]
  if (flags.length) {
    lines.push('Modus operandi (red flags observed):')
    flags.forEach((t) => lines.push(`• ${t}`))
    lines.push('------------------------------------------')
  }
  lines.push(
    'Evidence preserved: screenshots of chat/SMS, call log, UPI app transaction screen, bank SMS.',
    'Chats have NOT been deleted. Suspect number has NOT been blocked yet (kept for investigation).',
    '',
    'Request: Please flag the suspect UPI ID / account and initiate a freeze on the beneficiary account via the Citizen Financial Cyber Fraud Reporting & Management System (CFCFRMS).',
  )
  return lines.join('\n')
}

function deadlineText(dt: string) {
  const d = reportingDeadline(dt)
  return d ? `Report by ${formatDate(d)}` : '__________'
}
