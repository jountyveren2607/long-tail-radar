/**
 * Memo generator — markdown due-diligence memo.
 * Every number in the output comes from the `data` object (live API
 * values). Anything unavailable is printed as "tidak tersedia", never
 * invented. Sources are listed per metric.
 */

const fmtUsd = (n, dp = 2) =>
  n === null || n === undefined || Number.isNaN(n)
    ? "tidak tersedia"
    : "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: dp });

const fmtPct = (n) =>
  n === null || n === undefined || Number.isNaN(n)
    ? "tidak tersedia"
    : `${n >= 0 ? "+" : ""}${n.toFixed(2)}%`;

const fmtNum = (n) =>
  n === null || n === undefined || Number.isNaN(n)
    ? "tidak tersedia"
    : Number(n).toLocaleString("en-US");

const fmtPoolCreatedAt = (d) => {
  if (!d) return "tidak tersedia";
  // GeckoTerminal kadang mengisi tanggal default indexing (temuan batch test
  // 12 Des: BONK, RAY, GRASS semuanya "2026-05-01T00:00:0X") — bukan tanggal
  // pembuatan pool sebenarnya. Tandai apa adanya, jangan disajikan sebagai fakta.
  if (/^2026-05-01T00:00:0\d/.test(d)) return "2026-05-01 (tanggal default indexing GeckoTerminal — belum tentu tanggal pool dibuat)";
  return d;
};

export function buildMemo({ coin, score, pool, keyMode, identityWarning, generatedAt }) {
  const m = coin.market_data;
  const d = coin.detail ?? {};
  const lines = [];

  lines.push(`# Due-Diligence Memo: ${coin.name} (${coin.symbol.toUpperCase()})`);
  lines.push("");
  lines.push(`**CoinGecko ID:** \`${coin.id}\` | **Rank market cap:** #${coin.market_cap_rank ?? "tidak tersedia"}`);
  lines.push(`**Kontrak Solana:** \`${d.solanaContract ?? "tidak tersedia"}\``);
  lines.push(`**Kategori:** ${(coin.categories ?? []).filter(Boolean).join(", ") || "tidak tersedia"}`);
  lines.push(`**Dibuat:** ${generatedAt} | **Sumber data:** CoinGecko ${keyMode} API + GeckoTerminal (pool)`);
  lines.push("");

  if (identityWarning) {
    lines.push("## ⚠️ Periksa dulu: token yang dimaksud?");
    lines.push("");
    lines.push(identityWarning);
    lines.push("");
  }

  lines.push("## Ringkasan");
  lines.push("");
  lines.push(
    `${coin.name} diperdagangkan di ${fmtUsd(m.current_price?.usd, 6)} ` +
      `(${fmtPct(m.price_change_percentage_24h)} / 24j, ${fmtPct(m.price_change_percentage_7d)} / 7 hari), ` +
      `dengan market cap ${fmtUsd(m.market_cap?.usd, 0)} dan volume 24j ${fmtUsd(m.total_volume?.usd, 0)}. ` +
      `Skor risiko: **${score.risk ?? "n/a"}/100** — verdict: **${score.verdict}**.`
  );
  lines.push("");

  lines.push("## Metrik kunci (semua dari CoinGecko, live)");
  lines.push("");
  lines.push("| Metrik | Nilai | Sumber |");
  lines.push("|---|---|---|");
  lines.push(`| Harga | ${fmtUsd(m.current_price?.usd, 6)} | CoinGecko /coins/{id} market_data |`);
  lines.push(`| Perubahan 24j | ${fmtPct(m.price_change_percentage_24h)} | CoinGecko market_data |`);
  lines.push(`| Perubahan 7 hari | ${fmtPct(m.price_change_percentage_7d)} | CoinGecko market_data |`);
  lines.push(`| Perubahan 30 hari | ${fmtPct(m.price_change_percentage_30d)} | CoinGecko market_data |`);
  lines.push(`| Market cap | ${fmtUsd(m.market_cap?.usd, 0)} | CoinGecko market_data |`);
  lines.push(`| Volume 24j | ${fmtUsd(m.total_volume?.usd, 0)} | CoinGecko market_data |`);
  lines.push(`| Fully diluted valuation | ${fmtUsd(m.fully_diluted_valuation?.usd, 0)} | CoinGecko market_data |`);
  lines.push(`| Circulating / total / max supply | ${fmtNum(m.circulating_supply)} / ${fmtNum(m.total_supply)} / ${fmtNum(m.max_supply)} | CoinGecko market_data |`);
  lines.push(`| ATH | ${fmtUsd(m.ath?.usd, 4)} pada ${m.ath_date?.usd?.slice(0, 10) ?? "tidak tersedia"} (${fmtPct(m.ath_change_percentage?.usd)} dari ATH) | CoinGecko market_data |`);
  lines.push(`| Rank market cap | #${coin.market_cap_rank ?? "tidak tersedia"} | CoinGecko |`);
  lines.push("");

  lines.push("## Likuiditas onchain (pool)");
  lines.push("");
  if (pool) {
    lines.push(`- **Pool utama:** ${pool.name} (\`${pool.address}\`)`);
    lines.push(`- **Reserve pool:** ${fmtUsd(pool.reserveUsd, 2)}`);
    lines.push(`- **Volume pool 24j:** ${fmtUsd(pool.volume24hUsd, 0)} (vs volume total ${fmtUsd(m.total_volume?.usd, 0)} — sebagian besar volume ada di CEX)`);
    lines.push(`- **Pool dibuat:** ${fmtPoolCreatedAt(pool.poolCreatedAt)}`);
    lines.push(`- **Transaksi pool 24j:** ${pool.txns24h ? `${pool.txns24h.buys} beli / ${pool.txns24h.sells} jual` : "tidak tersedia"}`);
    lines.push(`- **Sumber:** ${pool.source}`);
  } else {
    lines.push("- Data pool tidak tersedia (GeckoTerminal tidak menemukan pool untuk token ini, atau CoinGecko /onchain butuh API key — lihat catatan di bawah).");
  }
  lines.push("");

  lines.push("## Skor risiko (transparan, 0-100 — makin tinggi makin berisiko)");
  lines.push("");
  lines.push("| Faktor | Nilai | Skor | Catatan |");
  lines.push("|---|---|---|---|");
  for (const f of score.factors) {
    // Disclosed imputation (fix A): a missing factor shows its imputed
    // score with a marker instead of a silent "—".
    const s =
      f.score === null
        ? "—"
        : `${f.score}/${f.max}${f.imputed ? " *" : ""}${f.floored ? " †" : ""}`;
    const v = f.value ?? (f.imputed ? "tidak tersedia (imputasi hati-hati — lihat catatan)" : "tidak tersedia");
    const note = f.imputed
      ? `${f.note} *Data tidak tersedia — dihitung dengan imputasi hati-hati 60% dari maksimum (${f.score}/${f.max}), bukan data asli.`
      : f.note;
    lines.push(`| ${f.name} | ${v} | ${s} | ${note} |`);
  }
  lines.push("");
  lines.push(
    `**Total: ${score.risk ?? "n/a"}/100** (dari ${score.maxTotal} poin maksimum — penyebut tetap 105 walau ada faktor yang datanya hilang, jadi skor tetap sebanding). ` +
      `**Kelengkapan data: ${score.completeness ?? "?"} faktor tersedia**` +
      (score.imputedFactors?.length
        ? ` — imputasi hati-hati dipakai untuk: ${score.imputedFactors.join(", ")}.`
        : ".")
  );
  if (score.factors.some((f) => f.floored)) {
    lines.push("");
    lines.push("† Floor volatilitas: token nyaris tidak diperdagangkan (likuiditas 45/45) — harga yang tidak bergerak bukan stabilitas.");
  }
  lines.push("");

  lines.push("## Verdict");
  lines.push("");
  lines.push(`**${score.verdict.toUpperCase()}**`);
  lines.push("");
  if (score.verdict === "layak diteliti lanjut") {
    lines.push("Profil risiko relatif rendah dari data yang tersedia. Tetap perlu riset lanjutan (tim, tokenomics unlock schedule, audit) sebelum keputusan apa pun.");
  } else if (score.verdict === "hati-hati") {
    lines.push("Ada sinyal campuran: sebagian faktor terlihat sehat, sebagian berisiko. Jangan buru-buru — cek faktor berisiko di atas dan riset lanjutan sebelum memutuskan.");
  } else if (score.verdict === "skip") {
    lines.push("Profil risiko tinggi dari data yang tersedia. Alasan utama ada di faktor dengan skor tertinggi di atas.");
  } else {
    lines.push("Data tidak cukup untuk memberi verdict.");
  }
  lines.push("");
  lines.push("## Yang belum bisa dicek (jujur, bukan ditebak)");
  lines.push("");
  lines.push("- **Konsentrasi holder / top holders:** tidak tersedia di CoinGecko Demo API maupun GeckoTerminal. Butuh Solana RPC / holder API (roadmap).");
  if (score.imputedFactors?.length) {
    lines.push(
      `- **Faktor dengan imputasi hati-hati (${score.completeness} faktor tersedia):** ${score.imputedFactors.join(", ")} — datanya tidak tersedia di API, jadi dihitung 60% dari maksimum dan ditandai di tabel skor. Verdict tidak membalik hanya karena satu datapoint hilang, tapi angka ini bukan data asli.`
    );
  }
  if (keyMode === "Demo (tanpa key)") {
    lines.push("- **Endpoint CoinGecko /onchain:** demo-blocked (401 tanpa API key, terverifikasi 2026-12-12). Data pool di atas berasal dari GeckoTerminal publik sebagai fallback. Dengan CoinGecko Analyst key, data pool akan diambil langsung dari CoinGecko /onchain.");
  }
  lines.push("");
  lines.push("---");
  lines.push("*Memo ini bukan saran investasi. Semua angka diambil live dari API yang tercantum; periksa ulang sebelum mengambil keputusan.*");

  return lines.join("\n");
}
