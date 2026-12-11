# WhisperFlow — Customer Profiles & Targeting

> **Product scope:** WhisperFlow is **intentional voice input** — user presses a hotkey
> (or says a wake phrase) and speaks directly to the tool. It is NOT passive meeting
> recording, call transcription, or background listening. That's a different product
> (Otter, Fireflies, Gong) with different infrastructure, privacy, and consent
> requirements.

## Strategic Framing

**The core question:** How does a 5-person team compete with a $2B company?

**Answer: You don't.** You pick a wedge they can't or won't optimize for.

Wispr Flow is a **horizontal dictation tool** — it optimizes for general-purpose
voice-to-text across all apps for all users. Their moat is raw transcription quality,
broad integrations, and brand. Competing on those axes is suicide.

**WhisperFlow's wedge: Voice-to-*Action*, not just Voice-to-Text.**

The insight: dictation is a commodity (Whisper is open-source, Deepgram/AssemblyAI are
cheap). The real value is what happens *after* transcription — structuring, routing,
and executing voice input as **workflow actions**. Wispr gives you text in a text field.
WhisperFlow gives you a completed task.

This reframes the product from "better dictation" to "voice-native workflow automation"
and opens up verticals where structured output matters more than raw WPM.

---

## ICP Segments

### ICP 1 (Priority: HIGH) — "The Overloaded Operator"

**Who:** Sales reps, account executives, customer success managers, SDRs at **small and
mid-market B2B companies** (teams of 10-200 people where a team lead can swipe a credit
card — NOT enterprise orgs where IT controls tooling).

**Description:** These people spend 30-60% of their day on administrative busywork —
logging calls in Salesforce, writing follow-up emails, updating pipeline stages,
creating tasks in Jira/Linear. They talk to people all day but dread the data entry
that follows.

> **Boundary line vs. Call Center anti-persona:** Same job function (on calls, logging
> data), different buying motion. Our ICP buys bottom-up (team lead approves $20/seat).
> Call centers buy top-down (IT procurement, 6-month eval, locked-down desktops). The
> filter is org size and purchasing freedom, not job title.

**Jobs to Be Done:**
- After a call, log a summary + next steps into the CRM without opening it
- Draft a follow-up email in my voice/tone from a 10-second voice memo
- Update deal stage and add notes by speaking naturally ("Move Acme to negotiation,
  they want 20% discount, decision by Friday")
- Capture action items during a meeting and route them to the right tool (task tracker,
  CRM, calendar)

**Why They'd Pay (Pro: $20/month individual, Team: $25/seat/month):**
- Saves 45-90 min/day on CRM hygiene — that's 1-2 extra sales calls
- Sales leaders will buy this for teams because CRM data quality directly affects
  forecasting accuracy
- Clear ROI story: "If this saves each rep 1 hour/day, that's $X in recovered selling
  time per quarter"
- Current alternatives (manual entry, Otter.ai meeting bots) don't do the *action* part

**Why They'd Churn:**
- CRM integration breaks or is unreliable (Salesforce API changes, field mapping errors)
- Transcription accuracy isn't high enough for proper nouns (company names, product names)
- Their company switches CRMs
- Wispr Flow ships a CRM integration that's "good enough"

**Why This Segment Wins:**
- **High willingness to pay** — sales tools have proven budget lines
- **Team-sale dynamics** — one champion sells it to the whole team (land-and-expand)
- **Measurable ROI** — time saved and CRM completion rates are trackable
- **Underserved by Wispr** — Wispr puts text in a text field; it doesn't parse intent,
  extract fields, or push structured data to APIs

**V2 Expansion — Field/Mobile Use Cases (formerly ICP 3 "The Field Capturer"):**

> **Evolution note:** This was originally a separate ICP #3. Challenged with: *"isn't
> ICP 1 and ICP 3 the same segment?"* Valid — the core job is identical ("I observed/
> discussed something, now get it into the system"). The original split was padding to
> fill a "3-4 segments" request. Merged it here as a V2 expansion. Lesson: 3 honest
> segments > 4 padded ones. The same challenge also caught that ICP #1 looked too
> similar to the Call Center anti-persona — the fix was making the boundary explicit:
> buying motion (team lead swipes card vs. IT procurement), not job function.

The same "voice -> structured data" need exists for field professionals (real estate
agents, inspectors, insurance adjusters) who capture info on-site and need it in a
system later. This is the same segment with a different deployment context (mobile vs.
desktop). We folded it in rather than listing it separately because: (a) the core job
is identical, and (b) mobile-first development is out of scope for V1. Once the desktop
product is proven, expanding to mobile field use cases is a natural extension of this
ICP.

---

### ICP 2 (Priority: HIGH) — "The Injured Creator"

> **Evolution note:** Original version described this segment with abstract labels
> ("knowledge workers with RSI, carpal tunnel, tendinitis, or motor disabilities").
> Challenged with: *"I did not understand the ICP 2 segment, who are they actually?"*
> Rewrote to lead with concrete people instead of categories. Key reframe: "For these
> people, voice is the only way they can work" — this shifts our design priority from
> speed optimization to reliability-as-primary-input.

**Who:** People who **physically cannot type** (or can only type in limited amounts)
due to hand/wrist injuries or motor disabilities — and still need to do computer-based
work every day.

**Real examples:**
- A **software developer** with carpal tunnel from years of coding — still needs to
  write code, Slack messages, and PRs all day, but every keystroke causes pain
- A **writer or journalist** with RSI (repetitive strain injury) who can think and
  speak fine but can't type for more than 20 minutes without their wrists flaring up
- A **data analyst** recovering from wrist surgery who needs to keep working during
  3-6 months of rehab
- Someone with a **permanent motor disability** (limited hand mobility, tremors,
  partial paralysis) who needs voice as their primary way to operate a computer

**Description:** For Wispr Flow's typical user, voice is a nice speed boost. For these
people, **voice is the only way they can work.** That's a fundamentally different
relationship with the product. They've tried Dragon NaturallySpeaking ($500+), macOS
Dictation (unreliable), Talon Voice (powerful but brutal learning curve), and Wispr
Flow (optimized for convenience, not reliability-as-primary-input). None are built
for them. When voice is your only option, "95% accurate" isn't good enough — every
transcription error means reaching for the keyboard to correct it, which is the exact
thing that causes them pain.

**Jobs to Be Done:**
- Write code, emails, docs, and Slack messages entirely by voice with near-zero
  corrections needed
- Execute app commands by voice ("open file X", "switch to Slack", "send that message")
  to minimize hand usage
- Complete entire workflows without touching hardware: speak → voice-correct errors →
  say "approve" → done. This full hands-free flow is the wow factor and key
  differentiator for this ICP
- Maintain context-aware vocabularies (medical terms if I'm a doctor with RSI,
  code symbols if I'm a developer)
- Customize correction workflows so fixing errors doesn't require a keyboard

**Why They'd Pay ($20-30/month individual):**
- **This isn't optional for them** — it's the difference between working and not working
- Extremely high switching costs once they've built muscle memory and custom vocab
- Willingness to pay premium for reliability and low-error-rate output
- Current tools are either expensive (Dragon: $500+), janky (macOS Dictation), or not
  accessibility-focused (Wispr Flow)

**Why They'd Churn:**
- Accuracy regressions in a model update (trust is everything for this group)
- Lack of deep customization (personal dictionary, correction UX, command grammar)
- A competitor ships a meaningfully better accessibility-first experience
- macOS/OS-level improvements make built-in dictation "good enough"

**Why This Segment Wins:**
- **Fanatical loyalty** — these users become evangelists and community builders
- **High retention** — switching costs are enormous once workflows are customized
- **Moral high ground** — "built for accessibility" is a powerful brand position
- **Underserved by everyone** — Wispr Flow optimizes for convenience users, not
  accessibility-dependent users. Talon is powerful but has a brutal learning curve.
- **Press/story appeal** — "the voice tool that lets injured developers keep coding"
  writes itself

---

### ICP 3 (Priority: LOW/FUTURE) — "The Multilingual Communicator"

**Who:** Professionals who work across 2+ languages daily — international sales teams,
translators, bilingual support agents, immigrant professionals navigating English-
dominant workplaces.

**Description:** They think in one language, write in another, and constantly context-
switch. Current voice tools handle single-language well but struggle with mid-sentence
language switching, transliteration, and culturally-aware phrasing.

**Jobs to Be Done:**
- Dictate in my native language and have it output as professional English (or vice versa)
- Mix languages naturally in one utterance without breaking the transcription
- Maintain separate voice profiles/vocabularies per language
- Translate and localize on-the-fly for client communications

**Why They'd Pay ($15-20/month):**
- Saves significant time vs. dictate-then-translate workflows
- Higher output quality than raw machine translation (voice context helps)
- Growing segment as remote work globalizes teams

**Why They'd Churn:**
- Translation quality doesn't match dedicated translation tools
- Wispr Flow or Apple improves multilingual dictation significantly
- Language-specific competitors emerge in key markets

**Why This Segment is LOW Priority:**
- Wispr Flow already markets multilingual support as a feature
- Translation quality depends on LLM capabilities we don't control
- Hard to differentiate on this axis alone
- Better as a **feature** that strengthens other ICPs than as a standalone segment

---

## Anti-Personas: Who We Are NOT Targeting

> **Evolution note:** Original version was a dense table with one-line descriptions.
> Challenged with: *"Can you explain the anti-personas more clearly?"* Expanded each
> into plain-language descriptions with real-world examples. Added the four-question
> filter framework (Can we win? Can we sell? Can we build it? Will they pay?) to tie
> them together. Also added the explicit boundary note to #5 (Call Center) after the
> ICP overlap challenge revealed the line between our Sales ICP and this anti-persona
> was unclear.

**1. General "productivity hackers"**
People who type just fine but want to be 10% faster. They try every new tool and watch
"10x productivity" YouTube videos. This is exactly who Wispr Flow targets — they have
$280M to win this user. We'd be competing on raw dictation speed and polish, a fight
we lose with 5 people. **Can we win? No.**

**2. Enterprise IT buyers (Fortune 500)**
The procurement team at a company like JPMorgan or Pfizer buying software for 10,000+
employees. They'll ask: "Are you SOC 2 certified? HIPAA compliant? 99.9% SLA?" We
can't answer any of that with a 5-person team. These deals take 6-12 months of security
reviews, legal contracts, and pilot programs. We'd burn all our time selling instead of
building. **Can we sell? No.**

**3. Podcasters / content creators**
YouTubers, podcasters, journalists who record long audio and need transcripts or show
notes. They need a *different product* — long-form recording, editing, speaker labeling,
export to blog format. That's Otter.ai, Descript, Riverside territory. WhisperFlow is
real-time voice input while you work, not post-production transcription. Different
problem entirely. **Can we build it? Not without becoming a different company.**

**4. Casual consumers**
Regular people who occasionally dictate a text message or grocery list. Apple Dictation
and Google Voice Typing are **free** and built into every phone and laptop. A casual user
will never pay $20/month for something their device already does. There's no pain point
strong enough to justify the price. **Will they pay? No.**

**5. Call center agents**
Customer support reps at companies like Comcast or Delta handling hundreds of calls a
day. They already have dedicated tools (Gong, Dialpad, Five9) that their employer chose
and manages. The agent doesn't pick their own tools — IT does. Same enterprise sales
problem as #2, plus entrenched incumbents built exactly for this workflow. **Can we sell
or win? No on both.**

> **"But isn't this the same as ICP #1?"** No — the difference is buying motion. Our
> Sales ICP targets small/mid-market teams (10-200 people) where a team lead swipes a
> credit card. Call centers are 500+ seat operations where IT procurement controls every
> tool on a locked-down desktop. Same job function, different org size = completely
> different go-to-market.

> **The common filter:** Every anti-persona fails at least one of these tests:
> - **Can we win?** (No if Wispr/incumbents own the space)
> - **Can we sell?** (No if it requires enterprise procurement)
> - **Can we build it?** (No if it's a fundamentally different product)
> - **Will they pay?** (No if free alternatives are good enough)

---

## Priority Ranking & Reasoning

| Rank | Segment | Reasoning |
|---|---|---|
| **#1** | The Overloaded Operator (Sales/CS) | Highest WTP, team-sale dynamics, measurable ROI, clear differentiation from Wispr (action vs. text), budget already exists for sales tools. Field/mobile pros (formerly ICP 3) fold in as a V2 expansion — same core job, different platform. **This is our beachhead.** |
| **#2** | The Injured Creator (Accessibility) | Fanatical early adopters, incredible retention, powerful brand story, builds community moat. Many are developers who'll give us technical feedback and build integrations. **This is our soul.** |
| **#3** | The Multilingual Communicator | Real need but hard to differentiate. Wispr already plays here. Better as a feature than a segment. **This is a feature, not a market.** |

## Go-to-Market Implication

**Launch positioning:** "WhisperFlow — voice that *does things*, not just types things."

We lead with ICP #1 (Sales) for revenue and ICP #2 (Accessibility) for community and
brand. The sales motion for #1 funds the product; the community from #2 builds the
moat.

> **Evolution note:** The dual-ICP strategy was challenged with: *"Give me the
> justification of this."* Forced us to articulate why each ICP alone fails (Sales
> only = no moat, Accessibility only = no revenue) and how together they form a
> flywheel. This isn't hand-waving — the justification below is the defensible
> answer to "why not just pick one?"

### Why ICP #1 (Sales) Funds the Product

- Sales teams buy in **seats** — one champion gets their manager to buy 10-50 licenses
  at once. That's $150-$1,250/month from a single deal, not $20/month from one person.
- Sales leaders already have **budget lines for tools** (Gong, Outreach, Salesloft).
  "$20/seat for CRM hygiene" fits in existing spend — no new budget conversation needed.
- The ROI pitch is **math, not feelings**: "Your reps spend 1 hour/day on CRM data
  entry. At $50/hour loaded cost, that's $1,000/month per rep wasted. We cost $20/month
  per rep." Any sales VP will say yes.
- Sales cycles are **short** (days/weeks, not months) because individual teams can buy
  without enterprise procurement.
- **But Sales alone is fragile.** If Wispr Flow ships a Salesforce integration tomorrow,
  our Sales users might leave. We have no moat — just a feature lead.

### Why ICP #2 (Accessibility) Builds the Moat

- Accessibility users are **fanatical advocates**. When a tool is the reason you can
  still work, you tell everyone — Reddit, Twitter, disability community forums. Organic
  growth that costs us nothing.
- **Extreme switching costs.** Once they've built custom voice commands, personal
  dictionaries, and muscle memory, leaving is painful. Retention rates will be 95%+.
- Many are **developers and technical users** who will build integrations, write plugins,
  file detailed bug reports, and improve the product for free. Force multiplier for a
  5-person team.
- **Press loves this story.** "The voice tool built for people who can't type" gets
  coverage that no ad budget can match.
- It's a **moral position competitors can't fake.** Wispr can copy our Salesforce
  integration. They can't retroactively become "the accessibility-first voice tool" —
  that's an identity, not a feature.
- **But Accessibility alone doesn't scale fast.** Individual users at $20-30/month won't
  generate enough revenue to fund a 5-person team quickly.

### Why They Work Together

| | Sales (ICP #1) | Accessibility (ICP #2) |
|---|---|---|
| **Strength** | Fast revenue, team-sale dynamics | Loyalty, community, brand, press |
| **Weakness** | No moat — feature lead only | Slow revenue growth |
| **Covers the other's gap** | Funds development so we can invest in accessibility features | Creates brand differentiation that makes Sales users choose us over Wispr |

**The flywheel:**
1. Sales revenue -> funds engineering team
2. Engineering builds reliability + customization -> delights accessibility users
3. Accessibility community -> organic growth + brand credibility + press
4. Brand credibility -> makes Sales easier ("we're not just another tool, we're the
   voice company that actually cares about getting it right")
5. Repeat

**The alternative — picking just one — fails both ways:**
- Sales only = commodity product, one Wispr feature launch kills us
- Accessibility only = beloved product that runs out of money

> **TL;DR: Sales pays the bills, the accessibility community makes us irreplaceable.**
