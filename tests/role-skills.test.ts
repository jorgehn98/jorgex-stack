import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";

const ROLES = ["analyst", "implementer", "reviewer", "simplifier"] as const;
const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ROOT = path.join(REPO_ROOT, "stack", "skills", "engineering");

it("keeps the four roles as portable skills: only name and description, no model or runtime", () => {
  for (const role of ROLES) {
    const source = fs.readFileSync(path.join(ROOT, role, "SKILL.md"), "utf8");
    const match = /^---\n([\s\S]*?)\n---\n/.exec(source);
    expect(match, role).not.toBeNull();
    const fields = match![1]!.split("\n").map((line) => line.slice(0, line.indexOf(":")));
    expect(fields, role).toEqual(["name", "description"]);
    expect(match![1]).toContain(`name: ${role}`);
    expect(source).toContain("## Delegation");
    expect(source).not.toMatch(/\b(opus|sonnet|haiku|fable|gpt-|deepseek|claude)\b/i);
  }
});

it("keeps model IDs out of the skills that resolve models at run time", () => {
  for (const skill of ["engineering/xreview", "productivity/second-opinion"]) {
    const source = fs.readFileSync(path.join(REPO_ROOT, "stack", "skills", skill, "SKILL.md"), "utf8");
    expect(source, skill).not.toMatch(/\b(opus|sonnet|haiku|fable|gpt-|deepseek|astra)\b/i);
  }
});
