import Phaser from 'phaser';
import { loadCsv } from './csv-loader.js';
import { putManifest } from './indexeddb-schema.js';
import { detectWebSD } from './websd-loader.js';

class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload() {
    // load placeholder assets or fonts here
  }

  create() {
    this.scene.start('MainScene');
  }
}

class MainScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MainScene' });
  }

  create() {
    const { width, height } = this.scale;
    const txt = this.add.text(width / 2, height / 2, 'Pokemon Infinity', { color: '#ffffff' }).setOrigin(0.5);

    // During boot, load CSV manifests and persist a manifest entry in IndexedDB
    this.loadPrompts();
  }

  async loadPrompts() {
    try {
      const sprites = await loadCsv('/source/client/data/sprites.csv');
      const tiles = await loadCsv('/source/client/data/tileset.csv');
      await putManifest({ name: 'sprites', entries: sprites });
      await putManifest({ name: 'tiles', entries: tiles });
      console.log('Loaded CSV manifests into IndexedDB');
    } catch (err) {
      console.error('Failed to load CSV prompts', err);
    }
    // detect webSD availability
    const websdAvailable = await detectWebSD();
    console.log('web-stable-diffusion available:', websdAvailable);
    if (websdAvailable) {
      try {
        const runtime = await initWebSD();
        // runtime is available; generate from manifests
        await window.webStableDiffusion && (await import('./websd-loader.js')).then(m => m.generateFromManifests());
      } catch (e) {
        console.error('Failed to initialize webSD runtime:', e);
        throw e; // hard-fault as requested
      }
    } else {
      throw new Error('web-stable-diffusion not available on this device (required)');
    }
  }
}

const config = {
  type: Phaser.CANVAS,
  parent: 'game-container',
  width: 800,
  height: 600,
  scene: [BootScene, MainScene]
};

window.game = new Phaser.Game(config);

// bootstrap web-stable-diffusion availability check
async function checkWebSD() {
  // basic presence check - actual integration handled in later task
  const supported = !!window.navigator.gpu; // WebGPU presence as heuristic
  console.log('webSD heuristic WebGPU available:', supported);
  return supported;
}

checkWebSD();


