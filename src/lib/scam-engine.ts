/**
 * Offline heuristic scam-risk engine. Pure functions, no network.
 * Each rule has a weight (0–100). Scores combine with diminishing returns:
 *   risk = 100 * (1 - Π(1 - w/100))
 * so two strong flags push to EXTREME while one mild flag stays in CAUTION.
 */

export type Lang = 'en' | 'hi'

export type FlagId =
  | 'upi_receive'
  | 'digital_arrest'
  | 'remote_app'
  | 'kyc_utility'
  | 'lottery_task'
  | 'otp_share'
  | 'pay_fee'
  | 'urgency'
  | 'secrecy'
  | 'link'

export interface Rule {
  id: FlagId
  weight: number
  patterns: RegExp[]
  title: Record<Lang, string>
  explain: Record<Lang, string>
}

export const RULES: Rule[] = [
  {
    id: 'upi_receive',
    weight: 72,
    patterns: [
      /upi\s*pin/gi,
      /\bm-?pin\b/gi,
      /enter\s+(your\s+)?pin/gi,
      /scan\s+(the\s+|this\s+)?(qr|code)/gi,
      /\bqr\s*code\b/gi,
      /collect\s+request/gi,
      /approve\s+(the\s+)?(request|payment)/gi,
      /\b(receive|claim|credit(ed)?)\s+(the\s+)?(amount|money|cashback|refund|payment)/gi,
      /cash\s*back/gi,
    ],
    title: {
      en: 'UPI PIN / QR scan to "receive" money',
      hi: 'Paise "receive" karne ke liye UPI PIN / QR scan',
    },
    explain: {
      en: 'You NEVER need a UPI PIN or a QR scan to receive money. Entering a PIN always sends money OUT of your account.',
      hi: 'Paise lene ke liye kabhi UPI PIN ya QR scan nahi lagta. PIN daalne se paisa hamesha aapke account se BAHAR jaata hai.',
    },
  },
  {
    id: 'digital_arrest',
    weight: 72,
    patterns: [
      /digital\s+arrest/gi,
      /\bcbi\b/gi,
      /\bcustoms?\b/gi,
      /narcotics|\bncb\b|drugs?\s+(found|seized)/gi,
      /enforcement\s+directorate|\bed\s+officer/gi,
      /money\s+laundering/gi,
      /arrest\s+warrant|you\s+(will\s+be|are)\s+(arrested|under\s+arrest)/gi,
      /\bpolice\b/gi,
      /(fedex|courier|parcel)[^.]{0,40}(seized|illegal|drugs|passport)/gi,
      /(video|skype)\s+call/gi,
      /\btrai\b/gi,
    ],
    title: {
      en: 'Police / CBI / Customs "Digital Arrest"',
      hi: 'Police / CBI / Customs "Digital Arrest"',
    },
    explain: {
      en: 'There is NO such thing as a "digital arrest" in Indian law. Real police never interrogate on video calls or ask you to transfer money for "verification".',
      hi: 'Indian law mein "digital arrest" jaisa kuch nahi hota. Asli police video call par poochtaach nahi karti, na hi "verification" ke liye paise maangti hai.',
    },
  },
  {
    id: 'remote_app',
    weight: 62,
    patterns: [
      /any\s*desk/gi,
      /team\s*viewer/gi,
      /quick\s*support|rust\s*desk|airdroid/gi,
      /\.apk\b|\bapk\s+file/gi,
      /screen\s*shar(e|ing)/gi,
      /(install|download)\s+(this\s+|the\s+|our\s+)?app/gi,
    ],
    title: {
      en: 'Asking to install AnyDesk / TeamViewer / APK',
      hi: 'AnyDesk / TeamViewer / APK install karwana',
    },
    explain: {
      en: 'Screen-sharing or unknown APK apps give the scammer full control of your phone, OTPs and banking apps.',
      hi: 'Screen-share ya anjaan APK app se scammer ko aapke phone, OTP aur banking apps ka poora control mil jaata hai.',
    },
  },
  {
    id: 'kyc_utility',
    weight: 48,
    patterns: [
      /\bkyc\b/gi,
      /electricity|bijli|power\s+(supply|connection)/gi,
      /disconnect(ed|ion)?/gi,
      /(account|card|sim|wallet)\s+(will\s+be\s+)?(blocked|suspended|frozen|deactivated|closed)/gi,
      /(pan|aadhaar)\s*(card)?\s*(update|link|expired|verify)/gi,
      /\bexpired?\b/gi,
    ],
    title: {
      en: 'KYC expired / Electricity disconnection',
      hi: 'KYC expire / Bijli connection kaatna',
    },
    explain: {
      en: 'Banks and electricity boards never threaten disconnection via SMS with a personal mobile number or link to call.',
      hi: 'Bank aur bijli vibhag kabhi personal number ya link wale SMS se connection kaatne ki dhamki nahi dete.',
    },
  },
  {
    id: 'lottery_task',
    weight: 48,
    patterns: [
      /lottery|lucky\s+draw|\bkbc\b|jackpot/gi,
      /congratulations|you\s+(have\s+)?won|\bwinner\b|\bprize\b/gi,
      /part[\s-]?time|work\s+from\s+home|daily\s+(income|earn)/gi,
      /(youtube|instagram|telegram)[^.]{0,30}(like|task|subscribe|review)/gi,
      /\b(task|rating)\s+(job|work)/gi,
      /\brefund\b/gi,
      /rewards?\b/gi,
    ],
    title: {
      en: 'Lottery / Part-time task / Refund link',
      hi: 'Lottery / Part-time task / Refund link',
    },
    explain: {
      en: 'Free money, "like & earn" YouTube tasks and surprise refunds are classic hooks. They end with you paying a "fee" or "deposit".',
      hi: 'Muft paisa, YouTube "like karo, kamao" tasks aur achanak refund — ye sab jaal hain. Aakhir mein aapse "fee" ya "deposit" maangi jaati hai.',
    },
  },
  {
    id: 'otp_share',
    weight: 55,
    patterns: [
      /\botp\b/gi,
      /\bcvv\b/gi,
      /card\s+(number|details)/gi,
      /net\s*banking\s+(password|id|login)/gi,
      /\bpassword\b/gi,
    ],
    title: {
      en: 'Asking for OTP / CVV / password',
      hi: 'OTP / CVV / password maangna',
    },
    explain: {
      en: 'No bank, police or company will ever ask you to share an OTP, CVV or password.',
      hi: 'Koi bhi bank, police ya company kabhi OTP, CVV ya password nahi maangti.',
    },
  },
  {
    id: 'pay_fee',
    weight: 40,
    patterns: [
      /safe\s+account|rbi\s+account|secure\s+account/gi,
      /(processing|verification|registration|clearance)\s+(fee|charge|amount)/gi,
      /security\s+deposit/gi,
      /pay\s+(a\s+)?(small\s+)?(fee|charges?|tax)/gi,
    ],
    title: {
      en: 'Pay a "fee" or move money to a "safe account"',
      hi: '"Fee" bharna ya "safe account" mein paisa daalna',
    },
    explain: {
      en: 'Government agencies never ask you to move money to a "safe" or "RBI" account. That account belongs to the scammer.',
      hi: 'Sarkari agency kabhi "safe" ya "RBI account" mein paisa daalne ko nahi kehti. Wo account scammer ka hota hai.',
    },
  },
  {
    id: 'urgency',
    weight: 18,
    patterns: [
      /\burgent(ly)?\b|immediately|right\s+now|\bturant\b|\babhi\b/gi,
      /\btonight\b|\btoday\b|within\s+\d+\s*(min|minutes|hours?|hrs?)/gi,
      /last\s+(chance|warning)|final\s+notice|expires?/gi,
    ],
    title: {
      en: 'Extreme urgency / countdown pressure',
      hi: 'Bahut jaldi / countdown ka dabaav',
    },
    explain: {
      en: 'Scammers rush you so you cannot think or ask family. Real institutions give you time.',
      hi: 'Scammer jaldbaazi karwate hain taaki aap soch na sakein ya family se na pooch sakein.',
    },
  },
  {
    id: 'secrecy',
    weight: 25,
    patterns: [
      /(don'?t|do\s+not|never)\s+(tell|inform|share\s+with)\s+(anyone|family|bank)/gi,
      /keep\s+(this\s+)?(secret|confidential)/gi,
      /kisi\s+ko\s+mat/gi,
      /stay\s+on\s+(the\s+)?(call|line)/gi,
    ],
    title: {
      en: 'Asks you to keep it secret / stay on call',
      hi: 'Baat chhupane / call par bane rehne ko kehna',
    },
    explain: {
      en: 'Isolation is a key "digital arrest" tactic. Hang up and talk to family right now.',
      hi: 'Akela rakhna "digital arrest" ki chaal hai. Call kaatiye aur abhi family se baat kijiye.',
    },
  },
  {
    id: 'link',
    weight: 20,
    patterns: [
      /https?:\/\/\S+/gi,
      /\b(bit\.ly|tinyurl\.com|t\.me|is\.gd|cutt\.ly)\/\S*/gi,
      /\b[\w-]+\.(xyz|top|click|online|site|info|live|buzz)\b\S*/gi,
    ],
    title: {
      en: 'Suspicious / shortened link',
      hi: 'Sandigdh / chhota kiya hua link',
    },
    explain: {
      en: 'Do not tap. Fake links copy real brand names to steal your UPI or bank login.',
      hi: 'Tap mat kijiye. Nakli link asli brand ka naam copy karke UPI ya bank login chura lete hain.',
    },
  },
]

/** The five chips shown to panicked users; each maps to a rule. */
export const CHIP_IDS: FlagId[] = [
  'upi_receive',
  'digital_arrest',
  'remote_app',
  'kyc_utility',
  'lottery_task',
]

export const CHIP_LABELS: Record<Lang, Record<string, string>> = {
  en: {
    upi_receive: 'Asking for UPI PIN / QR scan to RECEIVE money',
    digital_arrest: 'Police / CBI / Customs "Digital Arrest" video call',
    remote_app: 'Asking to install AnyDesk / TeamViewer / APK',
    kyc_utility: 'KYC expired / Electricity disconnection tonight',
    lottery_task: 'Lottery / Part-time YouTube task / Refund link',
  },
  hi: {
    upi_receive: 'Paise RECEIVE karne ke liye UPI PIN / QR scan',
    digital_arrest: 'Police / CBI / Customs "Digital Arrest" video call',
    remote_app: 'AnyDesk / TeamViewer / APK install karne ko bola',
    kyc_utility: 'KYC expire / Aaj raat bijli kat jaayegi',
    lottery_task: 'Lottery / Part-time YouTube task / Refund link',
  },
}

export type RiskLevel = 'safe' | 'caution' | 'extreme'

export interface Match {
  start: number
  end: number
  ruleId: FlagId
}

export interface Analysis {
  score: number
  level: RiskLevel
  flags: { rule: Rule; fromText: boolean; fromChip: boolean; hits: string[] }[]
  matches: Match[]
}

export function analyze(text: string, chips: FlagId[]): Analysis {
  const matches: Match[] = []
  const flags: Analysis['flags'] = []

  for (const rule of RULES) {
    const hits: string[] = []
    for (const re of rule.patterns) {
      re.lastIndex = 0
      for (const m of text.matchAll(re)) {
        if (m.index === undefined || !m[0]) continue
        matches.push({
          start: m.index,
          end: m.index + m[0].length,
          ruleId: rule.id,
        })
        const h = m[0].trim()
        if (!hits.some((x) => x.toLowerCase() === h.toLowerCase())) hits.push(h)
      }
    }
    const fromChip = chips.includes(rule.id)
    if (hits.length || fromChip) {
      flags.push({
        rule,
        fromText: hits.length > 0,
        fromChip,
        hits: hits.slice(0, 4),
      })
    }
  }

  let safe = 1
  for (const f of flags) safe *= 1 - f.rule.weight / 100
  const score = flags.length ? Math.round(100 * (1 - safe)) : 0
  const level: RiskLevel =
    score >= 60 ? 'extreme' : score >= 25 ? 'caution' : 'safe'

  flags.sort((a, b) => b.rule.weight - a.rule.weight)
  return { score, level, flags, matches: mergeMatches(matches) }
}

/** Sort and drop overlapping ranges so highlights render cleanly. */
function mergeMatches(ms: Match[]): Match[] {
  const sorted = [...ms].sort((a, b) => a.start - b.start || b.end - a.end)
  const out: Match[] = []
  for (const m of sorted) {
    const last = out[out.length - 1]
    if (last && m.start < last.end) {
      if (m.end > last.end) last.end = m.end
      continue
    }
    out.push({ ...m })
  }
  return out
}

export const WARNINGS: Record<Lang, string> = {
  en: 'STOP! This is a scam. You NEVER enter a UPI PIN or scan a QR code to receive money. No police officer will ever arrest you on a video call. Do not share any OTP. Cut the call immediately, take a deep breath, and dial 1 9 3 0.',
  hi: 'रुकिए! यह एक धोखाधड़ी है। पैसे लेने के लिए कभी भी UPI पिन नहीं डाला जाता और QR कोड स्कैन नहीं किया जाता। कोई भी पुलिस अधिकारी वीडियो कॉल पर गिरफ्तार नहीं करता। किसी को OTP मत बताइए। तुरंत कॉल काटिए, गहरी सांस लीजिए, और एक नौ तीन शून्य, 1930 पर कॉल कीजिए।',
}
