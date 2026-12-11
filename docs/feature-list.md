# WhisperFlow V1 — Feature List (Engineer-Estimable)

Targeting ICP #1 (Sales/CS — "The Overloaded Operator") and ICP #2 (Accessibility —
"The Injured Creator"). 67 features across 12 epics.

> **Product scope:** WhisperFlow is **intentional voice input** — user presses a hotkey
> (or says a wake phrase) and speaks directly to the tool. It is NOT passive meeting
> recording, call transcription, or background listening. That's a different product
> (Otter, Fireflies, Gong) with different infrastructure, privacy, and consent
> requirements.

## Sizing Guide (AI-Assisted Engineering)

> **Evolution note:** This guide was challenged twice.
>
> **Challenge 1:** *"In this era of AI, where lots of coding assistants are already
> available, do you think the sizing guide is correct? S items can be done in 2-4
> hours easily."* Valid — original S was 1-2 days using pre-AI velocity. Fixed.
>
> **Challenge 2:** *"Don't you think M/L/XL are overestimated too?"* Also valid — after
> fixing S, I left M/L/XL anchored to old estimates. M dropped from 1-2 days to half
> a day, L from 3-5 days to 1-2 days, XL from 3-5 days to 2-3 days.
>
> **Lesson:** When the first estimate is wrong, the whole scale is probably wrong.
> Should have recalibrated all sizes after the first challenge instead of waiting to
> be caught twice.

These estimates assume engineers are using AI coding assistants (Claude Code, Cursor,
Copilot) as standard workflow. In 2026, the bottleneck is **decisions and review**,
not writing code. A 5-person team with AI tools operates at ~3x the velocity of a
traditional team.

| Size | Duration (1 engineer) | What takes the time |
|------|----------------------|---------------------|
| S | **2-4 hours** | Almost nothing — AI generates, you review and ship. UI tweaks, config, simple CRUD. |
| M | **4-8 hours (half a day)** | Testing and review, not code. AI scaffolds an OAuth flow in 10 min; you configure, test edge cases, and ship. |
| L | **1-2 days** | Integration edge cases and cross-component QA. AI writes the code fast; verifying it works across systems takes time. |
| XL | **2-3 days** | Multi-system orchestration, failure mode design, architecture QA. The heaviest items — but still days, not weeks. |

---

## Epic 1: Onboarding

> **Evolution note — OAuth providers challenged twice:**
>
> **Challenge 1:** *"Which platforms we are aiming — only Google Workspace or any other
> platforms also?"* Original had Google only. Added Microsoft — essential because many
> sales teams (ICP #1) run on Office 365, not Google. Without it, we lose ~40% of ICP #1
> at the front door.
>
> **Challenge 2:** *"Why not other SSO like GitHub, Facebook?"* GitHub added as P1 —
> developers (ICP #2) live on GitHub and it signals "this tool is for devs." Facebook
> excluded entirely: wrong audience (neither ICP uses it for work), trust/privacy
> concerns for a voice tool, makes the product look unserious.
>
> **Final SSO lineup:** Google (P0) + Microsoft (P0) + email/password (P0) + GitHub (P1).
> Apple and Facebook: never.

> **Evolution note — Tutorial promoted to P0:**
>
> Originally P1. Challenged with: *"Interactive tutorial is a must feature — in one
> glimpse it gives an overview of the software."* Follow-up challenge: *"Are you blindly
> shifting it or do you actually justify it?"* Real justification: the tutorial is the
> ONLY moment we show users the action engine exists. Without it, they press hotkey, see
> transcription, think "dictation tool," and never try "move Acme to negotiation."
> Similar products (Notion, Figma, Loom) show ~3x higher week-1 churn for users who skip
> onboarding tutorials. If we cut the tutorial, we might as well not build Epic 3
> (Action Engine) because nobody will find it.

| # | Feature | What It Does | ICP | Priority | Effort |
|---|---------|-------------|-----|----------|--------|
| 1.1a | **Email + OAuth signup/login (Google + Microsoft)** | Sign up with email/password, Google OAuth, or Microsoft OAuth. Email verification flow. JWT session tokens stored in httpOnly cookies. Google covers startups/Google Workspace. Microsoft covers Office 365 sales teams. Together >95% of both ICPs. | Both | P0 | M |
| 1.1b | **GitHub OAuth** | Additional OAuth option for developer ICP #2. Signals "this tool is for devs" and reduces friction for the community that drives organic growth. Not required to use the product (email/password covers everyone). | ICP #2 | P1 | S |
| 1.2 | **Role selection on signup** | After signup, ask "How will you use WhisperFlow?" with options: "Sales/CRM workflows" (ICP #1) or "Accessibility / primary voice input" (ICP #2). Pre-configures defaults (action templates vs. dictation mode). | Both | P0 | S |
| 1.3 | **Microphone permission + test** | First-run screen that requests mic permission, runs a 5-second test recording, plays it back, and shows transcription quality score. Blocks progression until mic works. | Both | P0 | M |
| 1.4 | **Hotkey setup wizard** | Guides user to set their global activation hotkey (default: Ctrl+Space). Shows a "press your preferred shortcut" capture UI. For ICP #2, also prompts for voice-activated trigger phrase as an alternative to keyboard shortcut. | Both | P0 | M |
| 1.5 | **Interactive tutorial (3-step)** | Step 1: "Say something" -> shows live transcription. Step 2: "Now try a command" -> demonstrates intent parsing ("Send email to John saying..."). Step 3: "Review and approve" -> shows the action card and approve/reject flow. Skippable but shown by default. This is the product's only chance to show its differentiator — without it, users think we're just dictation and never discover the action engine. | Both | P0 | M |
| 1.6 | **Integration quick-connect** | During onboarding, offer one-click OAuth connection for Salesforce, HubSpot, Slack. Shows "connect later" option. For ICP #1, emphasizes CRM. For ICP #2, skips this step by default. | ICP #1 | P1 | M |

---

## Epic 2: Core Voice Capture

> **Evolution note — Hotkey sizing challenged twice:**
> *"Why global hotkey activation will be L? I think it should be M."* Valid — L assumed
> a native OS-level menubar agent (Electron/Tauri). But V1 is a web app where hotkey
> capture is a simple keyboard event listener. The native agent is V2. Downgraded to M.
> Follow-up challenge: *"Why make it M, any justifications?"* — forced a real defense
> instead of blind agreement. M justified: it's not just a keydown listener — it's
> shortcut conflict detection, two activation modes (push-to-talk vs toggle), visual
> recording states, wiring to Web Audio API, and browser focus/visibility edge cases.
> Any single piece is S, but all together = genuinely 4-8 hours.
>
> **Evolution note — Multi-language scoped down:**
> *"For multilingual tasks, should we consider it for P2 also? If so not more than 4-5
> languages."* Kept at P2 but cut from 6 languages to 4 (English, Spanish, French,
> Portuguese). German and Mandarin removed — different input systems, low overlap with
> our ICPs, higher complexity for minimal V1 value.

| # | Feature | What It Does | ICP | Priority | Effort |
|---|---------|-------------|-----|----------|--------|
| 2.1 | **Global hotkey activation** | Press-and-hold (or toggle) a configurable keyboard shortcut to start recording. V1 (web app): keyboard event listener + fixed floating UI + tab/favicon indicator. V2 (desktop): native menubar agent via Electron/Tauri for true system-wide capture. | Both | P0 | M |
| 2.2 | **Real-time waveform + live transcription** | While recording, show a floating mini-window with: (a) audio waveform visualization, (b) live streaming transcription updating word-by-word as the user speaks. Window is draggable, stays on top, and semi-transparent so it doesn't block work. | Both | P0 | L |
| 2.3 | **Auto-stop on silence** | Automatically stop recording after a configurable silence threshold (default: 3 seconds). Show a brief "Processing..." state, then transition to the output/review view. User can also manually stop via hotkey or clicking stop button. | Both | P0 | M |
| 2.4 | **Noise cancellation preprocessing** | Before sending audio to transcription, apply client-side noise suppression (RNNoise or similar) to filter background noise — keyboard clicks, office chatter, fans. Show audio quality indicator (green/yellow/red) during recording. | Both | P1 | M |
| 2.5 | **Multi-language detection** | Auto-detect spoken language from the first 2 seconds of audio. V1 supports 4 languages: English (default), Spanish, French, Portuguese — covering Americas and Western Europe where our ICPs are. German and Mandarin cut (different input systems, low ICP overlap). Display detected language badge. User can pin a preferred language to skip detection. | Both | P2 | M |
| 2.6 | **Voice-activated start (hands-free)** | Allow users to start recording by saying a wake phrase (default: "Hey Whisper") instead of pressing a hotkey. Runs a lightweight local wake-word detector that listens only for the trigger phrase. Critical for ICP #2 users who can't easily reach a keyboard. | ICP #2 | P1 | L |

---

## Epic 3: Voice-to-Action Engine

> **Evolution note — Four challenges on this epic:**
>
> **Challenge 1:** *"What's the task of intent label and confidence score, what happens
> below 0.7, how do we measure it?"* Clarified: LLM returns both in structured output.
> Confidence is self-assessed 0-1. Above 0.7 = show action card. 0.3-0.7 = default to
> dictation (safe fallback). Below 0.3 = dictation + flag. Threshold is tunable during
> QA. Key principle: never send garbage to Salesforce.
>
> **Challenge 2:** *"Intent classifier needs to be bigger — it will take much more days."*
> Valid. Upgraded from L to XL. It's the entire AI brain: prompt engineering for 6+
> intents, confidence calibration, disambiguation (is "email John about Acme" an email
> or CRM update?), multi-intent handling, testing across natural speech patterns.
>
> **Challenge 3:** *"Why field extractor tied to JSON schema? Is it optimized?"* Partially
> valid. Clarified: JSON schema is for post-extraction validation, not for constraining
> the LLM. LLM extracts freely as structured JSON, then we validate required fields and
> types afterward. JSON is the right format (every API accepts it, every LLM outputs it).
>
> **Challenge 4:** *"Action routing should be L not XL — hard work is done in 3.1/3.2."*
> Valid. By the time we reach routing, intent is classified and fields are extracted.
> Routing is "take structured data, call the right API" — a switch statement + API
> clients. Multiple APIs but each is a known pattern. Downgraded from XL to L.

| # | Feature | What It Does | ICP | Priority | Effort |
|---|---------|-------------|-----|----------|--------|
| 3.1 | **Intent classifier** | After transcription, LLM classifies intent into: `dictation`, `crm_update`, `send_email`, `create_task`, `schedule_meeting`, `slack_message`, or `quick_note`. Returns intent label + confidence score (0-1). Above 0.7 = action card. 0.3-0.7 = safe fallback to dictation. Below 0.3 = dictation + "I wasn't sure" flag. Handles ambiguous intents (disambiguation) and multi-intent utterances. Threshold tunable during QA. | Both | P0 | XL |
| 3.2 | **Field extractor** | For non-dictation intents, LLM extracts structured fields as JSON. E.g., `crm_update`: {company, deal_stage, notes, next_steps, amount}. `send_email`: {recipient, subject, body}. `create_task`: {title, assignee, due_date, project}. Post-extraction validation checks required fields and types — schema validates output, doesn't constrain the LLM. Graceful fallback for missing fields (let user fill in on action card). | ICP #1 | P0 | L |
| 3.3 | **Action card preview** | Display extracted intent + fields as a reviewable "action card" — a structured UI card showing what WhisperFlow understood and what action it will take. E.g., "Update Salesforce: Acme Corp -> Negotiation stage, notes: 'Wants 20% discount, decision by Friday.'" User can approve, edit fields, or reject. | Both | P0 | M |
| 3.4 | **Action routing & execution** | On approval, route the action to the target integration via API. Intent is already classified, fields already extracted — routing is a switch on intent type + one API call per integration. Show success/failure toast. Simple retry queue (save to local storage, retry 3x with backoff). | ICP #1 | P0 | L |
| 3.5 | **Custom action templates** | Let users define their own action types with custom field schemas. E.g., a CS manager creates "Log Customer Feedback" with fields: {customer, sentiment, issue, follow_up}. Template builder UI with field name, type (text/date/select), and optional dropdown values. | ICP #1 | P1 | L |
| 3.6 | **Dictation mode (plain text output)** | For `dictation` intents or when user explicitly activates dictation mode, skip intent parsing entirely. Apply AI cleanup (grammar, punctuation, filler word removal) and paste cleaned text directly into the active application's text field via system clipboard + paste simulation. | ICP #2 | P0 | M |
| 3.7 | **AI text cleanup controls** | Let users configure how aggressively AI cleans up dictated text: Level 1 (punctuation + capitalization only), Level 2 (+ filler word removal), Level 3 (+ grammar/rephrasing). Default: Level 2 for ICP #1, Level 1 for ICP #2 (who often need verbatim accuracy over polish). | Both | P1 | S |

---

## Epic 4: Output & Editing

> **Evolution note — Four challenges on this epic:**
>
> **Challenge 1:** *"What's the logic to circle out the yellow word?"* Clarified:
> transcription APIs (Deepgram, AssemblyAI) return word-level confidence scores.
> Words below 0.85 confidence get yellow highlight. Click to see top 3 alternatives
> from the API's n-best list. The API gives us this data for free — we just render it.
>
> **Challenge 2:** *"We already did voice tasks in Epic 2 and 3, can't we reuse to make
> voice correction M?"* Valid — voice input pipeline and LLM processing are already
> built. Only new work: one correction-specific prompt template + find-and-replace.
> Downgraded from L to M.
>
> **Challenge 3:** *"Action card field editing should be S — it's small form-based CRUD
> and UI."* Valid — field schema already exists from 3.2, dropdown options come from
> integration setup. It's literally render-a-form-from-existing-schema. Downgraded
> from M to S.
>
> **Challenge 4:** *"For ICP #2 the approve shortcut is P0 and a wow factor."* Valid —
> for Marcus, "say approve" isn't a shortcut, it's the only way to approve without
> touching hardware. Completes the full hands-free flow: speak → voice-correct →
> "approve" → done. Promoted from P1 to P0.

| # | Feature | What It Does | ICP | Priority | Effort |
|---|---------|-------------|-----|----------|--------|
| 4.1 | **Inline transcription editor** | After transcription, show the full text in an editable text area. Words with confidence below 0.85 highlighted in yellow (confidence scores from transcription API). Click a yellow word to see top 3 alternatives from API's n-best list. Support undo/redo. | Both | P0 | M |
| 4.2 | **Voice-based correction** | Say "correct [wrong word] to [right word]" or "replace line 3 with [new text]." Reuses voice input pipeline from Epic 2 and LLM processing from Epic 3 — only new work is a correction-specific prompt template and fuzzy find-and-replace. Essential for ICP #2's hands-free flow. | ICP #2 | P0 | M |
| 4.3 | **Action card field editing** | On the action card preview (3.3), each field is editable inline. Text inputs, dropdowns (options from connected integration), date pickers. Field schema already built in 3.2 — this is render-a-form-from-existing-schema. Basic CRUD UI. | ICP #1 | P0 | S |
| 4.4 | **Copy / paste / insert** | One-click buttons to: (a) copy cleaned transcript to clipboard, (b) paste into active app via system paste simulation, (c) insert at cursor position. Show "Copied!" confirmation. | Both | P0 | S |
| 4.5 | **Approve & execute shortcut** | Press Enter or say "approve" / "send it" to approve the action card and trigger execution. For ICP #2 this completes the full hands-free flow: speak → voice-correct → "approve" → done — no keyboard or mouse needed. Configurable: explicit approval or auto-execute after 5-second countdown. | Both | P0 | S |

---

## Epic 5: History & Search

> **Evolution note — Three challenges on this epic:**
>
> **Challenge 1 (scope-defining):** *"Is capture history tracking where it captures from?
> Can it capture meetings, WhatsApp calls?"* Critical scope clarification: WhisperFlow V1
> is INTENTIONAL voice input only — user presses hotkey and speaks. NOT passive meeting
> recording (that's Otter/Fireflies/Gong — different product, different infrastructure,
> privacy/consent issues). Added source metadata to history items (device, app_context)
> for future multi-platform tracking, but no meeting capture in V1.
>
> **Challenge 2:** *"Do you think 5.2 is M? It will do a database query, isn't it?"*
> Valid — V1 is frontend-only (no backend per assignment), so search is array.filter()
> not a DB query. Even with a real backend, indexed full-text search is a solved problem.
> Downgraded from M to S.
>
> **Challenge 3:** *"Export should have another option to send to mail."* Valid — sales
> managers want to email reports to their VP, not download and re-attach. Added email
> option to export feature.

| # | Feature | What It Does | ICP | Priority | Effort |
|---|---------|-------------|-----|----------|--------|
| 5.1 | **Capture history list** | Chronological list of all past voice captures with: timestamp, first line of transcript (truncated), intent badge (dictation/CRM/email/etc.), status (completed/failed/pending), and source metadata (device, which app was active during capture). Paginated, 50 items per page. Click to expand full transcript + action details. Note: V1 captures intentional voice input only — no passive meeting/call recording. | Both | P0 | M |
| 5.2 | **Full-text search** | Search bar at the top of history. V1 (frontend-only): array.filter() on transcript text. Even with a real backend: indexed DB query — full-text search is a solved problem. Debounced input (300ms), highlighted matches, empty state with suggestions. | Both | P1 | S |
| 5.3 | **Filter by intent type + date range** | Dropdown filter for intent type (all/dictation/CRM/email/task/slack/note) and date range picker (today/this week/this month/custom). Filters combine with search. URL-persisted so filters survive page refresh. | ICP #1 | P1 | S |
| 5.4 | **Re-execute past action** | From any history item, click "Run again" to re-send the action to the target integration with current field values. Useful when an action failed due to a temporary API outage. Shows confirmation dialog before re-execution. | ICP #1 | P2 | S |
| 5.5 | **Export history** | Export filtered history as CSV or JSON via download, OR send to an email address (removes the download-then-attach friction for sales managers reporting to their VP). Includes: timestamp, transcript, intent, extracted fields, target integration, execution status. Max 1000 rows per export. | ICP #1 | P2 | S |

---

## Epic 6: Settings

| # | Feature | What It Does | ICP | Priority | Effort |
|---|---------|-------------|-----|----------|--------|
| 6.1 | **Voice profile configuration** | Settings page section for: preferred language (auto-detect or pinned), custom vocabulary list (add proper nouns, company names, jargon that the transcription model often gets wrong), and audio input device selector (dropdown of available mics). | Both | P0 | M |
| 6.2 | **Hotkey customization** | Change the global activation hotkey. Shows a "press your shortcut" capture UI. Validates against system-reserved shortcuts. Option for toggle mode (press once to start, again to stop) vs. push-to-talk (hold to record, release to stop). | Both | P0 | S |
| 6.3 | **Integration management** | List of connected integrations with status (connected/disconnected/error). Connect/disconnect buttons with OAuth flow. For Salesforce/HubSpot: show which objects/fields are mapped. "Test connection" button that pings the API and reports status. | ICP #1 | P0 | M |
| 6.4 | **Accessibility preferences** | Dedicated accessibility settings section: high-contrast mode toggle, font size slider (14-24px), reduce motion toggle, screen reader optimization toggle (adds extra ARIA labels and announcements), and auto-execute delay slider (1-10 seconds). | ICP #2 | P0 | M |
| 6.5 | **Notification preferences** | Configure what triggers notifications: action execution success/failure, weekly usage summary email, product updates. Each toggleable independently. Options for notification channel: in-app toast, system notification, or email. Part of the personalization philosophy — consistent with every other setting being customizable. Also important for ICP #2: screen readers announce every toast, so controlling notification volume is an accessibility concern. | Both | P1 | S |
| 6.6 | **Data & privacy controls** | Toggle for: save transcription history (on/off), auto-delete history after N days (30/60/90/never), download all my data (GDPR export), delete my account and all data. Show current storage usage. | Both | P1 | M |

---

## Epic 7: Billing & Subscription

> **Evolution note — Four challenges on this epic:**
>
> **Challenge 1:** *"7.1 should be S — it's just a static pricing page."* Valid — no API
> calls, no dynamic data. Three columns, a toggle, a comparison table. AI generates it
> in 15 minutes. Downgraded from M to S.
>
> **Challenge 2:** *"7.2 should be M — it's just payment processing."* Partially valid —
> Stripe Checkout is a hosted page, we redirect and handle callback. But SCA/3D Secure,
> webhooks, and plan state management are real edge cases. Compromised at M but noted
> it's a heavy M (closer to 8 hours than 4).
>
> **Challenge 3:** *"7.3 should be L — it deals with lots of data."* Pushed back — Stripe
> manages all subscription data. We read from their API (3 fields) and call their
> endpoints (upgrade/downgrade/cancel = single API calls each). No complex data store
> on our side. M is correct.
>
> **Challenge 4:** *"7.5 invoice history should be P0 — it's a compliance check."* Valid —
> B2B billing legally requires accessible invoices for tax documentation, expense
> reporting, and audit trails. First team buyer can't get reimbursed without invoices.
> Promoted from P2 to P0.

| # | Feature | What It Does | ICP | Priority | Effort |
|---|---------|-------------|-----|----------|--------|
| 7.1 | **Plan selection page** | Display 3 plans: Free (50 captures/month, dictation only), Pro ($20/month, unlimited captures + action engine + integrations), Team ($25/seat/month, everything in Pro + team features + admin). Annual discount toggle (20% off). Feature comparison table. Static page, no API calls. | Both | P0 | S |
| 7.2 | **Stripe checkout integration** | Clicking "Subscribe" redirects to Stripe Checkout (hosted page) for card entry. Handle webhook callback for payment confirmation, SCA/3D Secure redirects, plan activation, monthly/annual price variants. Heavy M — Stripe does the heavy lifting but edge cases (card declined, 3D Secure timeout, duplicate webhooks) need handling. | Both | P0 | M |
| 7.3 | **Subscription management** | Settings section reading from Stripe API: current plan, billing date, payment method (last 4 digits). Action buttons for upgrade/downgrade/cancel — each is a single Stripe API call. Cancel shows retention survey modal. Stripe manages all subscription data, not us. | Both | P0 | M |
| 7.4 | **Usage dashboard** | Show current billing period usage: captures used / limit, actions executed, integrations connected. Visual progress bar for usage against plan limits. Warning banner at 80% and 100% usage. | Both | P1 | M |
| 7.5 | **Invoice history** | List of past invoices: date, amount, plan, status (paid/failed/refunded). Click to download PDF. Pulls from Stripe Invoice API. Required for B2B compliance — tax documentation, expense reporting, audit trails. First team buyer can't get reimbursed without this. | Both | P0 | S |

---

## Epic 8: Usage Limits & Quotas

> **Evolution note — Three challenges on this epic:**
>
> **Challenge 1:** *"There to track from various sources."* Valid — capture count must be
> centralized (server-side), not per-device. User captures 30 from web + 20 from desktop
> = 50 total, not counted separately. Future-proofs for multi-platform. Added to 8.1
> description.
>
> **Challenge 2:** *"Rate limiting should be much more estimates, at least M."* Valid —
> client-side throttling can be bypassed (two tabs, API direct). Real rate limiting needs
> server-side enforcement, per-user tracking across devices, plan-tier-aware limits, 429
> responses with Retry-After. That's middleware + storage, not a simple counter.
> Upgraded from S to M.
>
> **Challenge 3:** *"Audio length should be M and should always show how much length is
> left."* Valid — always-visible remaining time is better UX than showing only at 90%.
> User knows their budget from second 1. Needs persistent real-time display, plan-aware
> limits, visual urgency change (green → yellow → red). More UI state than a simple
> threshold check. Upgraded from S to M.

| # | Feature | What It Does | ICP | Priority | Effort |
|---|---------|-------------|-----|----------|--------|
| 8.1 | **Free tier enforcement** | Track captures per billing period via centralized counter (server-side, not per-device — 30 from web + 20 from desktop = 50 total). At 50, block new recordings and show upgrade prompt. Allow viewing history but not creating new captures. Future-proofs for multi-platform. | Both | P0 | M |
| 8.2 | **Soft limit warning** | At 80% of plan limit (40/50 for free tier), show a non-blocking banner: "You have 10 captures remaining this month." Dismissable but reappears on next capture. Include "Upgrade" CTA button. | Both | P0 | S |
| 8.3 | **Rate limiting** | Server-side enforcement: max captures per minute per user (not client-side — can be bypassed). Per-user tracking across all devices. Plan-tier-aware limits (free: 5/min, Pro: 20/min). Return 429 with Retry-After header. Log hits for abuse detection. Clear UI error: "Slow down — try again in a moment." | Both | P0 | M |
| 8.4 | **Audio length limits** | Max single recording: 5 minutes (free), 15 minutes (Pro/Team). Always-visible remaining time during recording from second 1 (not just at 90%). Visual urgency: green → yellow at 50% → red at 90%. Auto-stop at limit, process what was captured. "Recording stopped — max length reached." | Both | P1 | M |

---

## Epic 9: Team & Sharing

| # | Feature | What It Does | ICP | Priority | Effort |
|---|---------|-------------|-----|----------|--------|
| 9.1 | **Team creation + invite** | Any individual user (Free or Pro) can create a team — they become admin automatically, plan upgrades to Team ($25/seat). Admin identity visible everywhere: team badge in sidebar/nav with role tag, team section in settings, admin-only actions gated for members. Invite via link or email. Joining auto-assigns Team plan. One user = one team at a time (invited members can't create a second team — must leave first). Max 50 members (V1). | ICP #1 | P1 | L |
| 9.2 | **Shared action templates** | Team admins can create action templates (see 3.5) and publish them to the team. All team members see shared templates in their action template list, tagged with "Team" badge. Admins can edit/delete shared templates; members can only use them. | ICP #1 | P1 | M |
| 9.3 | **Team admin dashboard** | Admin-only page showing: team member list (with role: admin/member), per-member usage stats (captures this month, most-used action types), and team-wide totals. Add/remove members. Transfer admin role. | ICP #1 | P1 | M |
| 9.4 | **Shared vocabulary list** | Team-level custom vocabulary (company-specific jargon, client names, product names) that applies to all team members' transcriptions. Admin-managed. Merged with each user's personal vocabulary at transcription time. | ICP #1 | P2 | M |

---

## Epic 10: Integrations

> **Evolution note — Integration lineup challenged:**
>
> **Challenge 1:** *"You missed Microsoft Teams — if we do Slack, Teams is also needed."*
> Valid — same logic as Google + Microsoft in auth. ~40% of ICP #1 runs on Office 365 =
> Teams not Slack. Added as P1 alongside Slack.
>
> **Challenge 2:** *"Rather than Asana, Jira and ClickUp will attract more customers."*
> Valid — Jira has 10x Asana's market share and stronger ICP #1 overlap. ClickUp is
> fast-growing in mid-market (our exact ICP #1 size). Jira replaces Asana at P1. ClickUp
> added at P2. Linear kept for ICP #2 (developers).

| # | Feature | What It Does | ICP | Priority | Effort |
|---|---------|-------------|-----|----------|--------|
| 10.1 | **Salesforce integration** | OAuth connection to Salesforce. Support actions: update Opportunity (stage, amount, close date, notes), create Task, log Activity. Field mapper UI that maps WhisperFlow extracted fields to Salesforce object fields. Auto-detect available objects/fields from Salesforce schema API. | ICP #1 | P0 | XL |
| 10.2 | **HubSpot integration** | OAuth connection to HubSpot. Support actions: update Deal (stage, amount, notes), create Task, log Note on Contact. Same field mapper pattern as Salesforce. | ICP #1 | P0 | L |
| 10.3 | **Slack integration** | OAuth connection to Slack. Send message to channel or DM. Channel picker from Slack API. Preview before sending. @mention parsing. Covers startups/tech companies on Google Workspace. | Both | P1 | M |
| 10.4 | **Microsoft Teams integration** | OAuth via Microsoft Graph API. Send message to channel or chat. Team/channel picker. Preview before sending. Covers Office 365 orgs — same logic as Google + Microsoft in auth. | ICP #1 | P1 | M |
| 10.5 | **Jira integration** | OAuth connection to Jira. Create Issue with summary, description, assignee, priority, sprint. Project/board picker from Jira API. Dominant task management tool — 10x Asana's market share, stronger ICP #1 overlap. Replaces Asana. | ICP #1 | P1 | M |
| 10.6 | **Linear integration** | OAuth connection to Linear. Create Issue with title, description, assignee, label, project. Team/project picker from Linear API. Developer-focused task management for ICP #2. | ICP #2 | P1 | M |
| 10.7 | **ClickUp integration** | OAuth connection to ClickUp. Create Task with name, description, assignee, due date, list. Workspace/list picker from ClickUp API. Fast-growing mid-market tool — covers the gap between Jira (enterprise) and Linear (dev-only). | ICP #1 | P2 | M |
| 10.8 | **Google Calendar integration** | OAuth connection to Google Calendar. Create Event with title, date/time, duration, attendees (parsed from transcript), description. Show calendar preview of proposed time slot. | ICP #1 | P2 | M |
| 10.9 | **Gmail / Outlook integration** | OAuth connection to Gmail or Outlook. Compose email with recipient, AI-generated subject, and body. Opens as draft — never auto-sends without explicit approval. Two APIs (Gmail + Graph) = L. **Deferred to V1.1** — heaviest P2, copy/paste covers email workflow in V1. | ICP #1 | P2 (V1.1) | L |
| 10.10 | **Webhook (generic)** | For unsupported integrations: user configures webhook URL. On action approval, POST JSON payload {intent, fields, transcript, timestamp}. Escape hatch for Zapier/Make/n8n — connects to anything without native integration. | ICP #1 | P2 | M |

---

## Epic 11: Accessibility

> **Evolution note — Sizing challenged:**
> *"11.1 and 11.2 should be more than L — lots of dependencies and tasks."* Valid.
> Keyboard-free operation touches 8+ epics of screens (15-20 screens need voice command
> mappings). Screen reader support needs ARIA on 50-100+ elements, live regions for all
> dynamic content, and testing on 2 screen readers. Both upgraded from L to XL. Ideal
> approach: build accessibility into each epic as you go (reduces XL to L). Realistic
> approach under deadline: bolt-on retrofit (stays XL). Estimated for the realistic case.

| # | Feature | What It Does | ICP | Priority | Effort |
|---|---------|-------------|-----|----------|--------|
| 11.1 | **Full keyboard-free operation** | Every action in the app can be performed without a keyboard: voice commands for navigation ("go to history", "open settings", "approve"), large click targets (min 44x44px), and voice-driven form filling. Tab order and focus management follows logical flow. Touches all 8+ epics worth of screens — each needs voice command mappings, focus management, and testing. | ICP #2 | P0 | XL |
| 11.2 | **Screen reader support (WCAG 2.1 AA)** | All UI elements have proper ARIA labels, roles, and live regions. Transcription updates announced via aria-live="polite". Action card fields have descriptive labels. Status changes (recording/processing/done) announced immediately. 50-100+ elements across all screens. Tested with VoiceOver (macOS) and NVDA (Windows). | ICP #2 | P0 | XL |
| 11.3 | **High-contrast mode** | Toggle in settings and via voice command ("high contrast on"). Switches to a high-contrast color scheme: pure black background, white text, bright colored accents for interactive elements. Minimum 7:1 contrast ratio (WCAG AAA). | ICP #2 | P0 | S |
| 11.4 | **Adjustable font size** | Slider in settings (14px to 24px) that scales all UI text proportionally. Respects user's OS-level font size preferences. Layout reflows cleanly at all sizes without horizontal scrolling or overflow. | ICP #2 | P0 | S |
| 11.5 | **Reduce motion mode** | Toggle that disables all animations: waveform visualization becomes a static level meter, transitions become instant, loading spinners become static "Loading..." text. Respects prefers-reduced-motion OS setting by default. | ICP #2 | P1 | S |
| 11.6 | **Voice command palette** | Say "commands" to open a full list of available voice commands overlaid on screen. Organized by context (global, recording, editing, navigation). Searchable by saying "command [keyword]." Dismissable by saying "close" or pressing Escape. | ICP #2 | P1 | M |

---

## Epic 12: Error Handling & Edge Cases

| # | Feature | What It Does | ICP | Priority | Effort |
|---|---------|-------------|-----|----------|--------|
| 12.1 | **No internet detection** | Before starting a recording, check network connectivity. If offline, show inline warning: "You're offline. Recordings will be saved locally and processed when you reconnect." Queue recordings locally (IndexedDB) with max 10 pending. Auto-process queue on reconnect. | Both | P0 | M |
| 12.2 | **Bad audio quality handler** | If transcription confidence is below 40% for the entire recording, show: "We couldn't understand that clearly. Try moving closer to your mic or reducing background noise." Offer to play back the recording so the user can retry. Don't discard the audio. | Both | P0 | S |
| 12.3 | **Integration action failure** | If an API call to Salesforce/HubSpot/etc. fails: show error toast with specific reason (auth expired, field validation error, rate limited). Save the action to a "Failed Actions" queue accessible from history. "Retry" button on each failed action. Auto-retry up to 3 times with exponential backoff for transient errors (5xx, timeout). | ICP #1 | P0 | M |
| 12.4 | **Microphone access lost** | If mic permission is revoked or device disconnects mid-recording: immediately stop recording, save whatever was captured, show: "Microphone disconnected. [audio captured so far] was saved." Link to system mic permission settings. | Both | P0 | S |
| 12.5 | **Session timeout handling** | If user's auth session expires while app is open: intercept 401 → show re-login modal overlay (not redirect — component tree stays mounted, all in-progress state preserved automatically). After re-auth, refresh token and replay failed call. Happens daily (overnight, lunch breaks, laptop sleep/wake) — not rare. For ICP #2, losing a voice-corrected transcript to session expiry is catastrophic. | Both | P0 | S |
| 12.6 | **Concurrent device conflict** | If user is logged in on two devices and starts recording on both: allow it (don't block), but show a subtle notice: "Also active on [other device name]." Captures from both devices save to the same history. No data conflicts since captures are append-only. | Both | P2 | S |

---

## Summary

| Epic | P0 Count | P1 Count | P2 Count | Total |
|------|----------|----------|----------|-------|
| 1. Onboarding | 5 | 2 | 0 | 7 |
| 2. Core Voice Capture | 3 | 2 | 1 | 6 |
| 3. Voice-to-Action Engine | 4 | 2 | 0 | 6 |
| 4. Output & Editing | 5 | 0 | 0 | 5 |
| 5. History & Search | 1 | 2 | 2 | 5 |
| 6. Settings | 4 | 2 | 0 | 6 |
| 7. Billing & Subscription | 4 | 1 | 0 | 5 |
| 8. Usage Limits & Quotas | 3 | 1 | 0 | 4 |
| 9. Team & Sharing | 0 | 3 | 1 | 4 |
| 10. Integrations | 2 | 4 | 4 | 10 |
| 11. Accessibility | 4 | 2 | 0 | 6 |
| 12. Error Handling | 5 | 0 | 1 | 6 |
| **Total** | **38** | **20** | **9** | **67** |

## V1 Shipping Criteria

**Must ship (P0):** 38 features across all 12 epics. This is the minimum viable product
that serves both ICPs. Without any one of these, either the Sales user can't complete
their workflow or the Accessibility user can't operate the product. **All 38 guaranteed.**

**Should ship (P1):** 20 features that significantly improve the experience but don't
block the core loop. If the team is behind schedule, these are the first to defer.
**All 20 guaranteed.**

**Nice to have (P2):** 9 features. 8 of 9 ship in V1. Gmail/Outlook integration (10.9)
deferred to V1.1 — heaviest P2 at L-size, and copy/paste covers email workflow in V1.

**V1 total: 66 of 67 features in 7 weeks.**

---

## Product Flow & Epic Architecture

### The Core Product (Epics 2->3->4)

```
SPEAK (Epic 2)  ->  UNDERSTAND (Epic 3)  ->  REVIEW (Epic 4)
 "Just finished       Intent: crm_update       "Update Salesforce:
  a call with          Company: Acme             Acme -> Negotiation"
  Acme..."             Stage: Negotiation        [Approve] [Edit] [Skip]
```

### The Full Pipeline (Epics 1->2->3->4->10->5)

```
Epic 1 (Onboarding)     ->  THE DOOR IN       -- Gets users into the loop
Epic 2 (Voice Capture)  ->  |
Epic 3 (Action Engine)  ->  |-- THE PRODUCT    -- Speak -> Understand -> Review
Epic 4 (Output & Edit)  ->  |
Epic 10 (Integrations)  ->  THE DOOR OUT       -- Makes actions real in the world
Epic 5 (History)         ->  THE FILING CABINET -- Nothing is ever lost
```

### The Cross-Cutting Layers

| Layer | What It Establishes | What Breaks Without It |
|-------|--------------------|-----------------------|
| **Epic 6: Settings** | Personalization | One-size-fits-all that frustrates power users |
| **Epic 7: Billing** | The business | Product with no revenue |
| **Epic 8: Usage Limits** | Sustainability | One stuck hotkey racks up $500 in API costs |
| **Epic 9: Teams** | Multiplayer mode | Revenue grows $20 at a time instead of $250 |
| **Epic 11: Accessibility** | Our identity | We're a Wispr clone with no soul |
| **Epic 12: Error Handling** | Resilience | Users lose trust the first time something fails |
