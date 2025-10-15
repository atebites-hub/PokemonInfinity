# Client Guidelines

This document provides design and coding standards for the client of Ultimate Pokémon, ensuring consistent UI/UX and maintainable code. It is derived from the PRD and should remain code-free but prescriptive.

---

## Fonts
- Primary: Pixelated Generation 3–style font for all in-game text (dialogue, menus, battle stats). Scale for mobile readability (e.g., ~4.85x).  
- Fallback: System-safe sans-serif for landing page and control labels if custom font fails.  
- Usage: Canvas renders in-game text; CSS sets landing page/control fonts.

---

## Color Palette
- Backdrop: Black (#000000) for canvas and landing background; White (#FFFFFF) for key text; Gray (#808080) for UI containers.  
- Accents: Red (#FF0000), Blue (#0000FF), Green (#00FF00), Yellow (#FFFF00) for types, bars, and highlights.  
- Usage: High contrast for mobile; reserved accents for semantic cues (HP, selection, status).

---

## Spacing & Layout Rules
- Landscape-first layout: central canvas viewport flanked by fixed-width control columns (D-pad left, A/B right).  
- Canvas: Maintains fixed aspect ratio; scales to fill between control columns; object-fit containment.  
- Controls: Fixed width; vertically centered; touch-friendly sizing.  
- Landing page: Full-screen with central “Launch Game” CTA; responsive typography.

---

## Preferred UI Library or Framework
- Choice: **Phaser 3** for game engine (preferred) and Vanilla HTML/CSS for landing/controls.  
- Rationale: Phaser provides built-in tilemap, sprite, scene, input, and asset management tailored for 2D games; it reduces boilerplate and accelerates development for sprite/tile-based RPGs while integrating with the Canvas renderer.  
- Usage: Use Phaser for game scenes, tilemaps, sprite animation, and input. Continue to use native HTML/CSS for the landing page, controls, and non-game UI. Service Worker + IndexedDB remain the standard for offline asset caching.

---

## Icon Set
- Pixel-art icons scaled for touch; consistent outline/fill styling.  
- Source: custom or adapted with proper attribution.  
- Usage: Canvas for in-game UI; CSS for control labels.

---

## In-Game Canvas Design Elements
- Sprites: Pixel-art sprites at base sizes; scaled appropriately per viewport.  
- Tiles: Grid-based tiles with LOD-minded scaling; avoid distortion artifacts.  
- Battle Screen: Clear health/status bars; readable menus/dialogue; maintain accessibility contrast.  
- Controls: Consistent placement; responsive for thumb reach; avoid occluding critical canvas areas.

---

## Notes
- Responsive: Landscape-first; canvas scales, controls remain accessible.  
- Performance: Optimize draw calls and minimize layout thrash; prefer pre-rendered layers.  
-- Control placement: Left/right columns for thumb reach.

---

This document ensures a consistent, responsive design that captures the essence of Pokémon Generation 3 in a landscape, GBA-style layout suitable for web browsers.
---

## Overview

This document outlines design and style guidelines for the client (HTML/CSS/JS) layer. Keep implementation details in `docs/code/`.

(The remainder of the original frontend guidance remains unchanged — see the full file for UI patterns, fonts, colors, spacing, and controls.)

