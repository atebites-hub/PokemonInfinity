# Server Structure Document

This document defines the server/decentralized architecture, data models, validation rules, and flows for Ultimate Pokémon, ensuring scalable, secure, and offline-first data management across client, Holochain (DHT), Solana, and IPFS.

## Guidelines
- Layers: client, DHT, blockchain, and assets.  
- Use diagrams to show data flows.  
- Include validation rules, quotas, and rate limits.  
- Reference: derived from `project_requirements_doc.md` (source of truth).

---

## Data Distribution and Hierarchy

Role of layers:
- Client (active): real-time gameplay state and caches; authoritative offline.  
- Holochain DHT (planned): persistent game/user data, proposals, offers, and leases.  
- Solana (planned): identity, currency, deeds/NFTs, marketplace settlement.  
- IPFS (planned): content-addressed static assets (sprites/tiles/audio).

Mermaid Diagram:
```mermaid
graph TD
  Client -->|sync| DHT[Holochain DHT]
  Client -->|tx/mint| Solana
  Client -->|assets| IPFS
  DHT -. verify .-> Solana
```

Assumptions: Client-first UX; decentralized layers opt-in.  
Known Issues: Network variance, eventual consistency.

---

## Data Models (Conceptual)

- Player Profile: { id, badges[], progression_flags{}, citizen_stakes[], settings{} }
- Party & Storage: { party[≤6], storage[], held_items[] }
- Scene/World: { parcels[], listings[], leases[], spawn_modifiers[] }
- Marketplace: { listings[], auctions[], offers[], receipts[] }
- Governance: { proposals[], votes[], roles[], policy{} }
- Telemetry (aggregated): { gameplay, economy, security, llm }

Validation rules (examples):
- DHT integrity zomes: max 6 party members; valid badge ordering; lease terms within caps; proposal quorum/time-locks.  
- Solana programs: sufficient balance; royalty/fee distribution; escrow for auctions/offers.

---

## Authentication & Identity (Planned)
- Primary identity: Solana wallet public key; optional link to Holochain agent key.  
- Session auth: wallet signature prompts for sensitive ops.  
- Privacy: minimize scope of shared data; default to client-local.

---

## Data Management Rules

Client (Active)
- Local-first saves in IndexedDB; deltas reconciled when online.  
- Asset caching with service worker; placeholders when unavailable.  
- Queue settlements and network intents for retry/backoff.

Holochain DHT (Planned)
- Game/user state; marketplace metadata (listings/auctions/offers); governance (proposals/votes).  
- Integrity zomes enforce invariants (party size, lease caps).  
- Reconcile with Solana receipts for finality.

Solana (Planned)
- Currency accounting; asset/deed/NFT mints and transfers; escrow accounts.  
- Settlement of marketplace orders and citizen distributions.  
- Emits receipts for DHT reconciliation.

IPFS (Planned)
- Asset hosting for sprites/tiles/audio; redundant pinning; client-side caches.

Note: We will use `web-stable-diffusion` client-side for on-device sprite/tileset generation where possible. This reduces backend requirements — generation runs in-browser (WASM/WebGPU). Generated assets are cached to IndexedDB via the Service Worker; optional server-side pinning to IPFS or a hosted gateway is supported for persistence and cross-device sharing.

---

## Sync Patterns & Frequency
- On-save and milestone events; batched settlements (e.g., every 100 tx or 5 minutes).  
- Conflict handling: idempotent ops, versioned payloads, replay-safe logs.  
- P2P sessions: minimal payloads; ephemeral keys; explicit consent.

---

## Edge Cases & Recovery
- Network disconnect: play continues offline; sync resumes on reconnect.  
- Partial settlements: escrow + retries; user-facing status with recovery guidance.  
- Spoofing/double-spend attempts: validation rejects; alerting & audit trails.

---

## Security & Compliance
- Sign critical payloads; verify on DHT/Solana.  
- Governance anti-capture (stake decay, quorum, caps on deltas).  
- Telemetry minimalism; anonymize and retain per PRD policy.

---

## Operational Notes
- Runbooks: marketplace anomalies, settlement backlog, GPS anomaly spikes.  
- SLOs: settlement latency, swap volatility bounds, FPS/latency budgets.  
- Audits: contract reviews before mainnet; zome validation tests.

