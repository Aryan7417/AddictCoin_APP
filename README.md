# Product

<!-- impeccable:product-schema 1 -->

## Platform

android

## Stack

Specified in `doc/PRD.md` and `doc/TRD.md` (no app scaffold in-repo yet):

- Mobile: React Native, TypeScript, React Navigation; native Android modules in Kotlin
- Device APIs: CameraX, SensorManager / Health Connect, Google Maps SDK / Fused Location Provider, UsageStatsManager
- Backend: Node.js, Express.js, TypeScript, MongoDB, Mongoose, JWT, REST `/api/v1`

## Users

Primary users are students and competitive-exam aspirants who need to study with a phone nearby and currently lose that time to social and entertainment apps.

Other audiences named in the PRD (college students more broadly, working professionals, anyone trying to cut social media) are secondary until a later phase.

The product is used on a personal Android phone. A registered account can be opened on more than one device; wallet and cloud settings sync, but permissions, installed apps, and access-control setup are per device.

## Product Purpose

AddictCoin is an Android-first gamified digital wellbeing app. Users complete productive activities to earn virtual coins, then spend those coins to open selected apps. Entertainment is gated behind earned access rather than behind a limit they can dismiss.

Success for the user is less unnecessary phone use, more completed study and movement, and a wallet they actually have to refill before opening controlled apps.

MVP success metrics named in the PRD (targets not yet set): daily active users, challenge completion, change in average daily screen time, coins earned and spent, study sessions completed, phone-free completions, day-7 retention.

## Positioning

Traditional screen-time tools track usage or set limits. AddictCoin’s claim is **earn your screen time**: four productive activities mint coins; selected apps cost coins; zero balance locks those apps until the user earns more.

Tagline: Earn Your Screen Time.

## Operating Context

- Single registered-user role: email signup, verification, login, logout, forgot/reset password, profile.
- Daily ritual: check the dashboard and wallet, run one or more earning activities, then spend coins on controlled apps.
- Device setup is a first-run job: pick installed apps, grant Android permissions (usage access, sensors, location, camera, and any access-control permission the implementation requires), and set per-app coin rates.
- Native work the UI must stay honest about: step sensor, GPS walking challenge, camera study session, usage monitoring, call-state for phone-free pauses, background recovery after restart.
- Wallet balance is a backend source of truth. Offline activity does not credit coins until the server validates it.
- Study-mode “screen off, camera still on” is not assumed. Android often cannot keep the camera running with the screen fully off; MVP fallback is a dimmed or minimal foreground session, pending a proof of concept.

## Capabilities and Constraints

MVP earning activities (exactly four):

1. Step counter — daily random step target; optional random public walking destination with GPS arrival.
2. Camera-based study mode — timed session with camera on; recordings are not stored or uploaded.
3. In-app Snake game — score-based coins with per-game and daily caps; server validates scores.
4. Phone-free challenge — default two hours; incoming and outgoing calls pause rather than fail the challenge; call audio is never accessed.

Wallet and access:

- One coin wallet per account: balance, total earned, total spent, immutable ledger.
- Spending is time-based in MVP (coins per minute, user-configurable per app). Reel-level charging is out of scope because third-party apps do not expose that.
- Zero balance restricts selected apps. The product must not claim tamper-proof blocking; Android and Play policy limit what a normal app can enforce.
- Duplicate rewards, client-side balance edits, and negative balances are invalid.

Confirmed undecided:

- Product UI language (English, Hindi, or bilingual) is not decided.
- Measurable launch targets for the PRD metrics are not set.
- Exact coin rates and reward numbers are user-configurable within server-enforced ranges; PRD tables are examples only.

## Brand Commitments

- Name: AddictCoin
- Tagline: Earn Your Screen Time.
- Category voice in the PRD: digital wellbeing, productivity, gamification — not wellness-spa or crypto-finance.
- No visual world is recorded here.

## Evidence on Hand

Planning documents only:

- `doc/PRD.md` — product requirements
- `doc/TRD.md` — technical design
- `doc/BDS.md` — MongoDB schema

There is no running app, UI, logo file, screenshot, testimonial, press, or usage data in this repository. Do not invent customers, results, or reviews.

## Product Principles

1. Access is earned, not permitted by default — productive work mints coins; entertainment spends them.
2. The wallet is honest — server-validated earnings and spends, no client-trusted balance, no duplicate rewards.
3. Device power is borrowed, not assumed — permissions are explicit, camera and location stay purpose-limited, blocking is best-effort under Android rules.
4. Study and movement are first-class jobs for the primary user; the Snake game is a capped alternate earner, not a farming loop.
5. Account data syncs; device capability does not — permissions and installed apps stay local.

## Accessibility & Inclusion

No product-specific accessibility standard was established. Android platform conventions apply until a requirement is set.
