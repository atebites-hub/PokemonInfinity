// web-stable-diffusion (webSD) integration layer
import { getManifest, getAsset, putAsset } from './indexeddb-schema.js';

export async function detectWebSD() {
  // heuristic: presence of WebGPU
  return !!window.navigator.gpu;
}

// initWebSD expects the web-stable-diffusion runtime to be provided as a global
// `window.webStableDiffusion` by including the webSD bundle on the page. This
// function will hard-fail if the runtime is unavailable (per project decision).
export async function initWebSD() {
  if (!(await detectWebSD())) throw new Error('web-stable-diffusion not available on this device (WebGPU not found)');
  if (!window.webStableDiffusion || typeof window.webStableDiffusion.generate !== 'function') {
    throw new Error('web-stable-diffusion runtime not loaded on the page. Include the webSD bundle before initializing.');
  }
  if (typeof window.webStableDiffusion.init === 'function') {
    await window.webStableDiffusion.init();
  }
  return window.webStableDiffusion;
}

async function generateImageForPrompt(runtime, prompt, opts = {}) {
  // The runtime is expected to expose an async `generate(prompt, opts)` that
  // returns a Blob or ArrayBuffer containing PNG/JPEG image bytes.
  const generated = await runtime.generate(prompt, opts);
  if (generated instanceof Blob) return generated;
  if (generated instanceof ArrayBuffer) return new Blob([generated], { type: 'image/png' });
  // If runtime returned a data URL or string, convert to blob
  if (typeof generated === 'string' && generated.startsWith('data:')) {
    const res = await fetch(generated);
    return await res.blob();
  }
  throw new Error('Unsupported generated image type from webSD runtime');
}

// Generate assets from manifests ('sprites' and 'tiles') and store them in IndexedDB
export async function generateFromManifests() {
  const runtime = window.webStableDiffusion;
  if (!runtime) throw new Error('web-stable-diffusion runtime not initialized');

  const spritesManifest = await getManifest('sprites');
  const tilesManifest = await getManifest('tiles');

  const manifests = [];
  if (spritesManifest && Array.isArray(spritesManifest.entries)) manifests.push({ type: 'sprite', manifest: spritesManifest });
  if (tilesManifest && Array.isArray(tilesManifest.entries)) manifests.push({ type: 'tile', manifest: tilesManifest });

  for (const { type, manifest } of manifests) {
    for (const entry of manifest.entries) {
      const id = `${type}:${entry.key}`;
      const existing = await getAsset(id);
      if (existing) continue; // already present
      // generate image using the entry.description as prompt
      const blob = await generateImageForPrompt(runtime, entry.description, { width: 64, height: 64 });
      const asset = {
        id,
        type,
        key: entry.key,
        blob,
        metadata: { prompt: entry.description, createdAt: Date.now() }
      };
      await putAsset(asset);
      console.log('Stored generated asset', id);
    }
  }
}


