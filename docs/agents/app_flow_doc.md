# App Flow Document

## Launching the Game

The user opens the PWA landing page and clicks “Launch Game.” A full-screen canvas viewport appears with HTML control areas on the left and right. Wallet connect is optional; if enabled, a prompt appears to connect a Solana wallet (devnet). After initialization, cached assets/state load and the game enters the overworld.

## Core Game Loop

The main thread renders; the worker updates game logic. Loop: 1) render layers; 2) capture input (keyboard/touch/gamepad); 3) update state (movement, interactions, encounter checks); 4) post updates; 5) repeat.

## Exploring State

Player moves on a grid; interactions trigger dialogue, pickups, or encounter rolls with area multipliers and cooldowns.

---

## Battle State

Battle scene with menu (Fight/Bag/Pokémon/Run). Resolve turns; apply effects/status; LLM narration when enabled with fallback templates. Capture rolls consider HP, status, ball tier, species.

## Save/Load & Asset Caching

Auto-save on milestones; local snapshot on exit; on launch, load last good save. Service worker precaches shell and critical assets; offline mode serves from cache with placeholder fallbacks.

Sprite & Tileset generation: On first launch (or when an asset is missing), the client reads `sprites.csv` and `tileset.csv` prompts and uses the `web-stable-diffusion` client runtime (if available) to generate sprite and tileset images. Generated images and provenance metadata are written to IndexedDB and served from the Service Worker for subsequent runs.

## Exploring State

Upon starting, the player enters the exploring state. The service worker renders the map tiles for the player's current location from IndexedDB and positions the player's sprite on the canvas viewport according to their stored position. The user presses "up" on their controller or taps the "up" HTML button. The service worker receives the corresponding action, checks the map data from Holochain's DHT to confirm that the tile north of the player is walkable (e.g., grass or path) and not obstructed by a wall. If walkable, it shifts the player's sprite up one tile on the canvas and updates their position in memory. The service worker then generates a random number to decide if a wild Pokémon encounter occurs. If the number meets the encounter threshold, the service worker updates the game state in memory to "battle," selects a wild Pokémon from Holochain's game data on the DHT, and prepares the battle screen.

Tilesets vs Object Tiles: The client distinguishes between background map tiles and object tiles (e.g., buildings, walls). Object tiles include collision metadata (impassable footprint) stored in the tile manifest; the Service Worker or Worker enforces collision checks before moving the player. Tileset and object tile images are populated from IndexedDB; when missing they are generated from `tileset.csv` via the `web-stable-diffusion` pipeline and cached for offline play.

## Battle State

When the game state switches to "battle," the service worker renders a battle screen on the canvas viewport, displaying the player's Pokémon and the wild Pokémon with their sprites fetched from IndexedDB. The user presses "A" or taps the "A" HTML button to access the battle menu, which the service worker then displays with options like "Fight," "Bag," "Pokémon," and "Run." The user presses "A" again to choose "Fight," then uses the D-pad ("down") and "A" to select an attack. The service worker receives these actions, retrieves the Pokémon's stats (e.g., level, attack power) from the user's data on Holochain's DHT, calculates the damage inflicted on the wild Pokémon, and updates the battle screen to reflect the new health values. If the wild Pokémon's health drops to zero, the battle concludes, and the service worker reverts the game state to "exploring." If the user selects "Bag" and uses a Poké Ball by pressing "A," the service worker applies a catch formula to determine success. Upon a successful catch, it sends the new Pokémon's details to Holochain via hClient. The Holochain DNA validates the catch, ensuring compliance with game rules, and adds the Pokémon to the user's data in the DHT. The service worker then updates the game state in memory and returns to the exploring state.

## Marketplace, Governance & Events

Marketplace flow: list/buy/auction/offer with cost breakdowns, fees/royalties, receipts. Governance flow: stake, proposals, vote, claim. Seasonal/GPS events: enable spawns/quests; validate GPS; leaderboards and rewards.

## P2P & Admin Flows

P2P sessions (opt-in): discover/join → minimal state sync → conflict-safe operations → graceful disconnect. Admin alert response: view alert → investigate dashboards → apply safe toggles or circuit-breakers → verify recovery.

Mermaid Diagram:
```mermaid
sequenceDiagram
  participant U as User
  participant UI as UI
  participant WK as Worker
  participant NW as Network (opt)
  U->>UI: Input
  UI->>WK: Action
  WK-->>UI: Scene Update
  alt Networked
    WK->>NW: Sync/Mint/Settle
    NW-->>WK: Receipt/State
  end
```