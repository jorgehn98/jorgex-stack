import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** Skills de invocación manual declarada. Stack no lee estos campos: protege que el texto que ve el runtime no se afloje. */
const MANUAL = [["engineering", "software-factory"]] as const;

it.each(MANUAL)("keeps %s/%s as manual-only in its frontmatter", (category, name) => {
  const source = fs.readFileSync(path.join(repoRoot, "stack", "skills", category, name, "SKILL.md"), "utf8");
  const frontmatter = /^---\n([\s\S]*?)\n---\n/.exec(source)![1]!;
  // Anidada en metadata: fuera de ahí el runtime no la lee y la skill volvería al catálogo.
  expect(frontmatter).toMatch(/^metadata:\n(?: {2}.*\n)* {2}opencode\/autoinvoke: false$/m);
  const description = /^description: (.*)$/m.exec(frontmatter)![1]!;
  expect(description).toMatch(/Use only when the user explicitly invokes/);
});
