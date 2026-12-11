# WhisperFlow — Voice to Action

An AI voice product that turns speech into text and actions across the apps people already use.

**Live Prototype:** https://app-seven-lovat-49.vercel.app

## Key Product Bets

1. **Voice-to-Action, not Voice-to-Text** — We differentiate from Wispr Flow by turning voice into structured actions (CRM updates, tasks, Slack messages), not just transcription.
2. **Dual ICP strategy** — Sales teams fund the company (team purchases, measurable ROI). Accessibility users build the moat (fanatical loyalty, community, press).
3. **FastAPI + LangGraph AI pipeline** — Intent classification and field extraction run as a dedicated Python microservice, independently scalable from the Node.js API.
4. **Accessibility as identity** — Full keyboard-free operation, screen reader support, and voice-only flows are P0 features, not afterthoughts.
5. **Ship 66 of 67 features in 7 weeks** — Realistic capacity planning at 5 productive hours/day per engineer, with Bug Fix Fridays and QA from Week 1.

## Demo Credentials

- **Email:** `demo@whisperflow.ai`
- **Password:** `whisper123`

## Run Locally

```bash
cd app
npm install
npm run dev
# Open http://localhost:3000
```

## Prototype Flows

1. **Login** — demo@whisperflow.ai / whisper123
2. **Onboarding** — Role selection (Sales vs Accessibility), mic test, 3-step tutorial
3. **Voice Capture** — Record button, animated waveform, canned transcription appears word-by-word
4. **Action Card** — Parsed intent (CRM Update) + extracted fields, approve/edit/reject
5. **History** — 10 pre-loaded captures with intent badges, expandable details, search + filters
6. **Settings** — Voice profile, integrations (Salesforce/HubSpot/Slack), accessibility toggles
7. **Billing** — Free/Pro/Team plans, mock checkout, usage dashboard, invoice history
8. **Team** — Create team, invite members, admin dashboard, shared templates

## Docs

All documentation is in the `docs/` folder:

- `customer-profiles.md` / `.pdf` — ICP segments, anti-personas, GTM strategy
- `feature-list.md` / `.pdf` — 67 features across 12 epics, engineer-estimable
- `roadmap.md` / `.pdf` — 7-week timeline, 4 engineers + 1 QA, phase plan
- `architecture.md` / `.pdf` — 7-layer system architecture with FastAPI + LangGraph
- `promptlog.md` — Chronological AI prompt log (heavily weighted deliverable)

## Tech Stack (Prototype)

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- localStorage for state (no backend)
- All data is mocked
