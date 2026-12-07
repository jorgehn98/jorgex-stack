import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { isOpenCodeDevChannel, opencodeMajorVersion } from "../src/lib/detect.js";

const tempDirs: string[] = [];

afterEach(() => {
  for (const dir of tempDirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

/** Fake `opencode` whose `--version` prints exactly `stdout`. */
function fakeOpenCode(stdout: string): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "jorgex-opencode-version-"));
  tempDirs.push(dir);
  const bin = path.join(dir, "opencode");
  fs.writeFileSync(path.join(dir, "out.txt"), stdout);
  fs.writeFileSync(bin, `#!/bin/sh\ncat "${path.join(dir, "out.txt")}"\n`, { mode: 0o755 });
  return bin;
}

describe.skipIf(process.platform === "win32")("opencodeMajorVersion", () => {
  it.each([
    ["opencode v2.0.20\n", 2],
    ["2.0.19\n", 2],
    ["opencode v1.4.3\n", 1],
    ["opencode v0.0.0-dev-1407\n", 2],
    ["opencode v0.0.0-dev-1\n", 2],
  ])("reads %j as major %d", (stdout, major) => {
    expect(opencodeMajorVersion(fakeOpenCode(stdout))).toBe(major);
  });

  it.each([
    ["opencode v0.0.0\n", 0],
    ["opencode v0.0.0-dev\n", 0],
    ["opencode v0.0.0-dev-\n", 0],
    ["opencode v0.0.0-dev-1407a\n", 0],
    ["opencode v0.0.0-nightly-1407\n", 0],
    ["opencode v0.1.0-dev-1407\n", 0],
    // The dev rule is case-sensitive on purpose: only the exact literal counts as v2.
    ["OpenCode v0.0.0-dev-1407\n", 0],
  ])("keeps the real major of %j", (stdout, major) => {
    expect(opencodeMajorVersion(fakeOpenCode(stdout))).toBe(major);
  });

  it.each([
    "opencode v0.0.0-dev-1407\nopencode v2.0.0\n",
    "opencode v0.0.0-dev-1407 extra\n",
    "opencode 0.0.0-dev-1407 v2\n",
    "",
  ])("fails closed on %j", (stdout) => {
    expect(opencodeMajorVersion(fakeOpenCode(stdout))).toBeNull();
  });

  it.each([
    ["opencode v0.0.0-dev-1407\n", true],
    ["opencode v2.0.20\n", false],
    ["OpenCode v0.0.0-dev-1407\n", false],
    ["opencode v0.0.0-dev-1407\nopencode v2.0.0\n", false],
  ])("recognises %j as the dev channel: %s", (stdout, dev) => {
    expect(isOpenCodeDevChannel(fakeOpenCode(stdout))).toBe(dev);
  });
});
