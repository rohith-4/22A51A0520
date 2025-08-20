import { SHORTCODE_REGEX } from "./constants";
import { existsCode } from "./storage";

export function isValidUrl(value) {
  try { new URL(value); return true; } catch { return false; }
}

export function isValidMinutes(value) {
  return Number.isInteger(value) && value > 0 && value <= 60 * 24 * 365; // cap 1y
}

export function validateShortcode(code) {
  if (!SHORTCODE_REGEX.test(code)) return "Shortcode must be 3–16 chars, alphanumeric/underscore/dash.";
  if (existsCode(code)) return "Shortcode already in use.";
  return null;
}
