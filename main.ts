// The Daily Solana Research Formula — make.fun entry.
// Writes one formula text to /output/entry.txt (1-600 chars gate).
// No network, no secrets, no files read outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "1) 06:00 UTC cron scores Birdeye top 100 by 24h volume: Helius " +
  "transfers/holders, Birdeye price/volume/liquidity, LunarCrush; GPT-5 " +
  "scores top 50 0-100 on momentum/liquidity. " +
  "2) 06:30 keep volume +25% vs prev 24h, liquidity >$500k, holders +5%/24h. " +
  "3) Alerts 06:30, whale watch all day: Telegram >=75 or single transfer " +
  ">$1M, Slack 60-74; dedupe token+signal 6h, max 3/day. " +
  "4) Retry 3x; Helius 429 then drops on-chain fields, Birdeye price only; " +
  "bad data skips token, logs Sentry. " +
  "5) Outage/empty run pages on-call; 18:00 log alerts' 24h return, human " +
  "retunes weekly on hit-rate.";

if (ENTRY.length < 1 || ENTRY.length > 600 || ENTRY.trim().length === 0) {
  console.error(`gate FAIL: entry is ${ENTRY.length} chars, must be 1-600`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`gate OK: wrote /output/entry.txt (${ENTRY.length} chars, 1-600)`);
