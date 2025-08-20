import { STORAGE_KEY } from "./constants";
import { Log } from "../../../Logging Middleware/loggingMiddleware";

export function readAll() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function writeAll(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function addRecord(rec) {
  const all = readAll();
  all.push(rec);
  writeAll(all);
  Log("frontend", "info", "utils", `Record added: ${rec.code}`);
}

export function updateRecord(code, updater) {
  const all = readAll();
  const idx = all.findIndex(r => r.code === code);
  if (idx >= 0) {
    all[idx] = updater(all[idx]);
    writeAll(all);
    Log("frontend", "debug", "utils", `Record updated: ${code}`);
  }
}

export function findByCode(code) {
  return readAll().find(r => r.code === code) || null;
}

export function existsCode(code) {
  return !!findByCode(code);
}
