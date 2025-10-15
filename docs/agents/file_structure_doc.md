# Ultimate Pokémon - File Structure

## Project Overview
This document outlines the **revolutionary file structure** for the Ultimate Pokémon project, featuring a **Universal Object Engine** where everything is a unified object with consistent interaction patterns.

## Universal Object Architecture Overview

**Core Principle**: Everything is an object - Player, Pokemon, Battles, Menus, Scenes, Events, Timers
**File Reduction**: 18 scattered files → 6 unified files (67% reduction)
**Interaction System**: All game logic through `object.interaction()`
**Thread Separation**: Worker manages objects, main thread renders

## Aug 2025 Update (Current Working State)

- The game is running with the Universal Object Engine patterns, but several legacy modules remain in the tree for compatibility (not all were deleted as early drafts suggested).
- Rendering uses `core/renderer.js` as the universal renderer. A legacy `core/battle_renderer.js` still exists but is not used in the main loop.
- Asset loading continues via `core/asset_loader.js` (was not merged into `config.js`).
- Input handling is unified via `core/event_handler.js`; a legacy `core/input_handler.js` file may still exist but is not used by `app.js`.
- Recent fixes (Aug 2025):
  - Worker static imports and correct config imports
  - Unified input schema (move_*, action_a/b) and battle navigation
  - Viewport uses live canvas size; background tiling and always-visible background
  - Overworld background restored after battle transitions
  - Encounter gating (>=10 steps) + forced 100-step encounter
  - Movement inversion to match screen-space controls

## Final Architecture (Active)

### **Root Directory**
```
/
├── index.html              # Main entry point
├── styles.css              # Global styles
├── app.js                  # Main thread (rendering + WebLLM)
├── gameworker.js           # Worker thread (object management)
├── service-worker.js       # Persistence layer (object serialization)
├── manifest.json           # PWA manifest
└── README.md              # Project documentation
```

### **Core Systems (Universal Engine)**
```
/core/
├── renderer.js             # UNIVERSAL: Renders ALL objects recursively
├── grid_system.js          # 32x32 positioning for all objects
├── viewport.js             # Camera system and scrolling
├── config.js              # All configuration constants
└── event_handler.js       # UNIFIED: input + object events
```

### **Game Logic (Object-Based)**
```
/game/
├── unified_state.js        # Single state container (all objects)
└── object_factory.js       # Creates all object types with closure+freeze
```

### **Client Services**
```
/client/
└── webllm.js              # AI integration (unchanged)
```

### **Assets (Future IPFS Integration)**
```
/assets/
├── images/                 # Sprites and backgrounds
├── audio/                  # Sound effects and music
└── data/                   # Game data and configurations
```

### **Network & Storage (Future Implementation)**
```
/network/
├── holochain_api.js       # Holochain DHT integration
├── solana_api.js          # Solana blockchain integration
└── ipfs_api.js            # IPFS asset loading

/storage/
├── local_storage.js       # Local storage utilities
└── idb_storage.js         # IndexedDB for complex data
```


## Future Integration Preparation

### **Decentralized Features Ready**
- **Objects have network identities** (Solana wallet addresses, IPFS hashes)
- **Scenes shared between peers** (Holochain collaborative worlds)
- **Assets loaded from distributed sources** (IPFS sprites and sounds)
- **Real-time multiplayer** (shared object state synchronization)

### **Scalability Features**
- **Infinite world expansion** (objects loaded on-demand)
- **Complex scene hierarchies** (cities containing buildings containing rooms)
- **Dynamic content generation** (AI-created objects and scenes)
- **Mod support** (custom objects loaded from external sources)

## Benefits Summary

### **Code Quality**
- **67% file reduction** (18 → 6 files)
- **Eliminated code duplication** across renderers
- **Unified patterns** throughout codebase
- **Single point of maintenance** for each system

### **Performance**
- **Single rendering pipeline** optimized for all object types
- **Efficient object serialization** for worker communication
- **Optimized grid calculations** with viewport culling
- **Layer-based rendering** with Z-order optimization

### **Maintainability**
- **Consistent object interface** easy to understand
- **Clear separation of concerns** across threads
- **Easy to add new object types** via factory pattern
- **Comprehensive error handling** through unified systems

### **Future-Proofing**
- **Protocol-agnostic architecture** ready for any network system
- **Modular design** supports unlimited extensibility
- **AI integration** through object-aware context
- **Cross-platform compatibility** via web standards

---

**This universal object architecture transforms Ultimate Pokémon from a simple game into a comprehensive game engine capable of unlimited expansion while maintaining clean, maintainable code.**