
const axios = require("axios");

// --- Allowed Values --- //
const STACKS = ["backend", "frontend"];
const LEVELS = ["debug", "info", "warn", "error", "fatal"];

const BACKEND_PACKAGES = [
  "cache",
  "controller",
  "cron job",
  "domain",
  "handler",
  "repository",
  "route",
  "service",
];

const FRONTEND_PACKAGES = [
  "api",
  "component",
  "hook",
  "page",
  "state",
  "style",
];

const SHARED_PACKAGES = ["auth", "config", "middleware", "utils"];

const TEST_SERVER_URL = "http://28.244.56.144/evaluation-service/logs";

// 🔐 Example: Replace with your actual token
const AUTH_TOKEN = process.env.LOG_API_TOKEN || "your-api-token-here";

// --- Validation --- //
function isValidPackage(stack, pkg) {
  if (SHARED_PACKAGES.includes(pkg)) return true;
  if (stack === "backend" && BACKEND_PACKAGES.includes(pkg)) return true;
  if (stack === "frontend" && FRONTEND_PACKAGES.includes(pkg)) return true;
  return false;
}

// --- Log Function --- //
async function Log(stack, level, pkg, message) {
  if (!STACKS.includes(stack)) throw new Error(`Invalid stack: ${stack}`);
  if (!LEVELS.includes(level)) throw new Error(`Invalid level: ${level}`);
  if (!isValidPackage(stack, pkg)) {
    throw new Error(`Invalid package '${pkg}' for stack '${stack}'`);
  }

  const logPayload = {
    stack,
    level,
    package: pkg,
    message,
    timestamp: new Date().toISOString(),
  };

  try {
    await axios.post(TEST_SERVER_URL, logPayload, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${AUTH_TOKEN}`,
      },
    });

    // Print locally in development
    if (process.env.NODE_ENV !== "production") {
      console.log(
        `[${logPayload.timestamp}] [${level.toUpperCase()}] [${stack}/${pkg}] ${message}`
      );
    }
  } catch (error) {
    console.error("Failed to send log:", error.message);
  }
}

module.exports = { Log };
