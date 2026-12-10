import assert from "node:assert/strict";

const requiredHeaders = [
  ["x-content-type-options", "nosniff"],
  ["x-frame-options", "DENY"],
  ["content-security-policy"],
];

function attributes(tag) {
  return new Map(
    [...tag.matchAll(/([a-z][\w:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)]
      .map(([, name, doubleQuoted, singleQuoted]) => [name.toLowerCase(), doubleQuoted ?? singleQuoted]),
  );
}

function blocksIndexing(value) {
  return /(?:^|[\s,:])(?:noindex|none)(?=$|[\s,])/i.test(value ?? "");
}

async function fetchDirect(url, contentType) {
  const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(12000) });
  const location = response.headers.get("location");
  assert.equal(response.status, 200, url + " returned HTTP " + response.status + (location ? " → " + location : ""));
  assert.ok(response.headers.get("content-type")?.includes(contentType), url + " did not return " + contentType);
  return response;
}

async function verifyPage(url, baseUrl) {
  const response = await fetchDirect(new URL(url.pathname, baseUrl), "text/html");
  for (const [name, expected] of requiredHeaders) {
    const value = response.headers.get(name);
    assert.ok(value && (!expected || value.toLowerCase() === expected.toLowerCase()), "Missing or invalid " + name);
  }

  const html = await response.text();
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? "";
  const meta = [...head.matchAll(/<meta\b[^>]*>/gi)].map(([tag]) => attributes(tag));
  const canonicals = [...head.matchAll(/<link\b[^>]*>/gi)]
    .map(([tag]) => attributes(tag))
    .filter((link) => link.get("rel") === "canonical");
  assert.equal(canonicals.length, 1, "Expected one canonical in the HTML head");
  assert.equal(new URL(canonicals[0].get("href")).href, url.href, "Canonical does not match the sitemap URL");
  assert.ok(!blocksIndexing(response.headers.get("x-robots-tag")), "Page has an X-Robots-Tag noindex directive");
  assert.ok(!meta.some((tag) => /^(robots|googlebot)$/i.test(tag.get("name") ?? "")
    && blocksIndexing(tag.get("content"))), "Page has a meta robots noindex directive");

  const title = head.match(/<title\b[^>]*>([^<]+)<\/title>/i)?.[1].trim();
  const description = meta.find((tag) => tag.get("name") === "description")?.get("content")?.trim();
  assert.ok(title?.includes("Vextor"), "Missing branded title");
  assert.ok(description, "Missing meta description");
  assert.equal([...html.matchAll(/<h1\b[^>]*>/gi)].length, 1, "Expected one H1 in the HTML");
  assert.match(html, /<script\b[^>]*\btype=["']application\/ld\+json["']/i, "Missing JSON-LD");
  return { title, description };
}

async function main() {
  const baseUrl = new URL(process.argv[2] || "http://localhost:3000").origin;
  const hostname = new URL(baseUrl).hostname;
  const isLocal = ["localhost", "127.0.0.1", "[::1]"].includes(hostname);

  const robots = await (await fetchDirect(baseUrl + "/robots.txt", "text/plain")).text();
  const advertised = robots.match(/^Sitemap:[ \t]*(\S+)[ \t]*$/im)?.[1];
  assert.ok(advertised, "Missing sitemap declaration in robots.txt");
  const canonicalOrigin = process.argv[3]
    ? new URL(process.argv[3]).origin
    : isLocal ? new URL(advertised).origin : baseUrl;
  assert.equal(advertised, canonicalOrigin + "/sitemap.xml");
  assert.match(robots, /^Disallow:[ \t]*\/dashboard[ \t]*$/im);
  assert.match(robots, /^Disallow:[ \t]*\/api\/[ \t]*$/im);
  assert.doesNotMatch(robots, /^Disallow:[ \t]*\/[ \t]*$/im, "robots.txt blocks the whole site");

  const xml = await (await fetchDirect(baseUrl + "/sitemap.xml", "xml")).text();
  assert.match(xml, /<urlset\b[^>]*xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/);
  const locations = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(([, location]) => location);
  assert.ok(locations.includes(canonicalOrigin + "/"), "Missing canonical homepage");
  assert.equal(new Set(locations).size, locations.length, "Duplicate sitemap URL");

  const urls = locations.map((location) => {
    const url = new URL(location);
    assert.equal(location, canonicalOrigin + url.pathname, "Non-canonical sitemap URL");
    assert.ok(url.pathname === "/" || !url.pathname.endsWith("/"), "Unexpected trailing slash: " + location);
    assert.doesNotMatch(url.pathname, /^\/(?:api|dashboard)(?:\/|$)/, "Private URL in sitemap");
    return url;
  });

  const titles = new Set();
  const descriptions = new Set();
  let passed = 0;
  for (let start = 0; start < urls.length; start += 5) {
    await Promise.all(urls.slice(start, start + 5).map(async (url) => {
      try {
        const { title, description } = await verifyPage(url, baseUrl);
        assert.ok(!titles.has(title), "Duplicate title");
        assert.ok(!descriptions.has(description), "Duplicate meta description");
        titles.add(title);
        descriptions.add(description);
        passed++;
        console.log("OK  " + url.pathname);
      } catch (error) {
        console.error("ERR " + url.pathname + " — " + error.message);
      }
    }));
  }

  console.log("[check-sitemap] " + passed + "/" + urls.length + " URLs passed for " + canonicalOrigin);
  if (passed !== urls.length) process.exitCode = 1;
}

main().catch((error) => {
  console.error("[check-sitemap] " + error.message);
  process.exitCode = 1;
});
