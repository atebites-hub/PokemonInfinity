// Simple IndexedDB helper for storing generated assets and manifests
const DB_NAME = 'pokemon-infinity-assets';
const DB_VERSION = 1;

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = function (e) {
      const db = e.target.result;
      if (!db.objectStoreNames.contains('assets')) {
        const store = db.createObjectStore('assets', { keyPath: 'id' });
        store.createIndex('by-type', 'type');
      }
      if (!db.objectStoreNames.contains('manifests')) {
        db.createObjectStore('manifests', { keyPath: 'name' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function putAsset(asset) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(['assets'], 'readwrite');
    const store = tx.objectStore('assets');
    const r = store.put(asset);
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}

export async function getAsset(id) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(['assets'], 'readonly');
    const store = tx.objectStore('assets');
    const r = store.get(id);
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}

export async function putManifest(manifest) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(['manifests'], 'readwrite');
    const store = tx.objectStore('manifests');
    const r = store.put(manifest);
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}

export async function getManifest(name) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(['manifests'], 'readonly');
    const store = tx.objectStore('manifests');
    const r = store.get(name);
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}


