/** "Simulate Scam Demo" fixture: a realistic Indian UPI cashback scam. */
import type { CaseForm } from './complaint'
import type { FlagId } from './scam-engine'

export const DEMO_MESSAGE = `Dear Customer, Congratulations! You have won ₹14,500 Cashback from PhonePe Rewards 🎉

To RECEIVE the amount in your bank account, scan the QR code and Enter UPI PIN to approve the collect request.

URGENT: Offer expires tonight within 30 minutes. Do not share this with anyone.
Claim now: http://phonepe-cashback-claim.xyz/rw14500

Helpdesk: +91 79xxx 41203`

export const DEMO_CHIPS: FlagId[] = ['upi_receive']

function localDateTime(minutesAgo: number) {
  const d = new Date(Date.now() - minutesAgo * 60_000)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export function demoForm(): CaseForm {
  return {
    name: 'Rahul Sharma',
    bank: 'State Bank of India (SBI)',
    otherBank: '',
    amount: '14500',
    utr: '419827365501',
    scammer: 'cashback.reward2025@ybl',
    datetime: localDateTime(25),
  }
}
