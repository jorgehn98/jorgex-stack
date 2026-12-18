import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";

const descriptionLimit = 1024;
const stackDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "stack");

function subdirectories(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
}

function listSkills(dir: string): { category: string; name: string; dir: string }[] {
  const root = path.join(dir, "skills");
  const seen = new Set<string>();
  return subdirectories(root).flatMap((category) => subdirectories(path.join(root, category)).map((name) => {
    if (seen.has(name)) throw new Error(`Skill duplicada entre categorías: ${name}`);
    seen.add(name);
    return { category, name, dir: path.join(root, category, name) };
  }));
}

function readScalar(frontmatter: string, key: string): string {
  const lines = frontmatter.split(/\r?\n/);
  const field = new RegExp(`^(?:${key}|"${key}"|'${key}')[ \t]*:[ \t]*`);
  const indexes = lines.flatMap((line, index) => field.test(line) ? [index] : []);
  if (indexes.length !== 1) throw new Error(`${key}: expected exactly one top-level field`);

  const index = indexes[0]!;
  const value = lines[index]!.replace(field, "").trim();
  const next = lines.slice(index + 1).find((line) => line.trim() && !line.trimStart().startsWith("#"));
  if (/^[|>]/.test(value) || (next && /^[ \t]/.test(next))) {
    throw new Error(`${key}: use a single-line quoted value instead of multiline YAML`);
  }

  const doubleQuoted = /^("(?:[^"\\]|\\.)*")(?:\s+#.*)?$/.exec(value)?.[1];
  if (doubleQuoted) {
    try {
      return JSON.parse(doubleQuoted) as string;
    } catch {
      throw new Error(`${key}: use JSON-compatible double quotes or a single-quoted value`);
    }
  }

  const singleQuoted = /^'((?:[^']|'')*)'(?:\s+#.*)?$/.exec(value)?.[1];
  if (singleQuoted !== undefined) return singleQuoted.replaceAll("''", "'");

  if (/^["']/.test(value)) throw new Error(`${key}: unclosed quoted value`);
  const plain = value.replace(/(?:^|[ \t]+)#.*$/, "").trimEnd();
  const specialYaml = /^(?:[!&*{\[]|[-?](?:\s|$)|(?:~|null|true|false)$)/i.test(plain);
  if (plain && (specialYaml || !Number.isNaN(Number(plain)))) {
    throw new Error(`${key}: expected text; use an inline quoted string`);
  }
  if (/:(?:\s|$)/.test(plain)) throw new Error(`${key}: quote the value when it contains a colon followed by whitespace`);
  return plain;
}

function checkFrontmatter(source: string, expectedName: string): void {
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source)?.[1];
  if (frontmatter === undefined) throw new Error("Missing YAML frontmatter delimiters");

  const name = readScalar(frontmatter, "name");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || name.length > 64) {
    throw new Error("name: expected kebab-case with at most 64 characters");
  }
  if (name !== expectedName) throw new Error(`name: expected ${expectedName}, received ${name}`);

  const description = readScalar(frontmatter, "description");
  if (!description.trim()) throw new Error("description: expected a nonempty value");
  const length = Array.from(description).length;
  if (length > descriptionLimit) throw new Error(`description: ${length} characters exceeds the ${descriptionLimit}-character limit`);
}

for (const { category, name, dir } of listSkills(stackDir)) {
  it(`validates stack/skills/${category}/${name}/SKILL.md`, () => {
    checkFrontmatter(fs.readFileSync(path.join(dir, "SKILL.md"), "utf8"), name);
  });
}

const sample = (description: string) => `---\nname: sample\ndescription: ${description}\n---\n`;

it("rejects an unquoted colon in a skill description", () => {
  expect(() => checkFrontmatter(sample("Audit pricing pages: report the conversion blockers."), "sample"))
    .toThrow("description: quote");
});

it("allows quoted colons and counts only decoded description characters", () => {
  const prefix = "Audit pricing pages: ";
  const suffix = "\"\u{1F50D}";
  const description = prefix + "x".repeat(descriptionLimit - Array.from(prefix + suffix).length) + suffix;
  expect(Array.from(description)).toHaveLength(descriptionLimit);
  expect(() => checkFrontmatter(sample(JSON.stringify(description)), "sample")).not.toThrow();
  expect(() => checkFrontmatter(sample(JSON.stringify(`${description}x`)), "sample"))
    .toThrow("description: 1025 characters");
});

it.each(["|", ">", "Audit pricing pages."])("rejects an overlong multiline description starting with %s", (opener) => {
  const source = sample(`${opener}\n  ${"x".repeat(descriptionLimit + 1)}`);
  expect(() => checkFrontmatter(source, "sample")).toThrow("description: use a single-line quoted value");
});

it.each(["[]", "{}", "null", "true", "42", "!str 42", "&alias Audit pricing pages.", "*alias"])(
  "rejects an unsupported plain description %s",
  (description) => {
    expect(() => checkFrontmatter(sample(description), "sample")).toThrow("description: expected text");
  },
);

it.each(["description", "'description'", '"description" '])("rejects a duplicate %s field", (key) => {
  const source = sample(`Audit pricing pages.\n${key}: ${"x".repeat(descriptionLimit + 1)}`);
  expect(() => checkFrontmatter(source, "sample")).toThrow("description: expected exactly one top-level field");
});
