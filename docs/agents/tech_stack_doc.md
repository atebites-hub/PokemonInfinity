# Tech Stack Document

This document lists the technologies, packages, dependencies, APIs, and tools for Ultimate Pokémon, with purposes, install notes, and constraints. It’s derived from the PRD.

## Front-End

| Tech | Purpose | Docs | Install/Notes |
|---|---|---|---|
| HTML5 Canvas | 2D rendering viewport | MDN Canvas API | Native API |
| JavaScript (ES Modules) | Game logic, worker loop, inputs | MDN JS | Browser ES6+ |
| Phaser 3 | 2D game engine (tilemaps, scenes, input, animation) | https://phaser.io/ | npm i phaser |
| CSS | Layout and controls | MDN CSS | Flex layout, responsive |
| Service Worker | PWA caching/offline | MDN SW | HTTPS required |
| Gamepad API | Controller input | MDN Gamepad | Desktop only |

## Decentralized Back-End

| Tech | Purpose | Docs | Install/Notes |
|---|---|---|---|
| Holochain hClient | DHT data, P2P | hClient Docs | npm i @holo-host/hclient |
| Holochain HDK (Rust) | Integrity/coordinator zomes | HDK Docs | cargo install (CLI) |
| @solana/web3.js | Wallet, accounts, tx | Solana Docs | npm i @solana/web3.js |
| Anchor (Rust) | Solana programs | Anchor Docs | cargo install anchor |
| IPFS | Asset hosting | IPFS Gateway | Content-addressed fetch |

## Data Storage

| Tech | Purpose | Docs | Notes |
|---|---|---|---|
| IndexedDB | Client cache/saves | MDN IndexedDB | Large assets, snapshots |
| localStorage | Small settings | MDN localStorage | Quick flags |
| Cookies | Transient prefs | MDN Cookies | Minimal use |

## Development Tools

### Git
Manages version control for the project's source code. It tracks changes to JavaScript, Rust, and configuration files, run via command line or integrated into VS Code.

Tool: git (installed via system package manager)
Docs: https://git-scm.com/doc

### npm (Plain npm scripts)
Installs and manages JavaScript dependencies and runs build/dev scripts using plain npm scripts (recommended for VS Code integration). Use `npm run dev` / `npm run build` / `npm run start` patterns; avoid heavier bundler CLIs unless necessary.

Tool: npm (installed with Node.js)
Docs: https://docs.npmjs.com/

### web-stable-diffusion (mlc-ai)
Client-side Stable Diffusion runtime enabling in-browser sprite/tileset generation via WebGPU/WASM. Use as an opt-in asset generator (detect WebGPU availability and fall back to server/preset assets).
Repo: https://github.com/mlc-ai/web-stable-diffusion

### ESLint
Enforces code quality; include security plugin.

Package: eslint (installed via npm)
Docs: https://eslint.org/docs/latest/

### Prettier
Formats code automatically for readability. It works with ESLint to keep JavaScript, CSS, and Rust code clean, run via npm scripts.

Package: prettier (installed via npm)
Docs: https://prettier.io/docs/en/

### Jasmine
Unit/integration tests for core modules and flows.

Package: jasmine (installed via npm)
Docs: https://jasmine.github.io/

### Visual Studio Code
Serves as the primary code editor. It supports JavaScript, Rust, and extensions for Holochain/Solana development, debugging, and Git integration.

Tool: VS Code (downloaded from official site)
Docs: https://code.visualstudio.com/docs

### Holochain CLI
Sets up and tests Holochain apps locally. It's used to develop and run zomes, ensuring Holochain integration works before deployment.

Tool: hc (installed via instructions at Holochain site)
Docs: https://developer.holochain.org/docs/install/

### Solana CLI
Manages Solana accounts and deploys smart contracts. It's used to test transactions and NFT minting on a local validator or testnet.

Tool: solana (installed via instructions at Solana site)
Docs: https://docs.solana.com/cli