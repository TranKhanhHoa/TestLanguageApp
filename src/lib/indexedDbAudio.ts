"use client";

const DB_NAME = "vstep-audio-db";
const DB_VERSION = 1;
const STORE_NAME = "recordings";

function openAudioDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("IndexedDB is not available in this environment."));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error("Failed to open IndexedDB."));
  });
}

export async function saveSpeakingBlobToDb(
  partNumber: 1 | 2 | 3,
  blob: Blob
): Promise<void> {
  if (typeof window === "undefined" || !("indexedDB" in window)) return;
  const db = await openAudioDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.put(blob, `speaking-part-${partNumber}`);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error("Failed to save speaking recording."));
    };
  });
}

export async function getSpeakingBlobFromDb(
  partNumber: 1 | 2 | 3
): Promise<Blob | null> {
  if (typeof window === "undefined" || !("indexedDB" in window)) return null;
  const db = await openAudioDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const request = store.get(`speaking-part-${partNumber}`);
    request.onsuccess = () => {
      const result = request.result;
      resolve(result instanceof Blob ? result : null);
    };
    request.onerror = () => {
      reject(request.error ?? new Error("Failed to load speaking recording."));
    };
    tx.oncomplete = () => db.close();
  });
}

export async function getAllSpeakingBlobsFromDb(): Promise<
  Record<1 | 2 | 3, Blob | null>
> {
  try {
    const [p1, p2, p3] = await Promise.all([
      getSpeakingBlobFromDb(1),
      getSpeakingBlobFromDb(2),
      getSpeakingBlobFromDb(3),
    ]);
    return { 1: p1, 2: p2, 3: p3 };
  } catch {
    return { 1: null, 2: null, 3: null };
  }
}

export async function clearSpeakingBlobsFromDb(): Promise<void> {
  if (typeof window === "undefined" || !("indexedDB" in window)) return;
  try {
    const db = await openAudioDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      store.clear();
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error ?? new Error("Failed to clear recordings."));
      };
    });
  } catch {
    // Ignore cleanup errors if DB doesn't exist yet
  }
}
