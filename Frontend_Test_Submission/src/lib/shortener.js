import { DEFAULT_VALID_MIN } from "./constants";
import { existsCode, addRecord } from "./storage";
import { Log } from "../../../Logging Middleware/loggingMiddleware";

function randomBase62(len = 6) {
  const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_-";
  let out = "";
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function uniqueCode() {
  let tries = 0;
  let code = randomBase62();
  while (existsCode(code) && tries < 1000) {
    code = randomBase62();
    tries++;
  }
  return code;
}

export function createShortRecord({ url, minutes, preferred }) {
  const now = Date.now();
  const validMin = minutes ?? DEFAULT_VALID_MIN;
  const code = preferred || uniqueCode();
  const expiresAt = new Date(now + validMin * 60 * 1000).toISOString();

  const rec = {
    code,
    longUrl: url,
    createdAt: new Date(now).toISOString(),
    expiresAt,
    clicks: [] // each: { ts, source, tz }
  };

  addRecord(rec);
  Log("frontend", "info", "utils", `Short created code=${code} mins=${validMin}`);
  return rec;
}
