# Testing Guidelines — Ultimate Pokémon

This document defines the testing strategy for Ultimate Pokémon. It is code-free, concise, and aligned to the PRD so an implementation plan can be derived from it.

## Guidelines
- Prefer lightweight browser-friendly tooling and integrate with CI.  
- Define explicit targets and enforce quality gates per PRD.  
- Organize tests under `/tests/{unit,integration,e2e,security,performance}`.

## Test Types and Tools
- Unit (`/tests/unit/`): Object interfaces, battle math, serialization contracts. Target: ≥80% coverage on modified modules.  
- Integration (`/tests/integration/`): Worker↔UI messaging; user flows (launch → play → battle → save); marketplace quote/settlement (simulated). Target: ≥70% coverage of critical paths.  
- End-to-End (`/tests/e2e/`): Full journeys (capture, items, marketplace, governance). Target: smoke coverage for key flows.  
- Security (`/tests/security/`): Serialization safety, governance/marketplace invariants, dependency scans.  
- Performance (`/tests/performance/`): 60 FPS with 100+ objects; efficient serialization; AMM quote latency budgets.

## Setup and Configuration
- Install dependencies via npm; run tests through package scripts.  
- Centralize configuration for thresholds, timeouts, environments (offline/online, devnet wallets, event flags).  
- Provide deterministic fixtures/factories for repeatable runs.

## Execution
- Local: run unit/integration frequently; run performance/security pre-release.  
- CI: execute on every push/PR; publish coverage and audit reports.

## Quality Gates
- Coverage: unit ≥80% (modified), integration ≥70% (critical).  
- Security: zero high/critical vulnerabilities.  
- Performance: 60 FPS target; serialization and AMM quotes within budget.  
- E2E: primary flows pass smoke checks on supported devices/browsers.

## Performance Benchmarks
- Frame budget: ~16ms per frame at target scene complexity.  
- Serialization budget: must not degrade frame pacing at 100+ objects.  
- Marketplace: quote computation latencies within UI responsiveness targets.

## Maintenance
- Update tests when interfaces change; add tests before implementation when feasible.  
- Remove obsolete tests after refactors; audit coverage each sprint.

## Traceability
- Map tests to PRD sections: World/Rendering, Battles, Encounters, Items/Capture, Progression, Economy/Marketplace/Minting, Real Estate/Leasing, Governance, Events, P2P, Telemetry, Security.

## Success Criteria
- Automated: unit, integration, performance, and security all pass.  
- Manual/E2E: core user journeys validated on representative devices.  
- Reporting: coverage ≥80% (modified), audits clean, and performance budgets met.

