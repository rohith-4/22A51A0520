import { updateRecord } from "./storage";
import { Log } from "../../../Logging Middleware/loggingMiddleware";

export function recordClick(code, source = "app") {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "unknown";
  const entry = { ts: new Date().toISOString(), source, tz };
  updateRecord(code, (rec) => {
    const next = { ...rec, clicks: [...rec.clicks, entry] };
    return next;
  });
  Log("frontend", "info", "utils", `Click recorded code=${code} src=${source} tz=${tz}`);
}
