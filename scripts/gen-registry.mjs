import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const TOOLS_DIR = path.join(ROOT, "src", "tools");
const OUTPUT_FILE = path.join(ROOT, "src", "lib", "registry.generated.ts");

function toIdentifier(index, category, folder) {
  const safe = `${category}_${folder}`.replace(/[^a-zA-Z0-9_]/g, "_");
  return `tool_${index}_${safe}`;
}

function discoverTools() {
  if (!fs.existsSync(TOOLS_DIR)) {
    return [];
  }

  const categories = fs
    .readdirSync(TOOLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  const discovered = [];
  const seenSlugs = new Set();

  for (const category of categories) {
    const categoryDir = path.join(TOOLS_DIR, category);
    const toolFolders = fs
      .readdirSync(categoryDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();

    for (const folder of toolFolders) {
      const toolDir = path.join(categoryDir, folder);
      const metaPath = path.join(toolDir, "meta.ts");
      const componentPath = path.join(toolDir, "Tool.tsx");

      if (!fs.existsSync(metaPath) || !fs.existsSync(componentPath)) {
        throw new Error(
          `Tool folder "${category}/${folder}" must contain both meta.ts and Tool.tsx`
        );
      }

      const metaSource = fs.readFileSync(metaPath, "utf8");
      const slugMatch = metaSource.match(/slug\s*:\s*["'`]([^"'`]+)["'`]/);
      const slug = slugMatch ? slugMatch[1] : folder;

      if (seenSlugs.has(slug)) {
        throw new Error(`Duplicate tool slug detected: "${slug}" in ${category}/${folder}`);
      }
      seenSlugs.add(slug);

      discovered.push({
        category,
        folder,
        slug,
        importPath: `@/tools/${category}/${folder}`,
      });
    }
  }

  return discovered;
}

function generateRegistry() {
  const tools = discoverTools();

  const metaImports = tools
    .map(
      (tool, idx) =>
        `import { meta as ${toIdentifier(idx, tool.category, tool.folder)}Meta } from "${tool.importPath}/meta";`
    )
    .join("\n");

  const metaArray = tools
    .map((tool, idx) => `  ${toIdentifier(idx, tool.category, tool.folder)}Meta,`)
    .join("\n");

  const loaderEntries = tools
    .map(
      (tool, idx) =>
        `  [${toIdentifier(idx, tool.category, tool.folder)}Meta.slug]: () => import("${tool.importPath}/Tool"),`
    )
    .join("\n");

  const content = `// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY.
// Run "npm run gen:registry" (automatically runs on dev/build) to update.

import type { ToolComponent, ToolMeta } from "./tool-types";
${metaImports ? "\n" + metaImports : ""}

export const TOOL_METAS: ToolMeta[] = [
${metaArray}
];

export const TOOL_META_BY_SLUG: Record<string, ToolMeta> = Object.fromEntries(
  TOOL_METAS.map((tool) => [tool.slug, tool])
);

export const TOOL_LOADERS: Record<string, () => Promise<{ default: ToolComponent }>> = {
${loaderEntries}
};
`;

  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, content, "utf8");
  console.log(`[gen-registry] Registered ${tools.length} tool(s) -> src/lib/registry.generated.ts`);
}

generateRegistry();
