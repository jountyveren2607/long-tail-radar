#!/usr/bin/env node
/**
 * Long Tail Radar — CLI
 *
 *   npm run memo -- <coin-id-atau-kontrak-solana> [--out file.md]
 *
 * Contoh:
 *   npm run memo -- grass
 *   npm run memo -- Grass7B4RdKfBCjTKgSqnXkqjwiGvQyFbuSCUJr3XXjs --out examples/sample-memo.md
 *
 * Env (opsional, via .env — JANGAN commit key):
 *   COINGECKO_API_KEY   Analyst/Pro key -> unlock /onchain + limit lebih tinggi.
 *                        Tanpa key, pakai Demo API publik + GeckoTerminal fallback.
 */
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Mini .env loader (stdlib only, no dotenv dep): reads <project>/.env
// if present and sets vars that aren't already in the environment.
const envPath = join(dirname(fileURLToPath(import.meta.url)), "..", ".env");
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
    if (m && m[2] && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
import {
  getCoin,
  getCoinByContract,
  getOnchainPools,
  hasApiKey,
  ping,
  searchCoins,
} from "./coingecko.js";
import { getTopPools, summarizeTopPool } from "./geckoterminal.js";
import { scoreToken } from "./score.js";
import { buildMemo } from "./memo.js";

const SOLANA_ADDR = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

function usage() {
  console.error(
    "Pakai: npm run memo -- <coin-id CoinGecko atau alamat kontrak Solana> [--out file.md]"
  );
  console.error("Contoh: npm run memo -- grass");
  process.exit(2);
}

async function main() {
  const args = process.argv.slice(2).filter((a) => a !== "--");
  const outIdx = args.indexOf("--out");
  let outFile = null;
  if (outIdx >= 0) {
    outFile = args[outIdx + 1];
    args.splice(outIdx, 2);
  }
  const input = args[0];
  if (!input) usage();

  const keyMode = hasApiKey() ? "Analyst/Pro (dengan key)" : "Demo (tanpa key)";
  console.error(`[long-tail-radar] CoinGecko ${keyMode} — mengambil data live...`);

  // 1. Resolve input -> coin id
  let coin;
  if (SOLANA_ADDR.test(input)) {
    console.error(`[long-tail-radar] input terlihat seperti alamat kontrak Solana, resolve via /coins/solana/contract/...`);
    coin = await getCoinByContract(input);
  } else {
    coin = await getCoin(input);
  }
  const solanaContract = coin.platforms?.solana ?? (SOLANA_ADDR.test(input) ? input : null);

  // 1b. Identity check (temuan batch test 12 Des): CoinGecko id mentah bisa
  // resolve ke token yang salah tanpa peringatan — "jupiter" = Jupiter
  // Project (rank #4839, mcap $142 rb, token mati 2021), bukan Jupiter
  // Exchange (JUP). Dua sinyal murah, tanpa menebak:
  //   (a) token hasil resolve rank-nya sangat rendah / mcap sangat kecil;
  //   (b) /search untuk input yang sama menempatkan token lain dengan
  //       ticker yang sama di atas token hasil resolve.
  // Keduanya hanya menghasilkan PERINGATAN di memo, bukan mengganti token
  // (yang benar tetap ditentukan user lewat id/alamat yang tepat).
  let identityWarning = null;
  const rank = coin.market_cap_rank ?? null;
  const mcap = coin.market_data?.market_cap?.usd ?? null;
  if (rank === null || rank > 1000 || (mcap !== null && mcap < 1_000_000)) {
    identityWarning =
      `Token hasil resolve (${coin.name}, rank #${rank ?? "tidak tersedia"}, ` +
      `market cap ${mcap !== null ? "$" + Math.round(mcap).toLocaleString("en-US") : "tidak tersedia"}) ` +
      `terlihat kecil / tidak aktif — pastikan ini token yang kamu maksud, bukan token lain dengan ticker sama. ` +
      `Pakai alamat kontrak Solana kalau ragu.`;
  }
  if (!SOLANA_ADDR.test(input)) {
    try {
      const s = await searchCoins(input);
      const top = (s.coins ?? [])[0];
      if (
        top &&
        top.id !== coin.id &&
        typeof top.symbol === "string" &&
        typeof coin.symbol === "string" &&
        top.symbol.toLowerCase() === coin.symbol.toLowerCase()
      ) {
        identityWarning =
          `Hasil pencarian teratas untuk "${input}" adalah ${top.name} (${top.symbol.toUpperCase()}, ` +
          `id \`${top.id}\`, rank #${top.market_cap_rank ?? "tidak tersedia"}), ` +
          `bukan ${coin.name} (id \`${coin.id}\`) yang dipakai memo ini. ` +
          `Cek dulu — kemungkinan kamu memaksudkan token yang satunya.`;
      }
    } catch (e) {
      // /search gagal (mis. rate limit) — memo tetap jalan tanpa cek ini.
      console.error(`[long-tail-radar] cek /search gagal (${e.message.slice(0, 100)}), lanjut tanpa disambiguasi.`);
    }
  }
  if (identityWarning) console.error(`[long-tail-radar] PERINGATAN: ${identityWarning}`);

  // 2. Pool / liquidity data.
  //    Prefer CoinGecko /onchain when a key exists; otherwise it 401s
  //    (demo-blocked, verified) and we fall back to GeckoTerminal public API.
  let pool = null;
  if (solanaContract) {
    if (hasApiKey()) {
      try {
        const oc = await getOnchainPools("solana", solanaContract);
        const p = oc?.data?.[0]?.attributes;
        if (p) {
          pool = {
            name: p.name,
            address: p.address,
            priceUsd: Number(p.base_token_price_usd),
            reserveUsd: Number(p.reserve_in_usd),
            volume24hUsd: Number(p.volume_usd?.h24 ?? 0),
            priceChange24hPct: Number(p.price_change_percentage?.h24 ?? NaN),
            poolCreatedAt: p.pool_created_at ?? null,
            txns24h: p.transactions?.h24 ?? null,
            poolsFound: oc.data.length,
            source: "CoinGecko /onchain API",
          };
        }
      } catch (e) {
        console.error(`[long-tail-radar] CoinGecko /onchain gagal (${e.message.slice(0, 120)}), fallback ke GeckoTerminal...`);
      }
    }
    if (!pool) {
      try {
        const gt = await getTopPools("solana", solanaContract);
        pool = summarizeTopPool(gt);
      } catch (e) {
        console.error(`[long-tail-radar] GeckoTerminal juga gagal: ${e.message} — memo lanjut tanpa data pool.`);
      }
    }
  }

  // 3. Score from live data only
  const m = coin.market_data ?? {};
  const score = scoreToken({
    marketCapUsd: m.market_cap?.usd ?? 0,
    volume24hUsd: m.total_volume?.usd ?? 0,
    priceChange7dPct: m.price_change_percentage_7d?.usd ?? m.price_change_percentage_7d ?? null,
    athDate: m.ath_date?.usd ?? null,
    circulatingSupply: m.circulating_supply ?? null,
    totalSupply: m.total_supply ?? null,
  });

  // 4. Memo
  const memo = buildMemo({
    coin: { ...coin, detail: { solanaContract } },
    score,
    pool,
    keyMode,
    identityWarning,
    generatedAt: new Date().toISOString(),
  });

  if (outFile) {
    writeFileSync(outFile, memo + "\n", "utf8");
    console.error(`[long-tail-radar] memo disimpan: ${outFile}`);
  }
  console.log(memo);
}

main().catch((e) => {
  console.error(`[long-tail-radar] ERROR: ${e.message}`);
  if (e.status === 404) console.error("Token tidak ditemukan di CoinGecko — cek id atau alamat kontraknya.");
  if (e.status === 429) console.error("Rate limit Demo API tercapai — tunggu sebentar lalu coba lagi.");
  process.exit(1);
});
