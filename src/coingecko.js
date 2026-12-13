/**
 * CoinGecko client.
 *
 * Uses the PUBLIC Demo API (https://api.coingecko.com/api/v3) with NO key
 * by default. If COINGECKO_API_KEY is set (Analyst / Pro plan), it is sent
 * as the x-cg-demo-api-key header, which unlocks the higher rate limit and
 * the /onchain endpoints.
 *
 * Demo rate limit is low (~10-30 calls/min), so every call is spaced out
 * with a small delay and the client makes as few calls as possible
 * (one /coins/{id} call carries almost everything a memo needs).
 *
 * NEVER fake a number: if an endpoint is unavailable, the field is
 * returned as null and the memo says so.
 */

const BASE = "https://api.coingecko.com/api/v3";

// Demo API: keep calls gentle. 1.2s between calls keeps us well under
// the public demo limit even when the CLI makes 2-3 calls in a row.
const DELAY_MS = 1200;
let lastCallAt = 0;

async function throttle() {
  const now = Date.now();
  const wait = DELAY_MS - (now - lastCallAt);
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  lastCallAt = Date.now();
}

function headers() {
  const h = { accept: "application/json" };
  const key = process.env.COINGECKO_API_KEY;
  if (key) h["x-cg-demo-api-key"] = key;
  return h;
}

export async function cgGet(path) {
  await throttle();
  const res = await fetch(`${BASE}${path}`, { headers: headers() });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    const err = new Error(`CoinGecko ${res.status} on ${path}: ${body.slice(0, 200)}`);
    err.status = res.status;
    err.demoBlocked = res.status === 401; // 401 = endpoint needs an API key
    throw err;
  }
  return res.json();
}

export async function ping() {
  return cgGet("/ping");
}

/**
 * Search coins by text query. Used for identity disambiguation: when the
 * user types a ticker/name ("jupiter"), CoinGecko may resolve the raw id
 * to a different, dead token ("Jupiter Project", rank #4839) while the
 * token they meant ("Jupiter Exchange", JUP) sits at the top of search.
 * Returns the raw /search payload (coins[] with id, symbol, name,
 * market_cap_rank). Free endpoint on the Demo API.
 */
export async function searchCoins(query) {
  return cgGet(`/search?query=${encodeURIComponent(query)}`);
}

/**
 * Full coin detail: price, 24h/7d/30d change, market cap, volume, FDV,
 * supply, ATH + ATH date, market-cap rank, categories, Solana contract.
 */
export async function getCoin(id) {
  return cgGet(
    `/coins/${encodeURIComponent(id)}?localization=false&tickers=false` +
      `&market_data=true&community_data=false&developer_data=false&sparkline=false`
  );
}

/**
 * Resolve a Solana contract address to a CoinGecko coin id.
 * GET /coins/solana/contract/{address}
 */
export async function getCoinByContract(address) {
  return cgGet(`/coins/solana/contract/${encodeURIComponent(address)}`);
}

/**
 * Onchain pool data via CoinGecko's /onchain endpoints.
 *
 * DEMO-BLOCKED (verified 2026-12-12): without an API key this returns
 * 401 {"error_code":401, "error_message":"Requests without API key are
 * not allowed for this endpoint."}. With the Analyst key it works.
 * The caller catches the 401 and falls back to GeckoTerminal (public,
 * no key) — see src/geckoterminal.js.
 */
export async function getOnchainToken(network, address) {
  return cgGet(`/onchain/networks/${network}/tokens/${encodeURIComponent(address)}`);
}

export async function getOnchainPools(network, address) {
  return cgGet(
    `/onchain/networks/${network}/tokens/${encodeURIComponent(address)}/pools?page=1`
  );
}

/** True when an API key is configured (onchain endpoints + higher limits). */
export function hasApiKey() {
  return Boolean(process.env.COINGECKO_API_KEY);
}
