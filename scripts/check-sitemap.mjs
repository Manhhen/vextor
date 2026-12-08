const baseUrl = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");

async function main() {
  const sitemapUrl = `${baseUrl}/sitemap.xml`;
  console.log(`[check-sitemap] Fetching ${sitemapUrl} ...`);

  const res = await fetch(sitemapUrl);
  if (!res.ok) {
    throw new Error(`Failed to fetch sitemap: HTTP ${res.status}`);
  }

  const xml = await res.text();
  const urls = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1]);
  if (urls.length === 0) {
    throw new Error("No <loc> URLs found in sitemap.xml");
  }

  let failed = 0;
  for (const rawUrl of urls) {
    const parsed = new URL(rawUrl);
    const targetUrl = `${baseUrl}${parsed.pathname}`;
    const pageRes = await fetch(targetUrl);
    const ok = pageRes.ok;
    if (!ok) failed++;
    console.log(`${ok ? "OK " : "ERR"} [${pageRes.status}] ${targetUrl}`);
  }

  console.log(
    `[check-sitemap] Checked ${urls.length} URL(s): ${urls.length - failed} passed, ${failed} failed.`
  );
  if (failed > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(`[check-sitemap] Error: ${err.message}`);
  process.exit(1);
});
