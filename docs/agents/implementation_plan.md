# Implementation Plan

This document is the canonical, sprint-based Implementation Plan for the project. It follows the Implementation Plan Template and is organized as an Agile/Scrum roadmap (sprints, goals, duration, tasks, dependencies, and testing). This file is the Plan — it must not be used as a working memory document. Progress and task status are tracked in the Memory System (not in this file).

## Guidelines
- Replace placeholders where required when creating sprint-level tasks.
- Use the TCREI pattern for tasks that need extra context (Task, Context, Rules, Examples, Iteration).
- Denote task ownership as `AI task` or `AI task` inline.
- Keep sprint duration and testing criteria explicit.
- Link sprint-related files to `source/` and reference `docs/agents/file_structure_doc.md`.

---

## Sprint 0: Project Setup and Tooling
**Goals**: Establish the repository, CI, local dev environment, and core tooling.  
**Duration**: 1 week  
**Tasks**:
1. Initialize repository and add `.gitignore` (AI task).  
2. Install Node.js/npm, configure package.json and plain npm scripts for dev/build/start (AI task).  
3. Install Phaser 3 via npm and scaffold initial Phaser boot scene (AI task).  
4. Set up a minimal PWA scaffold: `index.html`, `styles.css`, `app.js`, `service-worker.js` (AI task).  
5. Configure linting and formatting (ESLint/Prettier) (AI task).  
6. Create initial CI pipeline for lint/test (AI task).  
7. Document local dev setup in `docs/agents/setup.md` (AI task).  
**Dependencies**: None.  
**Testing**: `npm run dev` serves locally; CI pipeline runs on push.

---

## Sprint 1: Front-end Canvas & Rendering Basics
**Goals**: Canvas initialization, game loop, tile rendering, and basic player movement.  
**Duration**: 2 weeks
**Tasks**:
1. Create responsive `<canvas>` and initialize 2D context (AI task).  
2. Implement `requestAnimationFrame` game loop (AI task).  
3. Load tiles and render a static tilemap (AI task).  
4. Add player sprite rendering and keyboard controls (AI task).  
5. Add boundary checks and basic collision with a mock tilemap (AI task).  
**Dependencies**: Sprint 0.  
**Testing**: Canvas renders and player moves on desktop and mobile viewport sizes; run unit tests in `tests/unit/core`.

---

## Sprint 2: Mobile Controls & Virtual Gamepad
**Goals**: Add touch controls and virtual gamepad for mobile.  
**Duration**: 2 weeks
**Tasks**:
1. Design virtual gamepad layout and visual states (AI task).  
2. Implement touch listeners and map touches to movement/actions (AI task).  
3. Ensure multi-touch support and responsive scaling (AI task).  
4. Add accessibility and visual feedback on button press (AI task).  
**Dependencies**: Sprint 1.  
**Testing**: Touch input parity with keyboard; run manual mobile tests and automated input tests in `tests/integration`.

---

## Sprint 3: State Management & Exploration
**Goals**: Implement a small state machine (explore/menu/battle), tile-based movement, and encounter triggering.  
**Duration**: 2 weeks
**Tasks**:
1. Define state machine and transitions (AI task).  
2. Implement `switchState` and state persistence hooks (AI task).  
3. Add tile-step movement and viewport centering (AI task).  
4. Implement random encounter mechanics with configurable rates (AI task).  
**Dependencies**: Sprint 2.  
**Testing**: Verify state transitions, encounter probability, and save/load of current state.

---

## Sprint 4: Battle System (Foundation)
**Goals**: Implement battle UI, mock Pokémon data, and turn-based combat loop.  
**Duration**: 2 weeks
**Tasks**:
1. Create a battle screen layout and HUD (AI task).  
2. Define a minimal data model for Pokémon and moves (AI task).  
3. Implement turn loop, action selection, and damage resolution (AI task).  
4. Add simple AI behavior for enemy actions (AI task).  
**Dependencies**: Sprint 3.  
**Testing**: Unit tests for turn resolution and manual end-to-end battle sequence.

---

## Sprint 5: Pokémon & Item Systems
**Goals**: Catching mechanic, local storage, and inventory UI.  
**Duration**: 2 weeks
**Tasks**:
1. Implement catch/fail mechanics and rules (AI task).  
2. Persist caught Pokémon in `localStorage` with migration-safe formats (AI task).  
3. Add inventory UI and item effects (AI task).  
4. Integrate items into battle resolution (AI task).  
**Dependencies**: Sprint 4.  
**Testing**: Persistence tests, item effect unit tests, and integration tests for catching flows.

---

## Sprint 6: Holochain Integration (Local Sync)
**Goals**: Add optional Holochain sync for sharing scene/state data.  
**Duration**: 2 weeks
**Tasks**:
1. Define zomes and data model proposals (AI task).  
2. Add client-side hClient integration wrappers (AI task).  
3. Implement save-to-DHT and fetch-from-DHT flows with feature flags (AI task).  
4. Add tests and migration notes for networked state (AI task).
**Dependencies**: Sprint 5.  
**Testing**: Local conductor integration tests and data round-trip checks.

---

## Sprint 7: Solana Wallet & Token Integration
**Goals**: Wallet connect and mock in-game currency.  
**Duration**: 2 weeks
**Tasks**:
1. Install wallet libraries and design connect UI (AI task).  
2. Implement wallet connection and error handling (AI task).  
3. Add a mock token flow on devnet for purchases (AI task).  
4. Document the flow and privacy considerations (AI task).
**Dependencies**: Sprint 6.  
**Testing**: Wallet connect manual tests and transaction sanitization tests.

---

## Sprint 8: IPFS Asset Management & Save System
**Goals**: Asset storage strategies (IPFS), robust local save/load, and caching.  
**Duration**: 2 weeks
**Tasks**:
1. Add optional IPFS upload/download adapters and caching (AI task).  
2. Define save file format and implement import/export (AI task).  
3. Add IndexedDB caching for offline assets (AI task).  
4. Run offline recovery tests and document fallback behavior (AI task).
**Dependencies**: Sprint 7.  
**Testing**: Offline reload, asset cache validation, and save/load integration tests.

---

## Sprint 9: AI Enhancements (WebLLM & Sprite Gen Prototype)
**Goals**: Improve WebLLM context handling, response caching, and prototype AI sprite generation with fallbacks.  
**Duration**: 2 weeks
**Tasks**:
1. Implement WebLLM context expansion and caching strategies (AI task).  
2. Add graceful fallback responses and streaming support (AI task).  
3. Prototype browser-side sprite generation pipeline (WASM/WebGPU) with placeholder fallback (AI task).  
4. Store generated assets with cache policies and user preferences (AI task).
**Dependencies**: Sprint 5 (design), Sprint 8 (asset caching).  
**Testing**: Latency measurements (<2s targets for cached responses), sprite generation and fallback validation.

---

## Sprint 10: P2P Features & Polishing
**Goals**: Design P2P battle/trade flows (Holochain) and polish UX.  
**Duration**: 2 weeks
**Tasks**:
1. Define P2P interaction protocols for battles/trades (AI task).  
2. Implement UI flows and synchronization hooks (AI task).  
3. Profile rendering and reduce frame time regressions (AI task).  
4. Add audio and UI polish (AI task).
**Dependencies**: Sprint 6, Sprint 9.  
**Testing**: P2P sync tests, UX acceptance tests, performance benchmarks.

---

## Sprint 11: Final Testing & Security
**Goals**: Security review, test coverage targets, and bug fixes.  
**Duration**: 2 weeks  
**Tasks**:
1. Increase unit/integration coverage to project standards (AI task).  
2. Run dependency and security scans (AI task).  
3. Fix high-priority bugs and flaky tests (AI task).  
4. Prepare release checklist and rollback strategies (AI task).
**Dependencies**: Prior sprints complete.  
**Testing**: Run `/scripts/test-suite.sh`, aim for >=80% coverage for modified modules.

---

## Sprint 12: Deployment & Handoff
**Goals**: Deploy to a test environment, finalize docs, and prepare handoff.  
**Duration**: 2 weeks  
**Tasks**:
1. Deploy PWA to a staging environment (AI task).  
2. Conduct end-to-end acceptance testing across devices (AI task).  
3. Finalize `docs/agents/` with runbooks and developer setup (AI task).  
4. Create memory entries for remaining tasks and lessons learned (AI task).
**Dependencies**: Sprint 11.  
**Testing**: Full acceptance test, edge-case scenarios (offline, no wallet), and documentation review.

---

## Notes
- This file is the Plan only. For status tracking, create individual task memories (TCREI where appropriate) in the Memory System and update them as work proceeds.  
- To add or change sprint scope, edit this file and create/update corresponding task memories for execution and tracking.  
- All sprint artifacts (designs, decisions, tests) should be referenced under `docs/` and linked from this plan.
