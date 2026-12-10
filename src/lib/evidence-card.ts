/** Renders the case into a crisp 1080×1350 PNG using HTML5 Canvas (browser only). */
import {
  bankName,
  formatINR,
  formatWhen,
  formatDate,
  reportingDeadline,
  type CaseForm,
} from './complaint'

const NAVY = '#0B1220'
const PAPER = '#F8FAFC'
const CRIMSON = '#DC2626'
const EMERALD = '#059669'
const SLATE = '#475569'
const FONT =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let line = ''
  for (const w of words) {
    const test = line ? line + ' ' + w : w
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line)
      line = w
    } else line = test
  }
  if (line) lines.push(line)
  return lines
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function shield(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(s / 24, s / 24)
  ctx.beginPath()
  ctx.moveTo(12, 2)
  ctx.lineTo(20, 5)
  ctx.lineTo(20, 11)
  ctx.bezierCurveTo(20, 16.5, 16.5, 20.5, 12, 22)
  ctx.bezierCurveTo(7.5, 20.5, 4, 16.5, 4, 11)
  ctx.lineTo(4, 5)
  ctx.closePath()
  ctx.fillStyle = CRIMSON
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(8.5, 12)
  ctx.lineTo(11, 14.5)
  ctx.lineTo(15.5, 9.5)
  ctx.strokeStyle = PAPER
  ctx.lineWidth = 2
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.stroke()
  ctx.restore()
}

export function renderEvidenceCard(
  f: CaseForm,
  flags: string[],
): HTMLCanvasElement {
  const W = 1080
  const H = 1350
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas not supported')

  // Background
  ctx.fillStyle = NAVY
  ctx.fillRect(0, 0, W, H)

  // Header
  shield(ctx, 64, 56, 72)
  ctx.fillStyle = PAPER
  ctx.font = `800 44px ${FONT}`
  ctx.textBaseline = 'top'
  ctx.fillText('GoldenHour 1930', 152, 62)
  ctx.font = `500 24px ${FONT}`
  ctx.fillStyle = '#94A3B8'
  ctx.fillText('Cyber Fraud Evidence Card', 152, 114)

  // Urgent badge
  ctx.fillStyle = CRIMSON
  roundRect(ctx, W - 64 - 250, 70, 250, 56, 28)
  ctx.fill()
  ctx.fillStyle = PAPER
  ctx.font = `800 24px ${FONT}`
  ctx.textAlign = 'center'
  ctx.fillText('UPI FRAUD REPORT', W - 64 - 125, 86)
  ctx.textAlign = 'left'

  // Card
  const cx = 56
  const cy = 180
  const cw = W - 112
  const ch = 900
  ctx.fillStyle = PAPER
  roundRect(ctx, cx, cy, cw, ch, 28)
  ctx.fill()

  // Amount block
  ctx.fillStyle = SLATE
  ctx.font = `600 22px ${FONT}`
  ctx.fillText('AMOUNT LOST', cx + 48, cy + 44)
  ctx.fillStyle = CRIMSON
  ctx.font = `900 84px ${FONT}`
  ctx.fillText(formatINR(f.amount), cx + 48, cy + 76)

  ctx.strokeStyle = '#E2E8F0'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(cx + 48, cy + 190)
  ctx.lineTo(cx + cw - 48, cy + 190)
  ctx.stroke()

  const rows: [string, string][] = [
    ['Victim name', f.name || '—'],
    ['Bank', bankName(f)],
    ['UTR / Transaction Ref', f.utr || '—'],
    ['Scammer UPI ID / Phone', f.scammer || '—'],
    ['Date & time of incident', formatWhen(f.datetime)],
  ]
  const dl = reportingDeadline(f.datetime)
  if (dl) rows.push(['RBI 3-working-day window ends', formatDate(dl)])

  let y = cy + 220
  for (const [label, value] of rows) {
    ctx.fillStyle = SLATE
    ctx.font = `600 22px ${FONT}`
    ctx.fillText(label.toUpperCase(), cx + 48, y)
    ctx.fillStyle = NAVY
    ctx.font = `700 34px ${FONT}`
    const lines = wrap(ctx, value, cw - 96).slice(0, 2)
    lines.forEach((ln, i) => ctx.fillText(ln, cx + 48, y + 32 + i * 42))
    y += 32 + lines.length * 42 + 22
  }

  // Red flags
  if (flags.length && y < cy + ch - 120) {
    ctx.fillStyle = CRIMSON
    ctx.font = `800 22px ${FONT}`
    ctx.fillText('RED FLAGS OBSERVED', cx + 48, y)
    y += 34
    ctx.font = `600 26px ${FONT}`
    for (const fl of flags.slice(0, 4)) {
      if (y > cy + ch - 60) break
      ctx.fillStyle = CRIMSON
      ctx.beginPath()
      ctx.arc(cx + 58, y + 14, 6, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = NAVY
      const ln = wrap(ctx, fl, cw - 130)[0]
      ctx.fillText(ln, cx + 78, y)
      y += 40
    }
  }

  // Footer
  ctx.fillStyle = EMERALD
  roundRect(ctx, 56, 1110, W - 112, 96, 22)
  ctx.fill()
  ctx.fillStyle = PAPER
  ctx.font = `800 34px ${FONT}`
  ctx.textAlign = 'center'
  ctx.fillText('Call 1930  •  cybercrime.gov.in', W / 2, 1140)
  ctx.textAlign = 'left'

  ctx.fillStyle = '#94A3B8'
  ctx.font = `500 20px ${FONT}`
  const gen = new Date().toLocaleString('en-IN')
  ctx.fillText(`Generated on device: ${gen}`, 56, 1240)
  ctx.fillText(
    'Self-declared summary prepared by the victim for official complaint filing.',
    56,
    1272,
  )

  return canvas
}

export function downloadEvidenceCard(f: CaseForm, flags: string[]) {
  const canvas = renderEvidenceCard(f, flags)
  return new Promise<void>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) return reject(new Error('Could not create image'))
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      const safe = (f.utr || 'case').replace(/[^\w-]/g, '')
      a.href = url
      a.download = `GoldenHour1930-Evidence-${safe}.png`
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 2000)
      resolve()
    }, 'image/png')
  })
}
