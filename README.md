# GoldenHour 1930

An emergency co-pilot for Indian families facing UPI fraud, cyber fraud and "digital arrest" scams. It helps people check a suspicious message in seconds, reach only verified government and RBI channels, write a bank freeze letter and a 1930 evidence summary, and track their recovery case step by step.

The whole app runs in the browser. There is no backend, no login, no external API and no AI call. Everything a person types stays in their browser's `localStorage` on their own device.

## Features

- **Simulate Scam Demo**: one tap loads a realistic ₹14,500 "cashback, enter UPI PIN" scam and fills in every screen.
- **Panic screen**: two large action cards, "I just got scammed" and "Suspicious call or SMS?", plus a strip with the 1930 helpline, the cybercrime.gov.in portal and the RBI 3-working-day window.
- **Live Scam Detector**: a rule engine that runs offline (`src/lib/scam-engine.ts`) scores any pasted message from 0 to 100, highlights the exact risky phrases and explains each red flag. Five tap-to-report chips cover panicked callers. A loud spoken warning in English or Hindi uses the Web Speech API, and the warning text is shown on screen if the browser can't speak.
- **Golden-Hour Freeze Kit**: a one-tap `tel:1930` button, verified links to the Cyber Crime Portal, NPCI dispute redressal and RBI CMS, and a "first 10 minutes" checklist that is saved on the device.
- **60-Second Complaint Generator**: six fields produce a formal bank letter that cites the RBI customer-liability circular and asks for a freeze/lien, plus a structured 1930 evidence summary. The output can be copied, shared on WhatsApp or downloaded as a PNG evidence card drawn with HTML5 Canvas.
- **Recovery Case Tracker**: five persistent steps with timestamps and reference-number fields, an RBI CMS eligibility date 30 days after the bank notice, and a Reset / Clear Data button.
- **EN / Hinglish** interface toggle.

## Tech

TanStack Start (React 19) · Tailwind CSS 4 · lucide-react icons · sonner toasts · Web Speech API · HTML5 Canvas · localStorage. Deployed on Netlify.

## Run locally

```bash
pnpm install
pnpm dev          # http://localhost:3000
# or, with Netlify emulation:
netlify dev
```

## Project layout

```
src/lib/scam-engine.ts     Heuristic rules, weights, chip ids, spoken warning text
src/lib/complaint.ts       Bank list, form model, letter + evidence summary builders, working-day math
src/lib/evidence-card.ts   Canvas PNG renderer + download
src/lib/demo.ts            "Simulate Scam Demo" fixture
src/lib/i18n.ts            EN / Hinglish UI strings
src/components/goldenhour  Screens: Header, Hero, Detector, FreezeKit, ComplaintGenerator, CaseTracker, Footer
src/routes/index.tsx       Single page: state, persistence, demo + reset wiring
```

## Disclaimer

GoldenHour 1930 is an emergency utility tool. It is not affiliated with I4C, MHA, NPCI or RBI, and it does not file complaints for the user. It only connects people to the official portals.
