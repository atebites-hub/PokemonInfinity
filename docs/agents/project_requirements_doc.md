# Project Requirements Document: Ultimate Pokémon

This document outlines the high-level requirements, objectives, and scope for Ultimate Pokémon, serving as the foundation for all development. It defines user needs, core features, and boundaries to guide sprints and agents.

Contents
- Guidelines for Filling Out This Template
- Project Overview
- User Flows
- Tech Stack & APIs
- Core Features
- In-Scope vs Out-of-Scope Items
- Security, Privacy & Compliance
- Testing & Quality Gates
- Sprint Mapping (Summary)
- Documentation & Traceability
- Core Features — Detailed Requirements (world, entities, battles, encounters, items, capture, progression, party, economy, minting)
- Real Estate & Leasing; Governance; Seasonal/GPS Events; Tournaments
- P2P Networking & Sync
- Telemetry & Observability

---

## Project Overview
Ultimate Pokémon is a mobile-first PWA game that blends classic exploration and turn-based battles with a deep player-driven economy, user-generated content, and live events. It leverages Web Workers and HTML5 Canvas for responsive rendering, with optional decentralized layers for ownership, markets, and provenance. The goal is a living world that supports human and AI/bot participation while preserving fairness and scarcity.

Objectives and unique value:
- Late-game user-generated Pokémon with sprite generation (prototype), provenance metadata, and optional on-chain minting; players choose spawn locations, influencing local economies.
- Real estate and leasing for parcels/buildings; citizen staking and revenue sharing at the town level.
- AMM-style shop pricing and credits with batch settlement to cryptocurrency; arbitrage opportunities balanced by sinks and seasonal dynamics.
- Seasonal and GPS-locked events with esports/tournaments; bots permitted for economic activity but excluded from geo-locked events.

Non-functional requirements:
- Target 60 FPS on modern mobile; maintain smooth input and stable frame pacing.  
- Offline-first: all core gameplay works without network; syncing is eventual and conflict-resilient.  
- Privacy-first: no PII to external LLMs; sanitize all LLM outputs before display.  
- LLM reliability: strict sanitization, fallback providers, and latency budgets (cached <2s target).  
- Observability: gameplay/economy/settlement telemetry with dashboards and alerts.  
- Feature flags: networked and minting features require explicit user consent.

Assumptions: mobile-first browsers, Service Worker+IndexedDB available, HTTPS for WebLLM where required.  
Known Issues: WebGPU/LLM device variability; network fees/latency may affect on-chain operations.

Mermaid Diagram:
```mermaid
graph TD
  subgraph Client
    Player --> AppMain[Main Thread (Renderer/UI)]
    AppMain --> Canvas[HTML5 Canvas]
    AppMain -->|postMessage| Worker[Game Worker]
    Worker -->|serialize scene| AppMain
  end

  AppMain --> Explore[Explore]
  Explore --> Encounter[Encounter/Battle]
  Encounter --> Progress[Capture/XP/Items]
  Progress --> Generate[Generate/Mint]
  Generate --> Lease[Lease Land/Buildings]
  Lease --> Trade[Trade/Shop (AMM)]
  Trade --> Persist[Persist/Sync]

  subgraph Optional Layers
    AppMain -.-> Solana
    Worker -.-> Holochain
    AppMain -.-> IPFS
  end
```



---

## User Flows
1) Launch & Play
  - User launches PWA → Renderer and worker initialize → Cached assets/state load → Enter overworld.  
  - Movement via keyboard/touch → Worker updates state → Renderer draws via frame loop → Encounters trigger battle UI → Turn resolution → State update.

2) Wallet & Economy (opt-in)
  - User connects wallet (devnet) → Public key linked → Optional transactions (mint/list/settle) behind consent and flags.

3) Trading & P2P (opt-in)
  - Discover peer → Exchange proposals → Confirm trade/battle → Commit via off-chain state and/or on-chain settlement as needed.

4) Generative Minting (late-game)
  - Unlock generator → Enter prompt → Generate sprite (prototype) → Confirm mint → Create on-chain NFT with off-chain metadata → Link to profile.

5) Real Estate / Leasing
  - Inspect parcel → List or offer → Transfer deed on-chain → Update lease metadata off-chain → Revenue flows to owner and citizens per policy.

6) AMM Shop Purchase
  - Quote price via constant-product → Confirm swap → Debit credits → Batch settle to crypto on disconnect/schedule.

7) Seasonal / GPS Event
  - Event window → Enable spawns/quests → GPS validation for location-bound events → Rewards and badges → Leaderboards.

8) Tournaments
  - Register → Brackets/league → Finals (venue/virtual) → Prizes (crypto + NFTs) → Spectator mode.

9) Save/Load & Persistence
  - Auto-save on key milestones (encounter end, area transition) → Persist snapshot (position, party, inventory, flags) to local storage (IndexedDB) → On relaunch, load last good snapshot → If online and enabled, reconcile deltas with peer/state backends.

10) Asset Caching & Offline Behavior
  - First visit: service worker installs → Precache shell and critical assets → On-demand asset fetches are cached → Offline mode: serve from cache; fall back to placeholders for missing images → When back online, refresh assets and reconcile saves.

11) Admin & Governance (opt-in)
  - Admin opens dashboard → Views telemetry (economy, gameplay, errors) → Adjusts policy toggles (feature flags, rate limits) within safe bounds → Governance proposal created (if applicable) → Citizens stake/vote → Decision enacted after quorum and delay.

12) Error & Recovery
  - Failure to fetch assets → Use placeholders and queue retry/backoff → Failure to mint/settle → Roll back UI state, show actionable error, keep off-chain intent pending for retry → GPS validation fails → Prompt user, degrade to non-location content.

13) Capture Flow
  - Initiate capture → Choose ball tier → Apply capture roll (HP/status/ball/species factors) → Success: add to party or storage; Failure: feedback and retry options → Optional pity after repeated failures.

14) Items & Inventory
  - Acquire item (drop/quest/shop) → Inventory stacks/slots update → Use/Equip flow → Confirm for rare items → Held item equip/unequip with constraints → Effects apply in battle/field.

15) Progression & Badges
  - Battle completes → XP awarded → Level up (+moves prompt) → Badge quest/gym clear → Badge recorded → Unlock gates/facilities → Endgame unlock (e.g., creator tools) after Elite Four.

16) Party & Storage
  - Catch exceeds party cap → Route to storage → From menu/facility: deposit/withdraw/swap → Safe release with confirmation → Filters and search for large collections.

17) Marketplace (List/Buy/Auction/Offer)
  - List asset (set price/terms) → Discover listings → Buy flow (cost breakdown, fees/royalties) → Auction flow (bid/settlement) → Offer flow (negotiate/accept) → Post-trade receipt and portfolio update.

18) Citizen Staking (Player Governance)
  - Stake to join citizen pool → View proposals → Vote (quorum/time-lock) → Claim revenue share → Unstake with cooldown → View audit trail.

19) Telemetry & Alert Response (Admin)
  - Receive alert (LLM failures, AMM volatility, GPS anomalies) → Open dashboard → Investigate metrics and traces → Apply safe policy toggles or circuit-breakers → Monitor recovery and close incident.

Assumptions: stable network when opting into online features.  
Known Issues: wallet popups on mobile, GPS spoofing risks, LLM latency on low-end devices.

Mermaid Diagram:
```mermaid
sequenceDiagram
  participant U as User
  participant App as PWA
  participant W as Worker
  U->>App: Launch
  App->>W: Init + Load State
  W-->>App: Render Data
  U->>App: Move / Interact
  App->>W: Input Event
  W-->>App: Encounter/Battle
  App-->>U: Battle UI
```

Error paths & assumptions
- If wallet absent, wallet flows are skipped; game operates locally.  
- If WebLLM fails, fallback narration must be provided (local templated narration).

---

## Tech Stack & APIs
| Area | Technology | Purpose | Notes |
|---|---|---|---|
| Frontend | Phaser 3, HTML5 Canvas, JS (ES modules) | Rendering & UI | Mobile-first, PWA; Phaser 3 preferred for game scenes, tilemaps, and asset management
| Worker | Web Workers | Game logic, deterministic update loop | Serializes scene for renderer
| Persistence | IndexedDB, Service Worker | Asset + save caching | Use IndexedDB for large assets
| LLM | WebLLM (MLC Qwen) + OpenRouter fallback | AI narration and dialogue | WebGPU optional; fallback to OpenRouter
| P2P | Holochain (hClient) | Scene/state sharing, trades | Feature-flagged; requires zome definitions
| Blockchain | Solana (@solana/web3.js) | NFTs, ownership | Feature-flagged; devnet for testing
| Asset Storage | IPFS | Off-chain asset hosting (optional) | Feature-flagged
| Economy Math | AMM (constant-product) | Shop pricing & swaps | Slippage/circuit-breakers
| Governance | Holochain DHT proposals | Town staking & votes | Zome-validated rules
| Observability | Telemetry & Dashboards | Metrics/alerts | Admin & player views

Dependencies & constraints:
- Node.js >=16 for dev tools.  
- Dev and staging should provide secure environment variables for provider keys (e.g., OPENROUTER_API_KEY).
Assumptions: WebGPU availability varies; devnet for crypto testing.  
Known Issues: older browsers lack Worker/IndexDB features.

---

## Core Features
- High Priority (MVP)
  1. Canvas renderer, worker architecture, viewport (Sprints 0–3).  
  2. Entities & data model (universal object interface, serialization) (Sprints 1–3).  
  3. Turn-based battle system, menu navigation, HP, combat resolution (Sprint 4).  
  4. Basic encounters (rates/tables, cooldowns) (Sprints 3–4).  
  5. WebLLM narration with strict sanitization and provider fallback (Sprints 4–9).  
  6. Local save/load and persistence (IndexedDB) (Sprint 8).  
  7. Telemetry scaffolding (gameplay/economy/error signals) (Sprints 1–4).

- Medium Priority
  5. Capture mechanics and inventory/items (Sprints 5–6).  
  6. Wallet connect (devnet) for account mapping (Sprint 7).  
  7. Asset caching with optional IPFS integration (Sprints 8–9).
  8. Real estate & leasing; shop AMM pricing (Sprints 8–10).  
  9. Progression & badges (XP curve, move learnsets, gates) (Sprints 5–6).  
  10. Party & storage (6 active, indexed storage, validations) (Sprints 5–6).

- Low Priority (Post-MVP)
  11. P2P trading/battles and full marketplace (auctions/offers) (Sprints 10–12).  
  12. Generative Pokémon minting (prototype in Sprint 9; rollout Sprints 10–12).  
  13. Seasonal events (including GPS-locked), governance/citizen staking, and tournaments/esports (Sprints 10–12).  
  14. P2P networking & sync (discovery, conflict handling) (Sprints 10–12).  
  15. Telemetry & observability dashboards (admin/player) (Sprints 11–12).

Metrics (success criteria):
- Rendering: stable 60 FPS under target conditions.  
- LLM latency: cached scenarios <2s (target), telemetry recorded for all requests.  
- Persistence: save/load round-trip success rate ≥99% on supported browsers.  
- Economy: AMM price quotes within configured slippage; settlement batches reconcile without data loss.  
- Tests: ≥80% coverage for modified modules; security scans clean of high/critical issues.

### Core Features — Detailed Requirements

1) World & Rendering
- Layers and ordering: Background tiles, world objects (NPCs, items, terrain), overlays/UI. Rendering order must be deterministic to avoid z-fighting and flicker.
- Viewport & camera: Centered on the player with clamp-to-bounds; configurable zoom/scale for mobile ergonomics; smooth panning optional with motion thresholds.
- Tile/grid model: World expressed in grid cells; object footprints use width/height in cells; collision maps define impassable tiles and interaction hotspots.
- Performance targets: Maintain 60 FPS with typical scene complexity; track frame time percentiles (p50/p95) and memory growth; pre-render static layers where beneficial.
Assumptions: Mobile-first scaling and touch ergonomics.  
Known Issues: Older devices may require reduced effect density or lower scale.

2) Entities & Data Model
- Universal entity interface: Each entity has identity, position (grid), render properties (sprite id/visibility/layer), metadata (type-specific), and child entities for composition.
- Interactions: Entities expose interaction hooks (e.g., talk, inspect, pickup) and state transitions (e.g., open chest → dispense item → mark consumed).
- Serialization: Entities are fully serializable for render and save; snapshots include child hierarchies to support nested scenes (menus, battle UIs).
- Persistence: Save payloads include active scene, entity states, player progress flags, and inventory; ensure forward-compatible versioning with migration notes.
Assumptions: Deterministic serialization contract.  
Known Issues: Large hierarchies can bloat saves; use deltas or compression where necessary.

3) Battles (Turn System & Resolution)
- Flow: Encounter → Intro narration → Player action selection (Fight/Bag/Run/Switch) → Speed/priority resolution → Apply effects (damage, status, stat changes) → End-of-turn checks (KO, weather, status ticks) → Loop.
- Narration: Short, readable sentences; LLM-assisted when enabled; sanitize and time-box to avoid blocking UX; provide templated fallback lines.
- Effects & status: Define canonical list (burn/poison/paralysis/sleep/confusion), durations, resistances, and stacking rules; include accuracy/crit calculations with clear bounds.
- UI requirements: Clear state (HP bars, status icons, turn prompts), accessible on mobile, with input buffering and cancel/back options.
Assumptions: Single vs single battles for MVP; doubles later.  
Known Issues: LLM latency variability; ensure turn resolution proceeds without blocking on narration.

4) Encounters (Rates & Tables)
- Trigger rules: Step-based rolls with area multipliers and cooldown; special tiles modify rates; repel-like effects can temporarily suppress encounters.
- Tables: Weighted species lists per area/season/event; support rare spawns and time-of-day gates; surface spawn odds for debugging and balancing.
- Tuning knobs: Global base rate, area-specific multipliers, cooldown steps, and event modifiers; document defaults and acceptable ranges.
- Fairness: Avoid extreme streaks via soft pity or bounded randomness if testing reveals frustration; log encounter sequences for analysis.
Assumptions: Seasonal and event modifiers are additive and capped.  
Known Issues: Overlapping modifiers can produce outlier odds; add validation checks.

5) Items & Inventory
- Item taxonomy: Consumables (healing, status cures, revives), battle items (temporary buffs/debuff cleansers), key items (quest progression), rare/NFT-capable items (event rewards, ultra-rare drops), and held items (passive effects in battle/field).
- Inventory model: Stackable consumables with sensible caps; key items non-stackable; quick-use bar on mobile; confirmation for rare item consumption.
- Acquisition: Wild drops (rarity-weighted), AMM shop purchases, quest rewards, chests/environment pickups, seasonal/event exchanges. Optional NFT minting for ultra-rare items with provenance.
- Held items: One per creature; define effect families (offense, defense, speed, status resist, economy perks) and caps to prevent runaway stacking.
Assumptions: No weight system in MVP; stack caps for QoL.  
Known Issues: Ultra-rare item distribution must be monitored; add telemetry and rate-limits.

6) Capture Mechanics
- Goal: Intuitive yet tunable capture flow that rewards strategy (weaken, inflict status, use better balls) and avoids extreme streaks.
- Capture chance: Function of target HP fraction, status modifier (sleep/freeze strongest; burn/poison/paralysis moderate), ball tier modifier (basic/advanced/ultra/event), and species capture factor. Provide min/max caps and optional pity after N failed throws.
- Ball tiers: Define price, availability, and modifier per tier; special balls (terrain/time-of-day/species) may add situational bonuses.
- UX: Clear feedback on roll factors; animation and short narration; fast retry option with recent selection remembered.
Assumptions: Status effects and HP fraction strongly influence outcomes.  
Known Issues: Over-tuning pity can trivialize captures; balance with diminishing returns.

7) Progression & Badges
- XP & level curve: Define baseline XP per level, per-battle XP awards, and share rules; learning moves on level thresholds with replacement prompts.
- Badges & gates: Sequential badges unlocking world traversal and facilities; mechanical perks (e.g., obedience cap, minor stat buffs) optional; minting/generative features unlock after Elite Four completion.
- Achievements/quests: Optional layer for long-term goals and rewards; track in save state; surface in telemetry for retention analysis.
Assumptions: Single-region MVP; clear endgame gate for creator tools.  
Known Issues: XP pacing must avoid grind walls; tune with playtest telemetry.

8) Party & Storage
- Party limit: Up to 6 active; overflow routed to storage; swap UI from menu/NPC facility.
- Storage: Indexed collections with filters (species/type/level); safe release with confirmation; import/export hooks in future sprints.
- Validations: Holochain-side rules can enforce max active party size and data integrity when networked features are enabled.
Assumptions: Storage is effectively unbounded within device limits; networked enforcement only when opted in.  
Known Issues: Large collections impact save size; consider pagination and incremental sync.

9) Economy & Marketplace (Credits, AMM, Orders)
- Credits & settlement: In-game purchases use low-latency credits; batches settle to cryptocurrency on disconnect or schedule (e.g., every N transactions or M minutes). Settlement applies configured fees and emits auditable receipts.
- Shops & pricing (AMM): Discretized constant-product pricing for items; quotes show estimated price and slippage; swap fee configurable; circuit-breakers pause swaps on anomalies. Maintain pool health metrics and expose telemetry.
- Marketplace orders: Support fixed-price listings, timed auctions, and negotiated offers. Use escrow semantics to prevent partial failure; on completion, transfer asset ownership and distribute fees/royalties.
- Fees & taxes: Platform fee, creator royalty (for minted assets), and local taxes (town policy) are visible pre-trade; fee policy changes require governance and grace periods.
- UX & integrity: Always show final cost breakdown; explain slippage/rate controls; provide dispute workflows and reversible states until finalization.
Assumptions: Credits are trusted while session-active; final authority is on-chain settlement when enabled.  
Known Issues: Volatile liquidity can cause price spikes; mitigate with min/max bounds and slow-mode controls during events.

10) Generative Minting (Late-Game Creator Tools)
- Unlock & intent: Minting unlocks after a late-game milestone (e.g., Elite Four). Player specifies prompt and metadata; generator enforces style/size constraints for visual coherence.
- Asset pipeline: Generate client-side (prototype) using `web-stable-diffusion` (preferred) or via a trusted service; on-first-load the client will generate sprites/tiles from CSV-driven prompts when a cached image is not available. Generated media is stored in IndexedDB (service worker-assisted) and provenance metadata (prompt, model_version, seed, timestamp, creator_pubkey) is saved alongside the asset. Optionally pin assets to IPFS for redundancy.
- On-chain record: Create asset/NFT on supported chain with metadata URI referencing off-chain media and provenance; link to player profile and game-internal ID for lookups.
- Economics & limits: Base fee (e.g., 0.1) with escalation over time or as supply increases; rate-limits and cooldowns reduce spam; optional review/flagging for policy compliance.
- Spawn placement: Creator selects spawn location(s) within allowed bounds; modifiers are capped to avoid exploitative farming; governance may revoke or throttle abusive placements.
Assumptions: Provenance suffices for authenticity; media pinning is reliable with redundancy.  
Known Issues: Model bias/quality variance; add reporting, takedown, and re-render policies.

11) Real Estate & Leasing
- Parcels & deeds: World divided into parcels (grid clusters). Ownership represented by a deed record (optionally an NFT). Parcels can be listed for sale or lease with clear terms (price, duration, rights).
- Leasing lifecycle: Create listing → discover/search → negotiate/accept → start lease (time-boxed) → auto-expire with optional renewal window. Store lease metadata off-chain for discovery; reflect ownership on-chain when enabled.
- Rights & limits: Define rights for buildings (e.g., shop/center operation), spawn modifiers (within capped bounds), decoration, and signage. Anti-abuse caps on modifiers and density to protect balance and performance.
- Revenue sharing: Local commerce (shop fees, event revenue) can share a portion to parcel owner and a citizen staking pool per town policy. Display transparent splits in UI.
- Discovery & UX: Map overlays for listings/leases/ownership; filters by price, duration, rights; clear status badges (active, pending, expiring).
Assumptions: Off-chain discovery is sufficient for UX; on-chain ownership is source-of-truth when enabled.  
Known Issues: Lease disputes and early termination; provide dispute and mediation workflows.

12) Governance & Citizen Staking
- Citizen pool: Players stake to become citizens of a town and receive periodic revenue shares. Staking weight influences payouts and proposal voting power.
- Proposals & votes: Policy changes (fees, taxes, event scheduling, spawn caps) happen through proposals with quorum and time-locks; emergency brakes require stricter thresholds.
- Roles & permissions: Limited roles (e.g., Mayor, Treasurer) for operational actions within guardrails; assignments via elections or stake-weighted appointment. Full history and audit trail required.
- Anti-capture: Stake decay, quorum, and cooldowns to prevent rapid hostile changes; caps on policy deltas per vote.
Assumptions: Governance is opt-in per town; defaults are conservative.  
Known Issues: Voter apathy and collusion; consider delegation and participation rewards.

13) Seasonal & GPS-Locked Events
- Seasonal cadence: Rotating content (quests, spawns, drops) across Winter/Summer phases; time-boxed windows for event-specific Pokémon and items.
- GPS-locked moments: Specific real-world locations and windows enable exclusive encounters and tournaments; human-only participation enforced via GPS verification.
- Economics: Temporary demand spikes increase traffic, leases, and shop volume; apply surge controls to pricing and supply to avoid exploitation.
- Leaderboards & rewards: Event-specific leaderboards; rewards include credits, rare items, and badges with provenance.
Assumptions: GPS validation is sufficiently reliable with heuristics.  
Known Issues: Spoofing and exclusion; provide fair alternative content and anti-spoof mitigations.

14) Tournaments & Esports
- Formats: Brackets, Swiss, or time trials; qualifiers and finals (virtual or physical venues). Registration can be off-chain; prizes settled on-chain when enabled.
- Spectators & broadcast: Non-blocking spectator mode with paced narration; capture match summaries and replays for media.
- Integrity: Anti-cheat checks (geo/time validations, signature-confirmed actions); dispute resolution with evidence capture.
Assumptions: Tournament load is episodic; infra can scale during peaks.  
Known Issues: Coordination overhead for physical venues; schedule buffers and failover plans.

15) P2P Networking & Sync
- Discovery & sessions: Peers discover via lobby or invite codes; sessions establish secure channels with explicit user consent; NAT traversal is out-of-scope for MVP.
- Data channels & payloads: Sync only necessary state (e.g., trade intent, battle seeds, minimal snapshots) to reduce bandwidth; sign payloads to prevent tampering; version payload schemas.
- Conflict handling: Prefer CRDT-like patterns or authoritative turns for shared interactions; define idempotent operations and replay-safe logs; include monotonic clocks or vector stamps for ordering.
- Privacy & scope: Share the least data possible; do not expose full inventories by default; use ephemeral session keys; provide clear session indicators and disconnect controls.
- Offline-first: Sessions tolerate temporary disconnects; queue non-critical updates; resume or gracefully terminate with clear UI cues.
Assumptions: P2P features are opt-in and time-bounded.  
Known Issues: NAT/firewall variability; define fallbacks (relay or server-assisted) in later phases.

16) Telemetry & Observability
- Metrics taxonomy: Gameplay (FPS, inputs, battles), Economy (AMM swaps, pool health, settlement queues), Events (participants, completions), Security (failed signatures, GPS anomalies), LLM (latency, fallbacks), Errors (by type).
- Dashboards: Admin views for time-series, leaderboards, alerts; player views for personal stats and economy positions; export CSV/JSON for audits.
- Alerting & SLOs: Thresholds for swap volatility, settlement backlog, LLM failures, and FPS drops; paging and runbooks for operators; document error codes and remediation steps.
- Data retention: Short-term high-resolution (7–30 days), long-term aggregates (12+ months); privacy-preserving aggregation and sampling for high-frequency signals.
Assumptions: Telemetry is anonymized and opt-out is supported where feasible.  
Known Issues: Over-collection risks; adhere to minimality and document retention policies.

Mermaid Diagram:
```mermaid
graph LR
  F1[Renderer/Worker] --> F2[Battle System]
  F2 --> F3[LLM Narration]
  F1 --> F4[Persistence]
  F4 --> F5[Real Estate/Leasing]
  F5 --> F6[Marketplace/AMM]
  F6 --> F7[Minting]
  F7 --> F8[Seasonal/Tournaments]
```

---

## In-Scope vs Out-of-Scope Items
- In-Scope (project roadmap): exploration, battling, local saving, WebLLM narration, capture/inventory, wallet connect (devnet), AMM shop mechanics, real estate & leasing, full marketplace (fixed-price, auctions, offers), generative minting, seasonal & GPS-locked events, governance/citizen staking, tournaments/esports, telemetry & dashboards, IPFS asset storage, P2P features.  
- Out-of-Scope (for now): AR features, voice chat, real-world fiat payment rails, mainnet go-live without audits/compliance, non-game social features.

Assumptions: in-scope focuses on game core and decentralized economy.  
Known Issues: advanced features require audits and broader infrastructure.

Assumptions: decentralized features are additive; players can fully play offline.  
Known Issues: WebLLM/WebGPU initialization can fail on certain devices — robust fallbacks and telemetry required.

---

## Security, Privacy & Compliance
- Never transmit player PII to external LLM providers by default.  
- Wallet private keys never leave the wallet provider (Phantom); use provider APIs and confirm user consent flows.  
- Sanitize all LLM outputs (`llm_context_engine.sanitizeResponse()`) before display.  
- Feature-flag networked functionality and require explicit opt-in for on-chain actions.

Assumptions: Minimal data collection by default; networked features explicit and reversible.  
Known Issues: GPS spoofing, bot exploitation, and phishing attempts; require layered mitigations (rate-limits, anomaly detection, proofs).

---

## Testing & Quality Gates
- Run `/scripts/test-suite.sh` prior to closing sprints.  
- Unit tests for core modules; integration tests for worker↔main messaging; E2E tests for user flows.  
- Performance targets included in sprint acceptance criteria.
- Security: dependency audits and security scanning; no high/critical vulnerabilities at release.
- Telemetry: dashboards populated with gameplay/economy metrics; alert thresholds configured for anomalies.
- Economy: AMM math and settlement paths validated with simulations and property-based tests.
- Geo/Events: GPS-lock validation and anti-spoof checks for location-bound events.

Assumptions: test environments replicate network conditions (offline/online), devnet wallets, and event flags.  
Known Issues: mobile browser differences (popups, WebGPU) may require device-specific test notes.

---

## Sprint Mapping (Summary)
- Sprint 0: Setup & tooling.  
- Sprint 1–3: Renderer, input, state, viewport.  
- Sprint 4: Battle system + WebLLM narration.  
- Sprint 5–6: Catching, items, inventory.  
- Sprint 7: Solana wallet connect.  
- Sprint 8: IndexedDB persistence, Service Worker improvements.  
- Sprint 9: LLM enhancements and sprite generation prototype; AMM shop baseline.  
- Sprint 10: Marketplace (fixed-price), real estate/leasing operations, IPFS integration.  
- Sprint 11: Marketplace (auctions/offers), P2P trade/battle flows, generative minting rollout.  
- Sprint 12: Seasonal/GPS events, governance/citizen staking, tournaments/esports, telemetry dashboards.

---

## Documentation & Traceability
- All sprint tasks must create TCREI memories in the Memory System and link to this PRD.  
- Update `docs/agents/` with runbooks and test reports for each sprint.
- This PRD is the single source of truth driving: Implementation Plan, Client Guidelines, Backend Structure, App Flow, File Structure, Tech Stack, Testing and Documentation Guidelines. Derive and update those documents from this PRD.
- Cross-reference the “Concrete Parameters, Examples & Formulas” section when creating task specs and acceptance criteria.

---

### Concrete Parameters, Examples & Formulas
- Minting economics:
  - **Base mint fee**: 0.1 SOL (prototype default).  
  - **Escalation schedule (example)**: +0.01 SOL per year (configurable policy) or dynamic index tied to total minted count (e.g., fee = base * (1 + minted_count / 10000)).  
  - **Elite Four gating**: generative minting unlocked after player completes late-game milestone (e.g., beat Elite Four). This is a progression lock; configurable via feature flags.
  - **Provenance stored**: { prompt, model_version, seed, timestamp, creator_pubkey } saved in NFT metadata and DHT entry.

- Royalties & fees:
  - **Primary sale split (example)**: 5% game treasury, 2% original creator, remainder to seller. Apply at mint or primary sale contract time.  
  - **Marketplace fee**: configurable (e.g., 2–5%) shown in UI.  
  - **Cash-out fee**: small SOL fee on converting Holochain credits → SOL (example: 0.01 SOL) to discourage churn.

- Holochain credits & settlement:
  - **Credit issuance model**: credits issued for in-game microtransactions and shop swaps (low-latency).  
  - **Batch settlement**: reconcile credits to SOL on disconnect or schedule (e.g., every 100 transactions or every 5 minutes), using a program-owned Solana account to aggregate settlements.  
  - **Fee during settlement**: apply cash-out fee and optionally platform cut during batch settlement.

- Lease & parcel rules:
  - **Parcel definition**: world divided into parcel units (tile groups).  
  - **Lease cap**: recommended max lease duration 6 months (configurable).  
  - **Lease revenue**: portion of local commerce (shop/center rent/fees) flows to parcel owner; citizen staking pool may receive a share.  
  - **Town staking**: citizens stake SOL in town hall to receive a share of local revenue; staking weight affects payout share.

- Marketplace & auction examples:
  - **Fixed-price buy**: buyer pays listed SOL amount → program checks funds → transfers NFT and collects fees.  
  - **Timed auction**: bidders place SOL bids (escrowed); on completion highest bidder receives NFT; Holochain DHT records results for provenance.  
  - **Offer flow**: off-chain offers negotiated via Holochain messages; final approval signs the on-chain transfer.

- AMM/Shop pricing (discretized constant-product example):
  - Model: x * y = k where x = item_supply, y = SOL reserve (or credit reserve). Price per item approximated by dy/dx.  
  - Example: initial shop has x=10 Potions, y=50 SOL => k=500. If a player buys 1 potion, new x'=9, new y'=k/x'=500/9 ≈ 55.56 SOL, so SOL required ≈ y' - y ≈ 5.56 SOL for that purchase (discretized and rounded).  
  - **Swap fee**: e.g., 0.3% per swap applied to the input amount; added to liquidity reserve.  
  - **Slippage protection**: UI must show estimated price and revert if slippage > configured threshold (e.g., 2%).

- Safety & operational rules:
  - **Initial liquidity**: keep conservative to prevent extreme volatility.  
  - **Circuit-breakers**: pause AMM swaps if pool imbalance or suspicious activity detected.  
  - **Rounding**: discretize price math for integer item counts; publish deterministic rounding rules to avoid disputes.

- Item rarity and drops (examples):
  - **Rarity tiers**: Common (30–60% spawns), Uncommon (5–30%), Rare (0.5–5%), Legendary (<0.5%), One-of-1 (<0.001%).  
  - **Drop chaining**: rare Pokémon may have low drop chances for special NFT items (e.g., 0.1% for Hyper Potion NFT; combinatorial rare drops like 0.0001% total chance).  
  - **Spawn bonuses**: parcel owners can configure spawn modifiers (within zome-validated bounds) to attract trainers—these modifiers should be rate-limited and capped to avoid abuse.

- Bot & real-world event rules:
  - **Bot inclusion**: bots allowed as economic participants but cannot perform geo-locked events; real-world (GPS) locked spawns are human-only.  
  - **Event exclusivity**: location-bound or time-bound items/Pokémon flagged as event-only in metadata (helps provenance and rarity calculation).

- On-chain / off-chain consistency & atomicity patterns:
  - **Escrow pattern**: use program-owned accounts to hold funds until both on-chain and DHT steps are confirmed.  
  - **Two-phase commit (best-effort)**: 1) create off-chain DHT record (pending), 2) submit on-chain transaction, 3) on-chain success mark DHT record complete. Implement reconciliation jobs for failed mid-batch commits.
  - **Metadata size cap**: recommend limiting on-chain metadata payload to small JSON; store large blobs (images) on IPFS/Holo and reference via URI.

- Pinning & redundancy for IPFS assets:
  - Pin generative sprites on multiple gateways or self-hosted nodes; cache in IndexedDB for offline playback.  
  - Retry/backoff fetching if a content hash is unavailable; fall back to placeholder sprite if unrecoverable.

- Monitoring & simulation:
  - Run agent-based economic simulations during design to tune mint escalation, fees, and AMM parameters.  
  - Telemetry to surface: mint rate, average mint fee, active leases, total SOL in escrow, shop liquidity, and seasonal event volumes.
