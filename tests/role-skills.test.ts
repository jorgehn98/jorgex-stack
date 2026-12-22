import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";

const ROLES = ["analyst", "implementer", "reviewer"] as const;
const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ROOT = path.join(REPO_ROOT, "stack", "skills", "engineering");

it.each(ROLES)("keeps the %s role portable and hidden from the catalog", (role) => {
  const source = fs.readFileSync(path.join(ROOT, role, "SKILL.md"), "utf8");
  const frontmatter = /^---\n([\s\S]*?)\n---\n/.exec(source)?.[1];
  // Formato exacto: sin modelo ni runtime, y con la ocultación anidada en metadata, que es donde se lee.
  expect(frontmatter?.replace(/^description: .+$/m, "description: *")).toBe(
    `name: ${role}\ndescription: *\nmetadata:\n  opencode/autoinvoke: false`,
  );
  expect(source).toMatch(/do not delegate/i);
  expect(source).not.toMatch(/\b(opus|sonnet|haiku|fable|gpt-|deepseek|claude)\b/i);
});

it("keeps model IDs out of the skills that resolve models at run time", () => {
  for (const skill of ["engineering/orchestrator", "productivity/second-opinion"]) {
    const source = fs.readFileSync(path.join(REPO_ROOT, "stack", "skills", skill, "SKILL.md"), "utf8");
    expect(source, skill).not.toMatch(/\b(opus|sonnet|haiku|fable|gpt-|deepseek|astra)\b/i);
  }
});
