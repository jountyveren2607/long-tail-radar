/**
 * GeckoTerminal public API — free, no key required.
 *
 * Used as the fallback for onchain pool / liquidity data while the
 * CoinGecko /onchain endpoints are demo-blocked (401 without an API key).
 * Once the Analyst key arrives, src/coingecko.js getOnchainPools() is
 * preferred and this stays as a secondary source.
 *
 * Docs: https://www.geckoterminal.com/api
 */

const BASE = "https://api.geckoterminal.com/api/v2";

async function gtGet(path) {
  const res = await fetch(`${BASE}${path}`, { headers: { accept: "application/json" } });
  if (!res.ok) throw new Error(`GeckoTerminal ${res.status} on ${path}`);
  return res.json();
}

/** Top pools for a token on a network (default solana). Returns raw JSON. */
export async function getTopPools(network, address) {
  return gtGet(`/networks/${network}/tokens/${encodeURIComponent(address)}/pools?page=1`);
}

/** Token info (price, FDV, market cap, 24h volume, total reserve). */
export async function getToken(network, address) {
  return gtGet(`/networks/${network}/tokens/${encodeURIComponent(address)}`);
}

/**
 * Normalised summary of the single most liquid pool, or null when
 * GeckoTerminal has no pool data for the token. All numbers come
 * straight from the API response — nothing is estimated here.
 */
export function summarizeTopPool(poolsJson) {
  const pools = poolsJson?.data;
  if (!Array.isArray(pools) || pools.length === 0) return null;
  // GeckoTerminal returns pools sorted by liquidity desc.
  const p = pools[0].attributes;
  return {
    name: p.name,
    address: p.address,
    priceUsd: Number(p.base_token_price_usd),
    reserveUsd: Number(p.reserve_in_usd),
    volume24hUsd: Number(p.volume_usd?.h24 ?? 0),
    priceChange24hPct: Number(p.price_change_percentage?.h24 ?? NaN),
    poolCreatedAt: p.pool_created_at ?? null,
    txns24h: p.transactions?.h24 ?? null,
    poolsFound: pools.length,
    source: "GeckoTerminal public API (api.geckoterminal.com)",
  };
}
