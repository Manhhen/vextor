const baseUrl = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const requiredHeaders = [
  ["x-content-type-options", "nosniff"],
  ["x-frame-options", "DENY"],
  ["content-security-policy"],
];

function recordFailure(errors, message) {
  errors.push(message);
  console.error(`ERR ${message}`);
}

async function main() {
  const errors = [];
  console.log(`[check-sitemap] Base URL: ${baseUrl}`);

  let robotsRes;
  try {
    robotsRes = await fetch(`${baseUrl}/robots.txt`);
    const robots = await robotsRes.text();
    if (!robotsRes.ok) recordFailure(errors, `robots.txt returned HTTP ${robotsRes.status}`);
    for (const directive of [/^\s*Disallow:\s*\/dashboard\s*$/im, /^\s*Disallow:\s*\/api\/\s*$/im, /^\s*Sitemap:\s*\S+/im]) {
      if (!directive.test(robots)) recordFailure(errors, `robots.txt is missing ${directive.source}`);
    }
  } catch (error) {
    recordFailure(errors, `robots.txt fetch failed: ${error.message}`);
  }

  let urls = [];
  try {
    const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
    if (!sitemapRes.ok) throw new Error(`HTTP ${sitemapRes.status}`);
    const xml = await sitemapRes.text();
    urls = Array.from(xml.matchAll(/<loc>\s*(.*?)\s*<\/loc>/gi), (match) => match[1]);
    if (urls.length === 0) recordFailure(errors, "sitemap.xml contains no <loc> URLs");
  } catch (error) {
    recordFailure(errors, `sitemap.xml fetch failed: ${error.message}`);
  }

  let checked = 0;
  let passed = 0;
  for (const rawUrl of urls) {
    let targetUrl;
    try {
      const parsed = new URL(rawUrl);
      targetUrl = `${baseUrl}${parsed.pathname}${parsed.search}`;
    } catch {
      recordFailure(errors, `Invalid sitemap URL: ${rawUrl}`);
      continue;
    }

    checked++;
    try {
      const pageRes = await fetch(targetUrl);
      const html = await pageRes.text();
      let pageFailed = false;
      if (pageRes.status !== 200) {
        recordFailure(errors, `${targetUrl} returned HTTP ${pageRes.status}`);
        pageFailed = true;
      }
      for (const [header, expected] of requiredHeaders) {
        const value = pageRes.headers.get(header);
        if (!value || (expected && value.toLowerCase() !== expected.toLowerCase())) {
          recordFailure(errors, `${targetUrl} missing/invalid ${header}${expected ? ` (expected ${expected})` : ""}`);
          pageFailed = true;
        }
      }
      const title = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1];
      if (!title || !title.replace(/<[^>]*>/g, "").includes("Vextor")) {
        recordFailure(errors, `${targetUrl} has no <title> containing Vextor`);
        pageFailed = true;
      }
      if (!/<meta\b(?=[^>]*\bname\s*=\s*["']description["'])[^>]*\bcontent\s*=\s*["'][^"']+["'][^>]*>/i.test(html)) {
        recordFailure(errors, `${targetUrl} has no meta description`);
        pageFailed = true;
      }
      if (!/<link\b(?=[^>]*\brel\s*=\s*["']canonical["'])[^>]*\bhref\s*=\s*["'][^"']+["'][^>]*>/i.test(html)) {
        recordFailure(errors, `${targetUrl} has no canonical link`);
        pageFailed = true;
      }
      if (!/<script\b(?=[^>]*\btype\s*=\s*["']application\/ld\+json["'])[^>]*>[\s\S]*?<\/script>/i.test(html)) {
        recordFailure(errors, `${targetUrl} has no application/ld+json script`);
        pageFailed = true;
      }
      if (!pageFailed) {
        passed++;
        console.log(`OK  [200] ${targetUrl}`);
      }
    } catch (error) {
      recordFailure(errors, `${targetUrl} fetch failed: ${error.message}`);
    }
  }

  console.log(`[check-sitemap] Summary: ${passed}/${checked} URL(s) passed; ${errors.length} total error(s).`);
  if (errors.length > 0) process.exitCode = 1;
}

main().catch((error) => {
  console.error(`[check-sitemap] Fatal error: ${error.message}`);
  process.exitCode = 1;
});
