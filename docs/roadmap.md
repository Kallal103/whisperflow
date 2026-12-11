# WhisperFlow V1 — Roadmap & Timeline

## Team & Capacity

**Team:** 4 full-stack engineers (E1, E2, E3, E4) + 1 QA (Q1)

**Capacity per engineer:** 5 productive hours/day x 5 days/week = 25 hours/week

> **Why 5 hours, not 6 or 8:** AI-assisted development shifts the work profile from
> writing (active, creative) to reviewing AI-generated output (passive, concentration-
> intensive). An engineer prompts AI for 1 hour but spends 3 hours reviewing 500 lines
> of generated code for correctness, security, and edge cases. Review fatigues faster
> than writing — after 3 hours of reviewing AI output, error-detection rate drops
> significantly. 8-hour day minus standups/Slack/reviews/breaks minus AI-review fatigue
> = 5 productive hours.

**Sizing in hours (AI-assisted):**
- S = 2-4 hours (~0.5 day)
- M = 4-8 hours (~1 day)
- L = 8-16 hours (~1.5-2 days)
- XL = 16-24 hours (~2.5-3 days)

**Total engineering capacity:** 4 engineers x 25 hours/week = 100 engineer-hours/week

**QA capacity:** 1 QA x 25 hours/week = 25 QA-hours/week (runs ~1 week behind engineering)

---

## Effort Budget — All 67 Features

### P0 Features (38 total — must ship)

| Epic | Features | Sizes | Est. Hours |
|------|----------|-------|-----------|
| 1. Onboarding | 1.1a(M), 1.2(S), 1.3(M), 1.4(M), 1.5(M) | 4M + 1S | 20 |
| 2. Voice Capture | 2.1(M), 2.2(L), 2.3(M) | 1L + 2M | 20 |
| 3. Action Engine | 3.1(XL), 3.2(L), 3.3(M), 3.4(L), 3.6(M) | 1XL + 2L + 2M | 48 |
| 4. Output & Editing | 4.1(M), 4.2(M), 4.3(S), 4.4(S), 4.5(S) | 2M + 3S | 16 |
| 5. History | 5.1(M) | 1M | 6 |
| 6. Settings | 6.1(M), 6.2(S), 6.3(M), 6.4(M) | 3M + 1S | 20 |
| 7. Billing | 7.1(S), 7.2(M), 7.3(M), 7.5(S) | 2M + 2S | 16 |
| 8. Usage Limits | 8.1(M), 8.2(S), 8.3(M) | 2M + 1S | 14 |
| 10. Integrations | 10.1(XL), 10.2(L) | 1XL + 1L | 36 |
| 11. Accessibility | 11.1(XL), 11.2(XL), 11.3(S), 11.4(S) | 2XL + 2S | 44 |
| 12. Error Handling | 12.1(M), 12.2(S), 12.3(M), 12.4(S), 12.5(S) | 2M + 3S | 18 |
| **P0 Total** | **38 features** | | **~258 hours** |

### P1 Features (20 total — should ship)

| Epic | Features | Sizes | Est. Hours |
|------|----------|-------|-----------|
| 1. Onboarding | 1.1b(S), 1.6(M) | 1M + 1S | 8 |
| 2. Voice Capture | 2.4(M), 2.6(L) | 1L + 1M | 18 |
| 3. Action Engine | 3.5(L), 3.7(S) | 1L + 1S | 14 |
| 5. History | 5.2(S), 5.3(S) | 2S | 6 |
| 6. Settings | 6.5(S), 6.6(M) | 1M + 1S | 8 |
| 7. Billing | 7.4(M) | 1M | 6 |
| 8. Usage Limits | 8.4(M) | 1M | 6 |
| 9. Teams | 9.1(L), 9.2(M), 9.3(M) | 1L + 2M | 24 |
| 10. Integrations | 10.3(M), 10.4(M), 10.5(M), 10.6(M) | 4M | 24 |
| 11. Accessibility | 11.5(S), 11.6(M) | 1M + 1S | 8 |
| **P1 Total** | **20 features** | | **~122 hours** |

### P2 Features (9 total — nice to have)

| Epic | Features | Sizes | Est. Hours |
|------|----------|-------|-----------|
| 2. Voice Capture | 2.5(M) | 1M | 6 |
| 5. History | 5.4(S), 5.5(S) | 2S | 6 |
| 9. Teams | 9.4(M) | 1M | 6 |
| 10. Integrations | 10.7(M), 10.8(L), 10.9(M), 10.10(M) | 1L + 3M | 30 |
| 12. Error Handling | 12.6(S) | 1S | 3 |
| **P2 Total** | **9 features** | | **~51 hours** |

### Grand Total

| Priority | Features | Hours | Cumulative |
|----------|----------|-------|-----------|
| P0 | 38 | ~258 | 258 |
| P1 | 20 | ~122 | 380 |
| P2 | 9 | ~51 | 431 |
| **All** | **67** | **~431** | |

### Capacity Budget (7 Weeks)

| Capacity | Hours |
|----------|-------|
| Total capacity: 4 engineers x 25 hrs/wk x 7 weeks | 700 |
| Minus Bug Fix Fridays (Weeks 2-5): 4 x 5 hrs x 4 weeks | -80 |
| Minus Week 6 QA hardening (mostly bug fixes) | -100 |
| Minus Week 7 launch prep, deploy, documentation | -100 |
| **Available for feature work** | **~420 hours** |

### What Ships in 7 Weeks

| Priority | Features | Hours | Ships? |
|----------|----------|-------|--------|
| P0 (38 features) | All 38 | 258 | **Guaranteed** |
| P1 (20 features) | All 20 | 122 | **Guaranteed** |
| P2 (8 of 9 features) | All except 10.9 Gmail/Outlook | 39 | **High confidence** |
| P2 deferred | 10.9 Gmail/Outlook (L = 12 hrs) | — | **V1.1** — heaviest P2, copy/paste works as fallback |
| **Total** | **66 of 67 features** | **~419 hours** | **Fits in 420 hours** |

**Total timeline: 7 weeks kickoff to V1 launch.**

---

## Phase Plan — 7 Weeks

> **Key structural decision:** Core loop ships in Week 1 so QA can start testing
> immediately. This gives us early signal on whether the product's core intelligence
> (intent classification, field extraction) actually works with real speech patterns —
> the riskiest part of the product. Finding issues in Week 2 is cheap; finding them in
> Week 5 is catastrophic.

### Phase 1: Demo-able Core Loop (Week 1)
> **Goal:** A user can log in, record voice, see live transcription, see an action card
> with detected intent, and approve it. Dictation mode works. This is the "holy shit"
> moment — rough but working.

| Engineer | Monday-Tuesday | Wednesday-Thursday | Friday |
|----------|---------------|-------------------|--------|
| **E1** | 2.1 Hotkey activation (M) | 2.2 Real-time waveform + live transcription (L) | 2.2 continued |
| **E2** | 2.3 Auto-stop on silence (M) | 3.1 Intent classifier — start (XL) | 3.1 continued |
| **E3** | 1.1a Auth: email + Google + Microsoft OAuth (M) | 1.2 Role selection (S) + 1.3 Mic permission + test (M) | 3.6 Dictation mode (M) |
| **E4** | 3.3 Action card preview (M) | 4.4 Copy/paste/insert (S) + 4.5 Approve shortcut (S) | 3.1 Intent classifier — assist E2 (XL) |
| **Q1** | Set up test environments, write test plans | Test auth flows (1.1a, 1.2) + mic test (1.3) | **Begin testing core loop end-to-end** |

**What's demo-able by Friday Week 1:**
- Log in → press hotkey → see waveform + live transcription → auto-stop
- Intent classified (dictation / CRM / email / task / slack)
- Action card shows intent
- Copy transcript or say "approve"
- Dictation mode pastes clean text

**What's NOT done yet (intentionally deferred):**
- Field extraction (action card shows intent but not structured fields)
- Action routing (approve doesn't call real APIs yet)
- Editing (can't edit transcript or action card fields)
- Tutorial, hotkey setup wizard, error handling

**Dependencies:**
- 2.2 (waveform) needs 2.1 (hotkey) — E1 builds sequentially Mon→Wed
- 3.1 (intent classifier) needs 2.2 (transcription output) — E2 starts Wed after E1 has transcript working
- 3.3 (action card) needs 3.1 (intent) — E4 starts with mock intent, E2 connects real classifier by Friday

**End of Week 1 milestone:** Core loop demo works. QA starts testing. **We know if the product's brain works.**

---

### Phase 2: Complete the Loop + QA Feedback (Week 2)
> **Goal:** Field extraction, action routing, editing, error handling — the core loop is
> now production-quality, not just a demo. QA is testing Week 1 output and filing bugs.
> **AI pipeline note:** Intent classifier + field extractor still run as simple Claude
> API calls inside Node.js this week. Week 3, E2 extracts them into the FastAPI +
> LangGraph microservice.

| Engineer | Monday-Tuesday | Wednesday-Thursday | Friday |
|----------|---------------|-------------------|--------|
| **E1** | 3.2 Field extractor (L) | 3.4 Action routing (L) | 3.4 continued |
| **E2** | 3.1 Intent classifier — finish + calibrate (XL) | 3.7 AI cleanup controls (S) + 1.4 Hotkey setup wizard (M) | Bug fixes from QA Week 1 feedback |
| **E3** | 4.1 Inline transcription editor (M) | 4.2 Voice-based correction (M) | 4.3 Action card field editing (S) + 1.5 Interactive tutorial (M) |
| **E4** | 12.1 No internet detection (M) | 12.3 Integration action failure (M) | 12.2 Bad audio handler (S) + 12.4 Mic lost (S) + 12.5 Session timeout (S) |
| **Q1** | **Test core loop from Week 1** — file bugs on intent accuracy, transcription quality, UX issues | Continue testing | Verify bug fixes + test editing flows |

**Key QA activities this week:**
- Test intent classifier with 50+ natural speech samples — does it get the right intent?
- Test transcription accuracy with different accents, speeds, background noise
- Test dictation mode — does cleanup work? Does paste work in different apps?
- File bugs with priority tags — engineers fix P0 bugs same week

**Dependencies:**
- 3.2 (field extractor) needs 3.1 (intent) — E2 finishes classifier Mon-Tue, E1 builds extractor on its output
- 3.4 (routing) needs 3.2 (fields) — E1 builds sequentially
- 4.2 (voice correction) needs 4.1 (editor) — E3 builds sequentially
- 12.3 (integration failure) needs 3.4 (routing) — E4 uses mock failures until routing is done

**End of Week 2 milestone:** Complete core loop — speak → classify → extract fields → preview → approve → execute (or dictate). All editing flows work. Error handling in place. QA has tested Week 1 output and bugs are being fixed. **This is the internal alpha.**

---

### Phase 3: Integrations + Billing + Settings (Week 3)
> **Goal:** Actions go to real CRMs. Users can pay. Product is personalized.
> QA continues testing previous phases + new features.

| Engineer | Monday-Tuesday | Wednesday-Thursday | Friday |
|----------|---------------|-------------------|--------|
| **E1** | 10.1 Salesforce integration — start (XL) | 10.1 continued | 10.1 continued |
| **E2** | 10.2 HubSpot integration (L) | **Extract AI pipeline to FastAPI + LangGraph microservice** (refactor — same logic, new structure) | 10.3 Slack integration (M) |
| **E3** | 7.1 Plan selection page (S) + 7.2 Stripe checkout (M) | 7.3 Subscription management (M) + 7.5 Invoice history (S) | 7.4 Usage dashboard (M) |
| **E4** | 6.1 Voice profile config (M) + 6.2 Hotkey customization (S) | 6.3 Integration management (M) | 6.4 Accessibility preferences (M) |
| **Q1** | Test billing end-to-end (plan → pay → manage → invoice) | Test Salesforce + HubSpot with real speech → action flow | Test settings changes persist + voice profile improves accuracy |

**Dependencies:**
- 10.1/10.2 (CRM integrations) need 3.4 (action routing) done — it is from Week 2
- 7.2 (Stripe) needs 7.1 (plan page) — E3 builds sequentially same day
- 6.3 (integration mgmt) ships alongside 10.1/10.2
- FastAPI extraction (E2 Wed-Thu) is a refactor — same prompts, same logic, moved from
  Node.js to Python service. Node.js API now calls FastAPI instead of Claude directly.

**End of Week 3 milestone:** Salesforce and HubSpot work end-to-end (speak → CRM updated). Users can pay. Settings personalized. AI pipeline now runs as dedicated FastAPI + LangGraph microservice. **This is the beta candidate.**

---

### Phase 4: History + Teams + Usage Limits + P1 Integrations (Week 4)
> **Goal:** Product has memory, multiplayer, guardrails, and broader integration coverage.

| Engineer | Monday-Tuesday | Wednesday-Thursday | Friday |
|----------|---------------|-------------------|--------|
| **E1** | 10.1 Salesforce — finish (XL) | 10.4 Microsoft Teams (M) | 10.5 Jira integration (M) |
| **E2** | 9.1 Team creation + invite (L) | 9.2 Shared action templates (M) | 9.3 Team admin dashboard (M) |
| **E3** | 5.1 Capture history list (M) | 5.2 Search (S) + 5.3 Filters (S) | 8.1 Free tier enforcement (M) |
| **E4** | 8.3 Rate limiting (M) + 8.2 Soft limit warning (S) | 1.6 Integration quick-connect (M) + 1.1b GitHub OAuth (S) | 6.5 Notification prefs (S) + 6.6 Data & privacy (M) |
| **Q1** | Test history + search + filters | Test teams (create, invite, join, roles, templates) | Test usage limits + rate limiting + free tier enforcement |

**Dependencies:**
- 9.2 (shared templates) needs 3.5 (custom templates) — build together as 9.2 since 3.5 is P1
- 5.1 (history) needs capture data from Week 1-2 (done)
- 8.1 (free tier) needs 7.1 (plan page) for upgrade CTA (done in Week 3)

**End of Week 4 milestone:** Full product with teams, history, billing, limits, 5 integrations (Salesforce, HubSpot, Slack, Teams, Jira). **Feature-complete for P0 + most P1.**

---

### Phase 5: Accessibility + Remaining P1s + Polish (Week 5)
> **Goal:** Accessibility pass, remaining integrations, polish for launch.

| Engineer | Monday-Tuesday | Wednesday-Thursday | Friday |
|----------|---------------|-------------------|--------|
| **E1** | 11.1 Full keyboard-free operation — start (XL) | 11.1 continued | 11.1 — finish |
| **E2** | 11.2 Screen reader support — start (XL) | 11.2 continued | 11.2 — finish |
| **E3** | 10.6 Linear integration (M) | 2.4 Noise cancellation (M) | 2.6 Voice-activated start (L) — start |
| **E4** | 11.3 High contrast (S) + 11.4 Font size (S) | 11.5 Reduce motion (S) + 11.6 Voice command palette (M) | 8.4 Audio length limits (M) + 3.5 Custom templates (L) — start |
| **Q1** | Accessibility testing: full VoiceOver walkthrough | NVDA testing + keyboard-free flow verification | Regression testing all Phase 1-4 features |

**Dependencies:**
- 11.1/11.2 (accessibility) touch all previous screens — must come after features are built
- 2.6 (wake phrase) needs 2.1 (hotkey system) done (Week 1)
- 3.5 (custom templates) feeds into 9.2 (shared templates, built in Week 4)

**End of Week 5 milestone:** All P0 and P1 features built. Accessibility pass complete. **Code-complete.**

---

### Phase 6: QA Hardening + Bug Fixes (Week 6)
> **Goal:** Stabilize everything. No new features — only fixes.

| Engineer | Monday-Tuesday | Wednesday-Thursday | Friday |
|----------|---------------|-------------------|--------|
| **E1** | Bug fixes from QA | Bug fixes | Bug fixes |
| **E2** | Bug fixes from QA | Bug fixes | Bug fixes |
| **E3** | Bug fixes + P2 if time (10.7 ClickUp, 5.4 Re-execute) | P2 continued | P2 continued |
| **E4** | Bug fixes + P2 if time (10.10 Webhook, 12.6 Concurrent device) | P2 continued | P2 continued |
| **Q1** | Full regression test: all 12 epics | Edge case testing + performance | Re-test all fixed bugs |

**End of Week 6 milestone:** All critical and major bugs fixed. P2 features if capacity allows. **Code freeze.**

---

### Phase 7: Launch Prep + Deploy (Week 7)
> **Goal:** Ship it.

| Engineer | Monday-Tuesday | Wednesday-Thursday | Friday |
|----------|---------------|-------------------|--------|
| **E1** | Deploy to production | Monitor + hotfix if needed | Launch support |
| **E2** | Deploy to production | Monitor + hotfix if needed | Launch support |
| **E3** | README + documentation | Remaining P2s if time | Launch support |
| **E4** | README + documentation | Remaining P2s if time | Launch support |
| **Q1** | Final sign-off | Smoke test production | Launch verification |

**End of Week 7: V1 LAUNCH**

---

## Bug Management Strategy — Fix As You Go

> **Principle: Never save bugs for the last week.** Accumulated bugs create a Week 6
> tsunami that's impossible to triage. Fix as you go.

### Bug Severity & Response Time

| Severity | Definition | When Fixed | Who Fixes |
|----------|-----------|-----------|-----------|
| **P0 Bug** | Core flow broken — user can't complete the main loop | **Same day.** Drop current work. | Nearest available engineer |
| **P1 Bug** | Feature works but has visible issues — wrong data, bad UX, edge case | **Friday of the same week** (Bug Fix Friday) | All engineers reserve Friday PM |
| **P2 Bug** | Cosmetic, minor UX, rare edge case | **Queued for Week 6** | Fixed during QA hardening phase |

### Weekly Rhythm

| Day | Engineers | QA |
|-----|----------|-----|
| Mon-Thu | Build new features for current phase | Test PREVIOUS week's features, file bugs |
| Fri | **Bug Fix Friday** — fix P1 bugs from QA | Re-test fixed bugs, continue testing |

### Bug Fix Budget (Already Baked Into Timeline)

| Source | Hours |
|--------|-------|
| Bug Fix Fridays (Weeks 2-5) | 4 engineers x 5 hours x 4 weeks = **80 hours** |
| Week 6 full QA hardening | 4 engineers x 25 hours = **100 hours** |
| **Total bug fix capacity** | **~180 hours** |

This is why the 7-week timeline works for ~431 hours of feature work at 100 hours/week
capacity — the "missing" hours are the bug fix budget.

### Why This Works

- **Week 2:** QA finds "intent classifier confused by questions" → E2 fixes Friday
- **Week 3:** QA finds "Salesforce field mapping wrong for custom fields" → E1 fixes Friday
- **Week 4:** QA finds "team invite email not sending" → E2 fixes Friday
- **Week 5:** QA finds "screen reader doesn't announce action card" → E2 fixes Friday
- **Week 6:** Only P2 cosmetic bugs remain → clean regression, no tsunami

---

## Dependency Map

```
Week 1                    Week 2                    Week 3
Auth (1.1a) ───┐
Mic test (1.3) ─┤
Hotkey (2.1) ───┼──► Voice Capture (2.2) ──► Intent Classifier (3.1) ──► Field Extractor (3.2) ──► Action Card (3.3) ──► Routing (3.4) ──► Salesforce (10.1)
Auto-stop (2.3)─┘                                                                                                                      ──► HubSpot (10.2)
                                                                                                                                       ──► Slack (10.3)

                          Dictation (3.6) ◄── Transcription (2.2)
                          Editor (4.1) ◄── Transcription (2.2)
                          Voice correction (4.2) ◄── Editor (4.1)

Week 3                    Week 4                    Week 5
Plan page (7.1) ──► Stripe (7.2)
                    Free tier (8.1) ──► Soft warning (8.2)

Salesforce (10.1) ──► Integration mgmt (6.3)
                  ──► Teams (10.4), Jira (10.5)

                                        Week 5
All features built ──────────────────► Accessibility audit (11.1, 11.2)
```

---

## Critical Path

The critical path (longest sequential chain — each step depends on the previous):

```
Hotkey (2.1) → Transcription (2.2) → Intent Classifier (3.1) → Field Extractor (3.2)
→ Action Card (3.3) → Action Routing (3.4) → Salesforce (10.1)
```

### Week-by-Week Critical Path Completion

| Feature | Size | Engineer | Completes | Week |
|---------|------|----------|-----------|------|
| 2.1 Hotkey activation | M | E1 | Mon-Tue | **Week 1** |
| 2.2 Waveform + transcription | L | E1 | Wed-Fri | **Week 1** |
| 3.1 Intent classifier | XL | E2 (+E4 Fri) | Started Wed Wk1, finished Tue Wk2 | **Week 2** |
| 3.2 Field extractor | L | E1 | Mon-Tue | **Week 2** |
| 3.3 Action card (connected) | M | E1 | Wed | **Week 2** |
| 3.4 Action routing | L | E1 | Thu Wk2 - Mon Wk3 | **Week 3** |
| 10.1 Salesforce integration | XL | E1 | Tue-Fri | **Week 3** |

**Critical path completes: End of Week 3.**

By Friday Week 3: a user can speak → WhisperFlow classifies intent → extracts fields →
shows action card → user approves → **Salesforce is actually updated.** The full promise
delivered.

**Everything after Week 3 is breadth, not core.** Weeks 4-7 add more integrations, teams,
accessibility, and polish — but the product's core value chain is complete.

### Early Warning System

Because QA starts testing at end of Week 1:
- **If intent classifier is struggling:** We know Week 2 (QA tests 50+ speech samples).
  Can reassign E3 or E4 to help E2.
- **If transcription quality is poor:** We know Week 2. Can switch transcription provider
  (Deepgram → AssemblyAI) before building on top of it.
- **If the critical path slips by 1 week:** We know by Week 3. Cut plan activates —
  drop P2s and lower P1s to stay on target.

**The riskiest work is done first and tested first.** No surprises at launch.

---

## What Gets CUT If We're 2 Weeks Behind

### Scenario: We're at the end of Week 4 but only have Week 2's output

**Cut Plan — Triage in this order:**

#### Cut First: All P2 (9 features, ~51 hours saved)
- 2.5 Multi-language detection
- 5.4 Re-execute past action
- 5.5 Export history
- 9.4 Shared vocabulary
- 10.7 ClickUp integration
- 10.8 Google Calendar
- 10.9 Gmail/Outlook
- 10.10 Webhook
- 12.6 Concurrent device conflict

**Impact:** Minimal. No user-facing workflow is broken. These are all V1.1 features.

#### Cut Second: Lower-priority P1s (~60 hours saved)
- 9.1, 9.2, 9.3 — **Entire Teams epic** (24 hours). Solo product still works. Teams is expansion, not core.
- 10.4 Microsoft Teams integration (6 hours). Slack covers messaging for now.
- 10.5 Jira integration (6 hours). Users can copy/paste task descriptions.
- 10.6 Linear integration (6 hours). Same — copy/paste works.
- 2.6 Voice-activated start (12 hours). Hotkey still works for everyone.
- 3.5 Custom action templates (12 hours). Built-in intents cover 80% of use cases.

**Impact:** Moderate. No integrations beyond CRM + Slack. No teams. No hands-free start. But the core loop (speak → understand → review → execute to Salesforce/HubSpot) still works for both ICPs.

#### Cut Third (emergency only): Defer P1 Accessibility (~8 hours)
- 11.5 Reduce motion
- 11.6 Voice command palette

**Impact:** Acceptable short-term. P0 accessibility (keyboard-free, screen reader, high contrast, font size) still ships. These are quality-of-life improvements on top of the accessible foundation.

#### NEVER Cut:
- Any P0 feature
- Salesforce or HubSpot integration (the product's reason to exist for ICP #1)
- Accessibility P0s (11.1, 11.2, 11.3, 11.4) — our brand identity
- Error handling P0s — users will lose data without them

---

## Timeline Summary

| Week | Phase | Milestone | QA Activity |
|------|-------|-----------|------------|
| **Week 1** | Demo-able Core Loop | Recording + intent + action card + dictation work | Starts testing core loop Friday |
| **Week 2** | Complete the Loop | Field extraction, routing, editing, error handling | Tests Week 1 output, files bugs, engineers fix same week |
| **Week 3** | Integrations + Billing + Settings | CRM works, users can pay, settings personalized | Tests billing + CRM end-to-end |
| **Week 4** | History + Teams + Limits | Memory, multiplayer, guardrails, 5 integrations | Tests teams, history, limits |
| **Week 5** | Accessibility + Polish | Full a11y pass, remaining P1s | Accessibility testing (VoiceOver, NVDA) |
| **Week 6** | QA Hardening | Bug fixes only (code freeze end of week) | Full regression, all 12 epics |
| **Week 7** | Launch Prep + Deploy | Deploy, monitor, documentation | Final sign-off, smoke test production |
| | | **V1 LAUNCH** | |

**Total: 7 weeks from kickoff to V1 launch** (at 5 productive hours/day per engineer).

**What ships:** 66 of 67 features — all P0 (38), all P1 (20), 8 of 9 P2s. Only Gmail/Outlook
integration deferred to V1.1 (copy/paste covers email workflow in the meantime).

**Key structural advantage:** QA tests from end of Week 1, not Week 3. This means:
- Intent classifier accuracy issues caught in Week 2 (cheap to fix)
- Core UX problems caught before we build 50 features on top of a broken foundation
- Engineers fix bugs in the same phase, not in a panic at the end

With the 2-week cut plan, the minimum shippable product (all P0s only) can be done in **~5 weeks** if everything goes wrong.
