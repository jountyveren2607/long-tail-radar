/**
 * Transparent risk scoring — every input is a fetched value, every
 * sub-score shows its formula and its source. No invented data.
 *
 * Risk score 0-100 (higher = riskier), built from four factors:
 *   1. Liquidity  — 24h volume / market cap. Thin trading = hard to exit.
 *   2. Volatility — |7d price change|. Big swings = higher risk.
 *   3. Age        — days since first on-chain/price signal (ATH date is
 *                   the earliest reliable timestamp CoinGecko returns
 *                   when genesis_date is null). Younger = riskier.
 *   4. Dilution   — circulating / total supply. Low float = future
 *                   unlock pressure.
 *   5. Holder concentration — NOT available from the CoinGecko Demo API
 *                   (no top-holders endpoint) and NOT available from
 *                   GeckoTerminal. It is reported as UNKNOWN and flagged,
 *                   never guessed. The Analyst key does not unlock it
 *                   either; it needs a Solana RPC / holder API (roadmap).
 *
 * Verdict thresholds (documented, tunable in one place):
 *   score < 35  -> "layak diteliti lanjut" (worth deeper research)
 *   35-60       -> "hati-hati" (proceed with caution)
 *   > 60        -> "skip"
 * Unknown holder data caps the best possible verdict at "hati-hati"
 * unless the rest of the profile is exceptionally clean — no, it does
 * not: unknown concentration is a stated gap, not a penalty. The memo
 * says so explicitly.
 *
 * Three calibration fixes (2026-12-12, see examples/calibration-risky-2026-12-12.md):
 *   A. Missing factor data is NOT silently normalised away. A factor
 *      with no data gets a disclosed cautious imputation — 60% of its
 *      max — flagged `imputed: true`, and the denominator stays frozen
 *      at 105 (the full max of the four scored factors). The memo shows
 *      data completeness ("kelengkapan data: 3/4 faktor") so the same
 *      token cannot flip verdict just because one datapoint went missing.
 *   B. Volatility floor for dead tokens: when liquidity scores 45/45
 *      (turnover <0.5%, practically no trading), volatility is floored
 *      at 15/35. A price that does not move because nobody trades is not
 *      stability — a dead token must not look "calm".
 *   C. Extreme turnover is not healthy liquidity: turnover >20% in 24h
 *      gets a minimum liquidity score of 15/45 (possible wash trading /
 *      extraordinary event, not deep liquidity).
 */

export function scoreToken(d) {
  const factors = [];

  // Disclosed cautious imputation for a missing factor (fix A):
  // 60% of the factor max, flagged so the memo can say so plainly.
  // The denominator stays frozen at the full 105 — missing data never
  // shrinks the scale and therefore cannot flip a verdict by itself.
  const impute = (max) => Math.round(max * 0.6);

  // 1. Liquidity: volume24h / marketCap
  const liqRatio = d.marketCapUsd > 0 ? d.volume24hUsd / d.marketCapUsd : null;
  let liqScore;
  let liqImputed = false;
  if (liqRatio === null) {
    liqScore = impute(45);
    liqImputed = true;
  } else if (liqRatio >= 0.05) liqScore = 5; // >=5% daily turnover: deep
  else if (liqRatio >= 0.02) liqScore = 15;
  else if (liqRatio >= 0.005) liqScore = 30;
  else liqScore = 45; // <0.5%: very thin
  // Fix C: turnover >20% is not healthy liquidity — floor at 15/45.
  let liqExtreme = false;
  if (liqRatio !== null && liqRatio > 0.2 && liqScore < 15) {
    liqScore = 15;
    liqExtreme = true;
  }
  factors.push({
    name: "Likuiditas",
    value: liqRatio === null ? null : `${(liqRatio * 100).toFixed(2)}% volume/market-cap 24j`,
    score: liqScore,
    max: 45,
    imputed: liqImputed,
    note:
      "volume 24j dibagi market cap (CoinGecko market_data). >=5% = dalam." +
      (liqExtreme
        ? " Turnover >20% = ekstrem (kemungkinan wash trading / event luar biasa), bukan likuiditas sehat — skor minimal 15."
        : ""),
  });

  // 2. Volatility: |7d change|
  const vol7 = Math.abs(d.priceChange7dPct ?? NaN);
  let volScore;
  let volImputed = false;
  if (Number.isNaN(vol7)) {
    volScore = impute(35);
    volImputed = true;
  } else if (vol7 <= 10) volScore = 5;
  else if (vol7 <= 25) volScore = 15;
  else if (vol7 <= 50) volScore = 25;
  else volScore = 35;
  // Fix B: a dead token must not look "calm". When liquidity is 45/45
  // (practically no trading), the price barely moves because nobody
  // trades — floor volatility at 15/35.
  let volFloored = false;
  if (liqScore === 45 && volScore < 15) {
    volScore = 15;
    volFloored = true;
  }
  factors.push({
    name: "Volatilitas (7 hari)",
    value: Number.isNaN(vol7) ? null : `${d.priceChange7dPct.toFixed(2)}% dalam 7 hari`,
    score: volScore,
    max: 35,
    imputed: volImputed,
    floored: volFloored,
    note:
      "|perubahan harga 7 hari| (CoinGecko market_data). >50% = sangat volatil." +
      (volFloored
        ? " Floor 15/35: likuiditas 45/45 (nyaris tidak diperdagangkan) — harga 'tenang' karena tidak ada yang trading, bukan karena stabil."
        : ""),
  });

  // 3. Age: days since ATH date (earliest reliable timestamp available)
  let ageScore = null;
  let ageDays = null;
  let ageImputed = false;
  if (d.athDate) {
    ageDays = Math.floor((Date.now() - new Date(d.athDate).getTime()) / 86400000);
    if (ageDays >= 730) ageScore = 0; // 2+ years
    else if (ageDays >= 365) ageScore = 5;
    else if (ageDays >= 90) ageScore = 10;
    else ageScore = 15; // <90 days
  } else {
    ageScore = impute(15);
    ageImputed = true;
  }
  factors.push({
    name: "Umur token",
    value: ageDays === null ? null : `~${ageDays} hari sejak ATH pertama (${d.athDate.slice(0, 10)})`,
    score: ageScore,
    max: 15,
    imputed: ageImputed,
    note:
      "Umur diukur dari tanggal ATH (CoinGecko) karena genesis_date sering null. " +
      "Token <90 hari = lebih berisiko.",
  });

  // 4. Dilution: circulating / total supply
  let dilScore = null;
  let circRatio = null;
  let dilImputed = false;
  if (d.circulatingSupply && d.totalSupply) {
    circRatio = d.circulatingSupply / d.totalSupply;
    if (circRatio >= 0.8) dilScore = 0;
    else if (circRatio >= 0.5) dilScore = 3;
    else if (circRatio >= 0.25) dilScore = 7;
    else dilScore = 10;
  } else {
    dilScore = impute(10);
    dilImputed = true;
  }
  factors.push({
    name: "Dilusi / unlock",
    value:
      circRatio === null
        ? null
        : `${(circRatio * 100).toFixed(1)}% supply beredar dari total supply`,
    score: dilScore,
    max: 10,
    imputed: dilImputed,
    note: "circulating / total supply (CoinGecko market_data). <25% beredar = tekanan unlock besar.",
  });

  // 5. Holder concentration — unavailable, reported honestly.
  factors.push({
    name: "Konsentrasi holder",
    value: null,
    score: null,
    max: null,
    note:
      "TIDAK TERSEDIA: CoinGecko Demo API tidak punya endpoint top-holders, " +
      "dan GeckoTerminal juga tidak menyediakannya. Bukan ditebak — butuh Solana RPC / holder API (roadmap).",
  });

  // Fix A: the denominator is FROZEN at 105 — the full max of the four
  // scored factors (45+35+15+10). A missing factor is imputed (60% of
  // max, disclosed) instead of shrinking the scale, so the same token
  // cannot flip verdict just because one datapoint went missing.
  // The holder factor (max null) is never scored and never counts here.
  const scoredFactors = factors.filter((f) => f.max !== null);
  const total = scoredFactors.reduce((s, f) => s + f.score, 0);
  const maxTotal = 105;
  const available = scoredFactors.filter((f) => !f.imputed).length;
  const imputedFactors = scoredFactors.filter((f) => f.imputed).map((f) => f.name);
  const risk = Math.round((total / maxTotal) * 100);

  let verdict;
  if (risk < 35) verdict = "layak diteliti lanjut";
  else if (risk <= 60) verdict = "hati-hati";
  else verdict = "skip";

  return {
    risk,
    verdict,
    factors,
    maxTotal,
    // Data completeness, shown in the memo: e.g. "3/4".
    completeness: `${available}/${scoredFactors.length}`,
    availableFactors: available,
    totalFactors: scoredFactors.length,
    imputedFactors,
  };
}
