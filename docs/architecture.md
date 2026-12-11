# WhisperFlow — System Architecture

## Overview

WhisperFlow is a 7-layer system that transforms voice input into executed actions across
third-party tools. The architecture follows one principle: **voice in, actions out, nothing
lost.**

```
USER SPEAKS
     |
     v
[1. Client Layer] --> [2. Auth] --> [3. Voice & AI Pipeline] --> [4. Action Execution]
                                                                        |
                                                                        v
                                            [5. Data Stores] <-- [6. Billing]
                                                   |
                                            [7. Infrastructure]
```

---

## End-to-End Data Flow

**What happens when Sarah says "Move Acme to negotiation, they want 20% discount":**

```
Step 1: CAPTURE
  Sarah presses Ctrl+Space
  → Browser captures audio via Web Audio API (MediaRecorder)
  → Audio chunks stream to backend via WebSocket
  → Client shows waveform + "Recording..." indicator

Step 2: TRANSCRIBE
  → Backend receives audio chunks
  → Optional: RNNoise noise cancellation (P1)
  → Streams audio to Deepgram API via WebSocket
  → Deepgram returns word-by-word transcription with confidence scores
  → Backend streams words back to client via WebSocket
  → Client shows live transcription updating in real-time

Step 3: SILENCE DETECTED
  → 3 seconds of silence detected (audio level < threshold)
  → Recording stops automatically
  → Full transcript assembled: "Move Acme to negotiation they want 20% discount"

Step 4: CLASSIFY INTENT
  → Full transcript sent to Claude/GPT API
  → LLM prompt: "Classify this transcript's intent and rate confidence 0-1"
  → Response: { intent: "crm_update", confidence: 0.94 }
  → Confidence > 0.7 → proceed to field extraction
  → (If < 0.7 → default to dictation mode, skip to Step 7)

Step 5: EXTRACT FIELDS
  → Transcript + intent sent to Claude/GPT API
  → LLM prompt: "Extract CRM update fields from this transcript"
  → Response: {
      company: "Acme",
      deal_stage: "Negotiation",
      notes: "wants 20% discount",
      confidence_per_field: { company: 0.98, deal_stage: 0.95, notes: 0.92 }
    }
  → Post-extraction validation: required fields present, types correct

Step 6: PREVIEW & APPROVE
  → Action card rendered on client:
    "Update Salesforce: Acme → Negotiation | Notes: wants 20% discount"
    [Approve] [Edit] [Skip]
  → Sarah reviews, clicks Approve (or says "approve")

Step 7: EXECUTE ACTION
  → Backend receives approved action
  → Action router selects Salesforce integration
  → Salesforce API call: update Opportunity (Acme → Negotiation stage + notes)
  → Response: success/failure
  → Client shows toast: "Salesforce updated"
  → If failure: save to failed action queue, auto-retry with backoff

Step 8: SAVE TO HISTORY
  → Capture record saved to PostgreSQL:
    { transcript, intent, fields, action_target, status, timestamp,
      source_device, app_context, audio_file_url }
  → Audio file saved to object storage (S3/R2)
  → Search index updated for full-text search
```

---

## Layer 1: Client Layer

### Components

| Component | Technology | What It Does |
|-----------|-----------|-------------|
| **Web App** | Next.js 14 (App Router) | Main application — onboarding, history, settings, billing, team management |
| **Recording Widget** | React component (floating) | Overlay window that appears during recording — waveform, live transcription, action card |
| **Audio Capture** | Web Audio API + MediaRecorder | Captures microphone input, streams chunks via WebSocket |
| **Hotkey Listener** | Keyboard event handler | Global shortcut capture (Ctrl+Space or custom) for recording toggle |
| **Wake Word Detector** | Porcupine/Picovoice (P1) | Local wake-word detection ("Hey Whisper") for hands-free start |
| **Menubar Agent** | Electron/Tauri (V2) | Native desktop agent for true system-wide hotkey capture — future |

### Client State Management

```
React Context / Zustand Store
├── AuthState: { user, team, role, plan, token }
├── RecordingState: { isRecording, audioStream, duration, remainingTime }
├── TranscriptionState: { words[], liveText, confidence }
├── ActionState: { intent, fields, status, actionCard }
├── HistoryState: { captures[], filters, searchQuery }
└── SettingsState: { hotkey, language, vocabulary[], accessibility }
```

### Key Client-Side Decisions

- **Next.js App Router** — server components for static pages (plan selection, settings),
  client components for interactive features (recording, action cards)
- **WebSocket** for real-time transcription — HTTP polling would add unacceptable latency
  for word-by-word display
- **IndexedDB** for offline queue — stores up to 10 recordings when offline, auto-syncs
  on reconnect (feature 12.1)
- **CSS custom properties** for accessibility — high contrast, font size, reduce motion
  all controlled via root-level CSS variables (features 11.3, 11.4, 11.5)

---

## Layer 2: Authentication & Authorization

### Auth Flow

```
User clicks "Sign up with Google"
  → Redirect to Google OAuth consent screen
  → Google redirects back with authorization code
  → Backend exchanges code for access token + refresh token
  → Backend creates/finds user record in PostgreSQL
  → Backend issues JWT (access token: 15 min, refresh token: 7 days)
  → JWT stored in httpOnly cookie (not localStorage — XSS protection)
  → Client receives user profile + plan + team info
```

### Auth Providers

| Provider | Protocol | Covers |
|----------|----------|--------|
| **Email/password** | bcrypt hash + JWT | Universal fallback |
| **Google OAuth** | OAuth 2.0 / OpenID Connect | Startups, Google Workspace orgs |
| **Microsoft OAuth** | OAuth 2.0 / Azure AD | Office 365 sales teams |
| **GitHub OAuth** (P1) | OAuth 2.0 | Developer ICP #2 |

### Authorization Model

```
Roles:
├── free_user: 50 captures/month, dictation only, no integrations
├── pro_user: unlimited captures, action engine, integrations
├── team_member: same as pro, inherits team templates + vocabulary
└── team_admin: same as member + invite/remove, shared templates, dashboard

Permissions checked:
├── Can create capture? → check plan limits (Epic 8)
├── Can execute action? → check plan (free = no, pro/team = yes)
├── Can manage team? → check role (admin only)
└── Can access integration? → check plan + connected status
```

### Session Management

- **Access token:** 15-minute expiry, JWT in httpOnly cookie
- **Refresh token:** 7-day expiry, stored server-side in PostgreSQL
- **Session timeout handling (12.5):** Intercept 401 → show re-login modal overlay →
  refresh token → replay failed request. Component tree stays mounted, no state loss.

---

## Layer 3: Voice & AI Pipeline

This is the core intelligence — where voice becomes understanding. The AI pipeline runs
as a **dedicated FastAPI + LangGraph microservice** (Python), separate from the Node.js
API server. This separation allows independent scaling and uses Python's superior AI
tooling ecosystem.

> **Evolution note:** Originally designed as simple Claude API calls inside Node.js.
> Challenged with: *"So we are not using FastAPI or LangGraph?"* Valid — the AI
> pipeline is a multi-step workflow (classify → branch → extract → validate → route)
> that benefits from LangGraph's stateful graph model and Pydantic's typed validation.
> Phased approach: Week 1-2 start simple in Node.js, Week 3 extract to FastAPI +
> LangGraph microservice. Same work, better structure, zero timeline impact.

### Pipeline Architecture

```
Audio Input
    |
    v
[Noise Cancellation] ──(P1: RNNoise client-side WASM)──> cleaner audio
    |
    v
[Speech-to-Text] ──(Deepgram WebSocket API)──> words + confidence scores
    |
    v
┌───────────────────────────────────────────────────────┐
│  FastAPI + LangGraph Microservice (Python)             │
│                                                        │
│  [Classify Intent Node] ──(Claude API)──> intent + confidence
│       |                                                │
│       ├── confidence >= 0.7                            │
│       │       |                                        │
│       │  [Extract Fields Node] ──(Claude API)──> JSON  │
│       │       |                                        │
│       │  [Validate Node] ──(Pydantic)──> typed fields  │
│       │       |                                        │
│       │  [Match Templates Node] ──> custom template?   │
│       │       |                                        │
│       │  Return: { intent, confidence, fields }        │
│       │                                                │
│       ├── confidence 0.3-0.7                           │
│       │  [Dictation Node] ──> AI cleanup ──> clean text│
│       │                                                │
│       └── confidence < 0.3                             │
│          [Fallback Node] ──> clean text + "unsure" flag│
│                                                        │
│  Observability: LangSmith tracing on every LLM call    │
└───────────────────────────────────────────────────────┘
```

### Two-Phase Implementation

| Phase | When | AI Pipeline State |
|-------|------|------------------|
| **Phase A** | Week 1-2 | Simple Claude API calls inside Node.js — get the core loop working fast. Manual if/else branching. |
| **Phase B** | Week 3 | Extract AI logic into FastAPI + LangGraph microservice. Same prompts, same logic — now in a typed, observable, independently scalable service. |

### Technology Choices

| Component | Technology | Why |
|-----------|-----------|-----|
| **AI Service Framework** | FastAPI (Python) | Async native, Pydantic built-in for field validation, auto-generated OpenAPI docs, the Node.js API calls it via REST |
| **AI Workflow Engine** | LangGraph | Stateful graph for multi-step flows (classify → extract → validate → route). Built-in retry, fallback edges, conditional branching. Declarative, not spaghetti if/else |
| **Schema Validation** | Pydantic v2 | Typed models for each intent's field schema. Automatic validation, clear errors on missing/wrong fields. Matches our field extraction pattern perfectly |
| **Prompt Management** | LangChain | Prompt templates with variables, versioning. Swap prompts without code changes |
| **Observability** | LangSmith | Trace every LLM call — see input prompt, output, latency, token usage. Debug prompt quality. Essential for calibrating the 0.7 confidence threshold |
| **STT (Speech-to-Text)** | Deepgram Nova-2 | Best real-time WebSocket API, word-level confidence, ~200-300ms latency. AssemblyAI Universal-2 as fallback |
| **LLM** | Claude claude-sonnet-4-6 | Best instruction following for structured output. GPT-4o as fallback for cost optimization at scale |
| **Noise Cancellation** | RNNoise (client-side WASM) | Runs in browser, no server cost. P1 feature |
| **Wake Word** | Porcupine (Picovoice) | Local detection, no cloud call. P1 feature |

### LangGraph Flow Definition

```python
from langgraph.graph import StateGraph, END
from pydantic import BaseModel

class PipelineState(BaseModel):
    transcript: str
    user_vocab: list[str]
    custom_templates: list[dict]
    intent: str | None = None
    confidence: float = 0.0
    fields: dict | None = None
    output_text: str | None = None

# Define the graph
graph = StateGraph(PipelineState)

graph.add_node("classify", classify_intent)      # Claude API call
graph.add_node("extract", extract_fields)         # Claude API call
graph.add_node("validate", validate_fields)       # Pydantic validation
graph.add_node("match_template", match_template)  # Custom template matching
graph.add_node("dictation", dictation_cleanup)    # AI text cleanup
graph.add_node("fallback", fallback_handler)      # Low confidence handler

# Edges with conditions
graph.add_edge("classify", route_by_confidence)
graph.add_conditional_edges("classify", route_by_confidence, {
    "high": "extract",       # confidence >= 0.7
    "medium": "dictation",   # 0.3 - 0.7
    "low": "fallback"        # < 0.3
})
graph.add_edge("extract", "validate")
graph.add_edge("validate", "match_template")
graph.add_edge("match_template", END)
graph.add_edge("dictation", END)
graph.add_edge("fallback", END)
```

### How Node.js Calls the AI Service

```
Node.js API Server                    FastAPI AI Service
      |                                      |
      |-- POST /ai/process ----------------->|
      |   {                                  |
      |     "transcript": "Move Acme...",    |
      |     "user_vocab": ["Acme", ...],     |
      |     "custom_templates": [...]        |
      |   }                                  |
      |                                      |-- LangGraph pipeline runs
      |                                      |-- Claude API calls
      |                                      |-- Pydantic validation
      |                                      |
      |<-- 200 OK ---------------------------|
      |   {                                  |
      |     "intent": "crm_update",          |
      |     "confidence": 0.94,              |
      |     "fields": {                      |
      |       "company": "Acme",             |
      |       "deal_stage": "Negotiation",   |
      |       "notes": "wants 20% discount"  |
      |     },                               |
      |     "matched_template": null         |
      |   }                                  |
```

### Latency Budget

| Step | Target | Actual (estimated) |
|------|--------|-------------------|
| Audio capture → STT | < 300ms | ~200-300ms (Deepgram WebSocket) |
| STT → AI Service (network hop) | < 50ms | ~10-30ms (same region) |
| AI Service: classify + extract (combined) | < 1.5s | ~800-1200ms (Claude API, single combined call) |
| AI Service: validate + template match | < 50ms | ~10-20ms (local Pydantic + string match) |
| Response → Action card displayed | < 100ms | ~50ms (client-side render) |
| **Total: user stops speaking → action card visible** | **< 3s** | **~1.5-2.5s** |

The extra network hop to the FastAPI service adds ~10-30ms — negligible compared to
the LLM API call. And the LLM call itself is optimized by combining classification +
extraction into one prompt (saves ~500-800ms vs. two separate calls).

---

## Layer 4: Action Execution

### Router Architecture

```
Approved Action Card
    |
    v
[Action Router] ── switch on intent type
    |
    ├── crm_update ──> [Salesforce Adapter] or [HubSpot Adapter]
    ├── slack_message ──> [Slack Adapter] or [Teams Adapter]
    ├── create_task ──> [Jira Adapter] or [Linear Adapter] or [ClickUp Adapter]
    ├── schedule_meeting ──> [Google Calendar Adapter]
    ├── send_email ──> [Gmail Adapter] or [Outlook Adapter] (V1.1)
    └── webhook ──> [Generic Webhook POST]
```

### Integration Adapters

Each adapter follows the same interface:

```typescript
interface IntegrationAdapter {
  name: string;
  connect(oauthCode: string): Promise<ConnectionStatus>;
  disconnect(): Promise<void>;
  testConnection(): Promise<boolean>;
  getSchema(): Promise<FieldMapping[]>;      // available fields
  execute(action: ActionCard): Promise<ExecutionResult>;
}
```

### Integration Details

| Integration | Auth | Key API Calls | Error Handling |
|------------|------|--------------|----------------|
| **Salesforce** | OAuth 2.0 (Connected App) | Update Opportunity, Create Task, Log Activity | Token refresh, field validation errors, record locks |
| **HubSpot** | OAuth 2.0 | Update Deal, Create Task, Log Note | Token refresh, rate limiting (100 req/10s) |
| **Slack** | OAuth 2.0 (Bot token) | Post Message, List Channels, List Users | Channel not found, rate limiting |
| **Microsoft Teams** | OAuth 2.0 (Graph API) | Send Message, List Teams/Channels | Tenant permissions, rate limiting |
| **Jira** | OAuth 2.0 (Atlassian) | Create Issue, List Projects/Boards | Required field validation, project permissions |
| **Linear** | OAuth 2.0 | Create Issue (GraphQL mutation) | Team permissions, label validation |
| **ClickUp** (P2) | OAuth 2.0 | Create Task, List Workspaces/Lists | Rate limiting, workspace permissions |
| **Google Calendar** (P2) | OAuth 2.0 | Create Event | Attendee email resolution, time conflicts |
| **Webhook** (P2) | None (user-configured URL) | POST JSON payload | Timeout (10s), retry on 5xx |

### Retry Logic

```
On failure:
  ├── 4xx (validation error) → No retry. Show specific error. Save to failed queue.
  ├── 401 (auth expired) → Refresh OAuth token → Retry once → If still 401, show "reconnect" prompt
  ├── 429 (rate limited) → Wait Retry-After header duration → Retry
  └── 5xx (server error) → Exponential backoff: retry at 1s, 4s, 16s → After 3 failures, save to failed queue
```

---

## Layer 5: Data Stores

### PostgreSQL (Primary Database)

```
Schema:
├── users
│   ├── id, email, name, auth_provider, password_hash
│   ├── plan (free/pro/team), stripe_customer_id
│   ├── role (user/team_admin/team_member)
│   ├── team_id (nullable), settings (JSONB)
│   └── created_at, updated_at
│
├── teams
│   ├── id, name, admin_user_id
│   ├── plan_subscription_id
│   └── created_at
│
├── captures
│   ├── id, user_id, team_id (nullable)
│   ├── transcript (text), intent, confidence
│   ├── fields (JSONB), action_target, action_status
│   ├── audio_file_url, source_device, app_context
│   ├── word_confidences (JSONB) — for yellow highlight feature
│   └── created_at
│
├── action_templates
│   ├── id, user_id (nullable), team_id (nullable)
│   ├── name, intent_type, field_schema (JSONB)
│   ├── is_shared (boolean)
│   └── created_at
│
├── integrations
│   ├── id, user_id, provider (salesforce/hubspot/slack/etc.)
│   ├── access_token (encrypted), refresh_token (encrypted)
│   ├── field_mappings (JSONB), status (connected/disconnected/error)
│   └── connected_at, token_expires_at
│
├── failed_actions
│   ├── id, capture_id, user_id
│   ├── action_data (JSONB), error_reason, retry_count
│   └── created_at, last_retry_at
│
├── vocabularies
│   ├── id, user_id (nullable), team_id (nullable)
│   ├── words (text[])
│   └── updated_at
│
└── refresh_tokens
    ├── id, user_id, token_hash, expires_at
    └── created_at
```

### Object Storage (Audio Files)

| Provider | Use Case |
|----------|---------|
| **Cloudflare R2** (primary) | Audio file storage — S3-compatible, no egress fees |
| **AWS S3** (fallback) | Alternative if R2 has issues |

- Audio files stored as WebM/Opus (compressed) or WAV (uncompressed for reprocessing)
- Files keyed by: `{user_id}/{capture_id}/{timestamp}.webm`
- Retention: follows user's data privacy settings (30/60/90 days or forever)
- Encrypted at rest (AES-256)

### Search Index (History)

| Approach | When |
|----------|------|
| **PostgreSQL full-text search (tsvector)** | V1 — good enough for <100K captures per user |
| **Elasticsearch/Meilisearch** | V2 — if search performance degrades at scale |

V1 uses PostgreSQL's built-in full-text search — no additional infrastructure. A `tsvector`
index on the `transcript` column handles search queries efficiently for our scale.

---

## Layer 6: Billing (Stripe)

### Stripe Architecture

```
User Flow:
  Plan Page (7.1) → Stripe Checkout (hosted) → Webhook → Plan Activated

Stripe Objects:
├── Customer ← created on WhisperFlow signup
├── Subscription ← created on plan upgrade
│   ├── Price: pro_monthly ($20/mo) or pro_annual ($192/yr)
│   └── Price: team_monthly ($25/seat/mo) or team_annual ($240/seat/yr)
├── Invoice ← auto-generated by Stripe on each billing cycle
└── Webhook Events ← payment_intent.succeeded, subscription.updated, invoice.paid
```

### Usage Tracking

```
Capture counter:
├── Stored in PostgreSQL: captures_this_period (integer per user)
├── Incremented on each capture
├── Reset on billing period start (Stripe webhook: invoice.paid)
├── Centralized — counts across all devices (feature 8.1 challenge)
└── Checked before each capture: if count >= limit → block + show upgrade
```

### Plans

| Plan | Price | Limits | Features |
|------|-------|--------|----------|
| **Free** | $0 | 50 captures/month, 5 min max recording | Dictation only, no action engine, no integrations |
| **Pro** | $20/month ($16/mo annual) | Unlimited captures, 15 min max recording | Action engine, all integrations, custom vocabulary |
| **Team** | $25/seat/month ($20/seat annual) | Same as Pro per member | Shared templates, team vocabulary, admin dashboard |

---

## Layer 7: Infrastructure

### Deployment Architecture

```
                    ┌──────────────────┐
                    │   Cloudflare      │
                    │   CDN + DNS       │
                    └────────┬─────────┘
                             │
         ┌───────────────────┼───────────────────┐
         │                   │                   │
┌────────▼───────┐  ┌───────▼────────┐  ┌───────▼────────┐
│   Vercel        │  │  Railway       │  │  Cloudflare    │
│   (Frontend)    │  │  (API + AI)    │  │  R2 (Audio)    │
│   Next.js SSR   │  │               │  │  S3-compat     │
│   Static assets │  │  ┌───────────┐│  │                │
└─────────────────┘  │  │ Node.js   ││  └────────────────┘
                     │  │ Express   ││
                     │  │ WebSocket ││
                     │  └─────┬─────┘│
                     │        │      │
                     │  ┌─────▼─────┐│
                     │  │ FastAPI   ││
                     │  │ LangGraph ││
                     │  │ Python    ││
                     │  └─────┬─────┘│
                     └────────┼──────┘
                              │
              ┌───────────────┼───────────────┐
              │               │               │
        ┌─────▼─────┐  ┌─────▼─────┐  ┌──────▼──────┐
        │PostgreSQL  │  │ Deepgram  │  │ Claude API  │
        │(Neon.tech) │  │   API     │  │ (Anthropic) │
        └────────────┘  └───────────┘  └─────────────┘
```

### Technology Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Frontend hosting** | Vercel | Native Next.js support, edge functions, instant deploys, preview URLs |
| **API server** | Railway (Node.js Express) | Easy deployment, WebSocket support, auto-scaling |
| **AI service** | Railway (FastAPI + LangGraph, Python) | Dedicated AI pipeline — independent scaling, Python AI ecosystem |
| **AI workflow** | LangGraph + LangChain | Stateful graph for classify → extract → validate flow. Retry, fallback, conditional edges built-in |
| **AI observability** | LangSmith | Trace every LLM call — debug prompt quality, calibrate confidence threshold |
| **Schema validation** | Pydantic v2 | Typed field extraction models, automatic validation, clear error messages |
| **Database** | Neon (serverless PostgreSQL) | Serverless = scales to zero, branching for dev/staging, PostgreSQL-compatible |
| **Audio storage** | Cloudflare R2 | S3-compatible, zero egress fees (audio files are read-heavy) |
| **CDN** | Cloudflare | Free tier covers our needs, DDoS protection, DNS management |
| **STT API** | Deepgram Nova-2 | Best real-time WebSocket API, word-level confidence, competitive pricing |
| **LLM API** | Anthropic Claude (claude-sonnet-4-6) | Best instruction following for structured output (intent + field extraction) |
| **Payments** | Stripe | Industry standard, Checkout hosted page, webhooks, invoice generation |
| **Email** | Resend | Transactional emails (invites, password reset, export delivery), simple API |
| **Monitoring** | Sentry (errors) + Vercel Analytics (web vitals) | Error tracking + performance monitoring |

### WebSocket Architecture (Real-Time Transcription)

```
Client                     API Server                   Deepgram
  |                            |                           |
  |-- audio chunk (binary) --> |                           |
  |                            |-- audio chunk (binary) -->|
  |                            |                           |
  |                            |<-- word + confidence -----|
  |<-- word + confidence ------|                           |
  |                            |                           |
  |   (renders live text)      |                           |
  |                            |                           |
  |-- silence detected ------->|                           |
  |                            |-- close stream ---------->|
  |                            |                           |
  |                            |-- full transcript ------->| (to LLM)
  |<-- action card ------------|                           |
```

The API server acts as a **proxy** between the client and Deepgram. This keeps the
Deepgram API key server-side (never exposed to the browser) and allows us to:
- Add noise cancellation before forwarding to Deepgram
- Log audio for debugging (with user consent)
- Switch STT providers without client changes

---

## Architecture Diagram (Mermaid)

```mermaid
graph TB
    subgraph Client["Client Layer (Next.js on Vercel)"]
        UI[Web App UI]
        RW[Recording Widget]
        AC[Audio Capture<br/>Web Audio API]
        HK[Hotkey Listener]
        WW[Wake Word<br/>Porcupine - P1]
        IDB[IndexedDB<br/>Offline Queue]
    end

    subgraph Auth["Authentication"]
        GO[Google OAuth]
        MO[Microsoft OAuth]
        GH[GitHub OAuth - P1]
        JWT[JWT Session<br/>httpOnly Cookie]
    end

    subgraph API["Node.js API Server (Railway)"]
        WS[WebSocket Server<br/>Real-time Transcription]
        REST[REST API<br/>Express]
        AR[Action Router]
    end

    subgraph AI["FastAPI + LangGraph AI Service (Railway - Python)"]
        LG[LangGraph Pipeline]
        IC[Classify Intent Node<br/>Claude API]
        FE[Extract Fields Node<br/>Claude API]
        VL[Validate Node<br/>Pydantic]
        TM[Match Template Node]
        DC[Dictation Cleanup Node]
        LS[LangSmith<br/>Observability]
    end

    subgraph STT_Layer["Speech-to-Text"]
        NC[Noise Cancellation<br/>RNNoise - P1]
        STT[Deepgram Nova-2<br/>WebSocket API]
    end

    subgraph Actions["Action Execution Layer"]
        SF[Salesforce<br/>Adapter]
        HS[HubSpot<br/>Adapter]
        SL[Slack<br/>Adapter]
        MT[MS Teams<br/>Adapter]
        JI[Jira<br/>Adapter]
        LN[Linear<br/>Adapter]
        CU[ClickUp - P2]
        GC[Google Calendar - P2]
        WH[Webhook - P2]
    end

    subgraph Data["Data Stores"]
        PG[(PostgreSQL<br/>Neon.tech)]
        R2[Cloudflare R2<br/>Audio Files]
        FTS[Full-Text Search<br/>PG tsvector]
    end

    subgraph Billing["Billing Layer"]
        ST[Stripe]
        ST_CO[Checkout<br/>Hosted Page]
        ST_WH[Webhooks<br/>payment events]
        ST_INV[Invoices<br/>Auto-generated]
    end

    subgraph Infra["Infrastructure"]
        CF[Cloudflare CDN]
        VCL[Vercel<br/>Frontend Host]
        RY[Railway<br/>API + AI Host]
        SNTRY[Sentry<br/>Error Tracking]
        RSND[Resend<br/>Transactional Email]
    end

    %% User Flow — Recording
    HK -->|start recording| AC
    WW -->|"Hey Whisper"| AC
    AC -->|audio stream| WS
    WS -->|audio chunks| NC
    NC -->|clean audio| STT
    STT -->|words + confidence| WS
    WS -->|live transcription| RW

    %% AI Pipeline — FastAPI + LangGraph
    STT -->|full transcript| REST
    REST -->|POST /ai/process| LG
    LG --> IC
    IC -->|high confidence| FE
    IC -->|low confidence| DC
    FE --> VL
    VL --> TM
    TM -->|result| REST
    DC -->|clean text| REST
    IC --> LS
    FE --> LS

    %% Action Execution
    REST -->|approved action| AR
    AR --> SF
    AR --> HS
    AR --> SL
    AR --> MT
    AR --> JI
    AR --> LN
    AR --> CU
    AR --> GC
    AR --> WH

    %% Data Storage
    REST -->|save capture| PG
    REST -->|save audio| R2
    PG -->|search index| FTS
    AR -->|log action result| PG

    %% Auth
    GO --> JWT
    MO --> JWT
    GH --> JWT
    JWT --> REST

    %% Billing
    UI -->|subscribe| ST_CO
    ST_CO -->|payment event| ST_WH
    ST_WH -->|update plan| PG
    ST -->|generate| ST_INV

    %% Offline
    AC -->|if offline| IDB
    IDB -->|on reconnect| WS

    %% Infrastructure connections
    CF --> VCL
    CF --> RY
    REST --> SNTRY
    REST --> RSND
```

---

## Security Considerations

| Concern | Mitigation |
|---------|-----------|
| **API keys exposed** | All third-party API keys (Deepgram, Claude, Stripe) server-side only. Client never sees them. WebSocket proxy pattern for STT. |
| **Voice data privacy** | Audio encrypted at rest (R2 AES-256) and in transit (TLS). User controls retention (30/60/90/never). GDPR export available. |
| **OAuth tokens** | Stored encrypted in PostgreSQL (AES-256). Refresh tokens rotated on use. Access tokens short-lived (15 min). |
| **XSS protection** | JWT in httpOnly cookies (not localStorage). Content Security Policy headers. |
| **SQL injection** | Parameterized queries via ORM (Prisma/Drizzle). No raw SQL. |
| **Rate limiting** | Server-side per-user rate limits. Plan-tier-aware. 429 response with Retry-After. |
| **Webhook security** | Integration webhooks signed with HMAC. Incoming Stripe webhooks verified with signing secret. |

---

## Scaling Path (Beyond V1)

| When | Challenge | Solution |
|------|----------|---------|
| **1K users** | V1 architecture handles this easily | No changes needed |
| **10K users** | WebSocket connections at scale | Add connection pooling, consider Socket.io with Redis adapter |
| **50K users** | Database reads for history/search slow | Add read replicas, migrate search to Meilisearch |
| **100K users** | LLM API costs become significant | Fine-tune smaller model for intent classification, use Claude only for complex cases |
| **500K users** | Audio storage costs | Implement aggressive retention policies, compress to Opus |
| **1M users** | Everything | Kubernetes, microservices split, dedicated ML pipeline |

V1 architecture is designed for **1K-10K users** — which covers the first 1-2 years of growth.
Scaling decisions are deferred until they're needed, not pre-built.
