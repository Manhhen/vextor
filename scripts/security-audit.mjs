import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const failures = [];

async function filesUnder(directory) {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) result.push(...await filesUnder(fullPath));
    else result.push(fullPath);
  }
  return result;
}

const sourceFiles = await filesUnder(path.join(root, "src"));
for (const file of sourceFiles.filter((name) => /\.(?:[cm]?[jt]sx?)$/i.test(name))) {
  const source = await readFile(file, "utf8");
  const relative = path.relative(root, file);
  for (const [label, pattern] of [
    ["eval(", /\beval\s*\(/],
    ["new Function(", /\bnew\s+Function\s*\(/],
    ["innerHTML =", /\.innerHTML\s*=/],
    ["outerHTML =", /\.outerHTML\s*=/],
    ["document.write(", /\bdocument\s*\.\s*write\s*\(/],
  ]) {
    if (pattern.test(source)) failures.push(`${relative}: chứa ${label}`);
  }

  if (/dangerouslySetInnerHTML/.test(source)) {
    const isSafeMarkdownPreview = relative.replaceAll("\\", "/") === "src/tools/text-data/csv-json-markdown-converter/Tool.tsx"
      && /function\s+escapeHtml\s*\(/.test(source)
      && /function\s+safeHttpUrl\s*\(/.test(source)
      && /const\s+html\s*=\s*useMemo\(\(\)\s*=>\s*markdownToHtml\(markdown\)/.test(source);
    const jsonLdUsages = [...source.matchAll(/dangerouslySetInnerHTML\s*=\s*\{\{\s*__html:\s*JSON\.stringify\([\w$]+\)\s*\}\}/g)];
    const isJsonLdOnly = jsonLdUsages.length > 0
      && jsonLdUsages.length === [...source.matchAll(/dangerouslySetInnerHTML/g)].length
      && /type\s*=\s*["']application\/ld\+json["']/.test(source);
    if (!isSafeMarkdownPreview && !isJsonLdOnly) failures.push(`${relative}: dangerouslySetInnerHTML không được xác minh an toàn`);
  }

  const anchors = source.matchAll(/<a\b[^>]*\btarget\s*=\s*["']_blank["'][^>]*>/gi);
  for (const [tag] of anchors) {
    if (!/\brel\s*=\s*["'][^"']*\bnoreferrer\b[^"']*["']/i.test(tag)) {
      failures.push(`${relative}: target="_blank" thiếu rel có noreferrer`);
    }
  }
}

const nextConfig = await readFile(path.join(root, "next.config.ts"), "utf8");
if (!/Content-Security-Policy/i.test(nextConfig)) failures.push("next.config.ts: thiếu Content-Security-Policy");
if (!/poweredByHeader\s*:\s*false/.test(nextConfig)) failures.push("next.config.ts: thiếu poweredByHeader: false");

if (failures.length) {
  console.error(`Security audit thất bại (${failures.length}):\n- ${failures.join("\n- ")}`);
  process.exitCode = 1;
} else {
  console.log(`Security audit đạt: đã quét ${sourceFiles.length} file trong src/ và cấu hình Next.js.`);
}
