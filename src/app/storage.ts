import { Data, restore } from "./model";
const key = "satflow";
let database: Promise<IDBDatabase> | null = null;
function db() {
  return (database ??= new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open("satflow-progress", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("snapshots");
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  }));
}
export async function loadLocal() {
  const raw = localStorage.getItem(key);
  if (raw !== "indexed") return raw ? restore(raw) : null;
  const conn = await db();
  const json = await new Promise<string>((resolve, reject) => {
    const r = conn.transaction("snapshots").objectStore("snapshots").get(key);
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
  return restore(json);
}
let large = false;
export async function saveLocal(d: Data) {
  const raw = JSON.stringify(d);
  if (!large && raw.length < 1800000) {
    try {
      localStorage.setItem(key, raw);
      return;
    } catch {
      large = true;
    }
  }
  large = true;
  const conn = await db();
  await new Promise<void>((resolve, reject) => {
    const tx = conn.transaction("snapshots", "readwrite");
    tx.objectStore("snapshots").put(raw, key);
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error);
  });
  localStorage.setItem(key, "indexed");
}
