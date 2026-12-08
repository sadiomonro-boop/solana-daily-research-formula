// The Daily Solana Research Formula — make.fun entry.
// Writes one formula text to /output/entry.txt (1-600 chars gate).
// No network, no secrets, no files read outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "DAILY SOLANA RESEARCH FORMULA. " +
  "1) 06:00 UTC GitHub Actions cron pulls Helius RPC (transfers, holders), " +
  "Birdeye (price, volume, liquidity), LunarCrush sentiment; GPT-5 scores " +
  "each token 0-100 on momentum, liquidity, social spike. " +
  "2) 06:30 keep SOL volume +25% 24h, liquidity >$500k, holders +5%; drop rest. " +
  "3) Telegram alerts score >=75 or whale >$1M; Slack 60-74; dedupe " +
  "token+signal 6h, max 3/day/token. " +
  "4) Postgres store; retry 3x backoff; Helius 429 falls back to Birdeye; " +
  "missing data skips token, logs Sentry, never alerts. " +
  "5) 18:00 UTC review logs outcomes, retunes thresholds weekly.";

if (ENTRY.length < 1 || ENTRY.length > 600 || ENTRY.trim().length === 0) {
  console.error(`gate FAIL: entry is ${ENTRY.length} chars, must be 1-600`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`gate OK: wrote /output/entry.txt (${ENTRY.length} chars, 1-600)`);
