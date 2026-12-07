import fs from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import * as p from "@clack/prompts";
import { announceNative, runInstall } from "../src/install.js";
import { runUninstall } from "../src/uninstall.js";
import { runUpdate } from "../src/update.js";
import { readManifest } from "../src/lib/manifest.js";
import * as detection from "../src/lib/detect.js";
import { expectedEngramAssetName } from "../src/lib/github.js";

const isolated = vi.hoisted(() => ({ root: "" }));
vi.mock("../src/lib/paths.js", async (original) => ({
  ...await original<typeof import("../src/lib/paths.js")>(),
  // Per-test HOME: a fresh Codex install creates the missing denied directories under it.
  get HOME() { return isolated.root; },
  dataDir: () => path.join(isolated.root, ".jorgex-stack"),
}));
let root: string;
beforeEach(() => {
  root = fs.mkdtempSync("/var/tmp/jx-native-lifecycle-"); isolated.root = root;
  vi.stubEnv("ENGRAM_DATA_DIR", ""); // the installer must read Engram's record under the per-test HOME, never the real one
  vi.spyOn(detection, "engramVersion").mockReturnValue("3.7.0");
  const name = expectedEngramAssetName("3.7.0", process.platform, process.arch);
  vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ tag_name: "v3.7.0", assets: [{
    name, state: "uploaded", size: 1, digest: `sha256:${"0".repeat(64)}`,
    browser_download_url: `https://github.com/Gentleman-Programming/engram/releases/download/v3.7.0/${name}`,
  }] }))));
});
afterEach(() => { fs.rmSync(root, { recursive: true, force: true }); vi.restoreAllMocks(); vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

it("projects Pi twice without acquisition and preserves foreign settings and official host layout", async () => {
  const config = path.join(root, "pi-agent");
  fs.mkdirSync(path.join(config, "install", "releases"), { recursive: true });
  fs.writeFileSync(path.join(config, "settings.json"), '{"packages":["npm:personal"],"defaultModel":"personal"}');
  const execute = vi.fn(() => "");
  const opts = { runtimes: ["pi"] as const, targetDir: root, dryRun: false, yes: true, execute };
  expect(await runInstall({ ...opts, runtimes: [...opts.runtimes] })).toBe(0);
  expect(await runInstall({ ...opts, runtimes: [...opts.runtimes] })).toBe(0);
  const skill = path.join(root, ".agents", "skills", "lean-code", "SKILL.md");
  expect(fs.existsSync(skill)).toBe(true);
  expect(fs.existsSync(path.join(config, "agents"))).toBe(false);
  expect(fs.readFileSync(path.join(config, "settings.json"), "utf8")).toContain('"npm:personal"');
  expect(fs.existsSync(path.join(config, "install", "releases"))).toBe(true);
  expect(execute).not.toHaveBeenCalled();
  const manifest = readManifest(path.join(root, ".jorgex-stack", "manifest.json"));
  expect(manifest.runtimes.pi?.owned).toContain(skill);
  expect(await runUninstall({ runtimes: ["pi"], targetDir: root, dryRun: false, yes: true, removeEngram: false })).toBe(0);
  expect(fs.existsSync(skill)).toBe(false);
  expect(fs.existsSync(path.join(config, "install", "releases"))).toBe(true);
});

it("uses official unpinned Pi packages and native update, with no setup pi or private runtime", async () => {
  const calls: Array<[string, string[]]> = [];
  const configDir = path.join(root, "pi-agent");
  fs.mkdirSync(path.join(configDir, "install", "releases"), { recursive: true });
  fs.writeFileSync(path.join(configDir, "settings.json"), '{"packages":["npm:jorgex-pi@historical","npm:personal"],"defaultModel":"personal"}');
  const execute = vi.fn((bin: string, args: string[]) => {
    calls.push([bin, args]);
    if (args[0] === "remove") {
      const file = path.join(configDir, "settings.json");
      const settings = JSON.parse(fs.readFileSync(file, "utf8"));
      settings.packages = (settings.packages ?? []).filter((source: string) => source !== args[1]);
      fs.writeFileSync(file, JSON.stringify(settings));
    }
    if (args[0] === "install") {
      fs.mkdirSync(configDir, { recursive: true });
      const file = path.join(configDir, "settings.json");
      const settings = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : { packages: [] };
      (settings.packages ??= []).push(args[1]); fs.writeFileSync(file, JSON.stringify(settings));
    }
    return "";
  });
  const exit = await runInstall({ runtimes: ["pi"], dryRun: false, yes: true, engramBin: "/fake/engram", execute,
    detect: () => ({ id: "pi", name: "Pi", installed: true, binPath: "/fake/pi", configDir }) });
  expect(exit).toBe(0);
  expect(calls.filter(([bin]) => bin === "/fake/pi").map(([, args]) => args)).toEqual([
    ["remove", "npm:jorgex-pi@historical"], ["update", "--all"], ["install", "npm:pi-subagents"], ["install", "npm:@juicesharp/rpiv-ask-user-question"],
    ["install", "npm:pi-web-access"], ["install", "npm:@gotgenes/pi-permission-system"], ["install", "npm:gentle-engram"],
    ["install", "npm:@narumitw/pi-goal"], ["install", "npm:compact-tools"],
  ]);
  expect(calls.some(([bin]) => bin === "/fake/engram")).toBe(false);
  const settings = JSON.parse(fs.readFileSync(path.join(configDir, "settings.json"), "utf8"));
  expect(settings.packages).toContain("npm:personal");
  expect(settings.defaultModel).toBe("personal");
  expect(fs.existsSync(path.join(configDir, "install", "releases"))).toBe(true);
  const mcp = JSON.parse(fs.readFileSync(path.join(configDir, "mcp.json"), "utf8"));
  expect(mcp.mcpServers.engram).toBeUndefined();
  expect(mcp.mcpServers.context7.url).toBe("https://mcp.context7.com/mcp");
  expect(mcp.mcpServers.browse).toEqual({ command: "browse", args: ["mcp"] });
});

it("reports a package failure as partial and retains completed native registrations without global rollback", async () => {
  const calls: string[][] = [];
  const status = vi.fn();
  const execute = (_bin: string, args: string[]) => {
    calls.push(args); if (args[1] === "npm:compact-tools") throw new Error("package unavailable");
    if (args[0] === "install") {
      const file = path.join(root, "pi-agent", "settings.json"); fs.mkdirSync(path.dirname(file), { recursive: true });
      const settings = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : { packages: [] };
      (settings.packages ??= []).push(args[1]); fs.writeFileSync(file, JSON.stringify(settings));
    }
    return "";
  };
  expect(await runInstall({ runtimes: ["pi"], dryRun: false, yes: true, engramBin: "/fake/engram", execute, onRuntimeStatus: status,
    detect: () => ({ id: "pi", name: "Pi", installed: true, binPath: "/fake/pi", configDir: path.join(root, "pi-agent") }) })).toBe(1);
  expect(status).toHaveBeenCalledWith("pi", "failed");
  expect(readManifest(path.join(root, ".jorgex-stack", "manifest.json")).runtimes.pi?.packages).toContain("npm:gentle-engram");
  expect(calls.some((args) => args[0] === "remove")).toBe(false);
});

it("does not install an absent runtime or write configuration", async () => {
  const execute = vi.fn(() => "");
  expect(await runInstall({ runtimes: ["pi"], dryRun: false, yes: true, execute,
    detect: () => ({ id: "pi", name: "Pi", installed: false, binPath: null, configDir: path.join(root, "pi-agent") }) })).toBe(1);
  expect(execute).not.toHaveBeenCalled();
  expect(fs.readdirSync(root)).toEqual([]);
});

it.each([
  ["a recorded mode", '{"claude-code":"full"}'],
  ["an unreadable record", "{"],
])("keeps the Engram protocol mode on claude-code with %s", async (_label, record) => {
  fs.mkdirSync(path.join(root, ".engram"), { recursive: true });
  fs.writeFileSync(path.join(root, ".engram", "protocol-mode.json"), record);
  const calls: Array<[string, string[]]> = [];
  const execute = (bin: string, args: string[]) => { calls.push([bin, args]); return ""; };
  expect(await runInstall({ runtimes: ["claude-code"], dryRun: false, yes: true, engramBin: "/fake/engram", execute,
    verifyEngram: vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true),
    detect: () => ({ id: "claude-code", name: "claude-code", installed: true, binPath: "/fake/claude-code", configDir: path.join(root, ".claude") }) })).toBe(0);
  expect(calls).toContainEqual(["/fake/engram", ["setup", "claude-code", "--allow-memory-writes"]]);
  expect(fs.readFileSync(path.join(root, ".engram", "protocol-mode.json"), "utf8")).toBe(record);
});

it("backs up only the files Engram setup rewrites, never credentials or session data", async () => {
  const configDir = path.join(root, ".codex");
  fs.mkdirSync(configDir, { recursive: true });
  for (const name of ["config.toml", "engram-instructions.md", "auth.json", "logs_2.sqlite", "thread_history_1.sqlite"]) fs.writeFileSync(path.join(configDir, name), name);
  expect(await runInstall({ runtimes: ["codex"], dryRun: false, yes: true, engramBin: "/fake/engram", execute: () => "",
    verifyEngram: vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true),
    detect: () => ({ id: "codex", name: "codex", installed: true, binPath: "/fake/codex", configDir }) })).toBe(0);
  const backups = path.join(root, ".jorgex-stack", "backups");
  const saved = fs.readdirSync(backups).flatMap((id) =>
    (JSON.parse(fs.readFileSync(path.join(backups, id, "manifest.json"), "utf8")).files as { original: string }[]).map((file) => `${id.replace(/^.*Z-/, "")}:${path.basename(file.original)}`));
  expect(saved).toEqual(expect.arrayContaining(["engram-setup:config.toml", "engram-setup:engram-instructions.md"]));
  expect(saved.filter((entry) => /auth\.json|sqlite/.test(entry))).toEqual([]);
});

it.each(["claude-code", "codex"] as const)("refreshes complete official Engram on %s without adding a browser", async (runtime) => {
  const calls: Array<[string, string[]]> = [];
  const verification = vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  const execute = (bin: string, args: string[]) => { calls.push([bin, args]); return ""; };
  const configDir = path.join(root, runtime === "codex" ? ".codex" : ".claude");
  expect(await runInstall({ runtimes: [runtime], dryRun: false, yes: true, engramBin: "/fake/engram", execute, verifyEngram: verification,
    detect: () => ({ id: runtime, name: runtime, installed: true, binPath: `/fake/${runtime}`, configDir }) })).toBe(0);
  expect(globalThis.fetch).toHaveBeenCalledOnce();
  expect(calls.some(([, args]) => args[0] === "export")).toBe(false);
  expect(calls).toContainEqual(["/fake/engram", runtime === "claude-code" ? ["setup", runtime, "--protocol=slim", "--allow-memory-writes"] : ["setup", runtime]]);
  expect(calls.some(([, args]) => args.some((arg) => /browser-control|@opencode\/browse/.test(arg)))).toBe(false);
  if (runtime === "claude-code") expect(calls).toContainEqual(["/fake/claude-code", ["plugin", "update", "engram"]]);
  else {
    expect(calls).toContainEqual(["/fake/codex", ["update"]]);
    expect(calls.some(([, args]) => args.includes("@openai/codex@latest"))).toBe(false);
    expect(calls).toContainEqual(["/fake/codex", ["plugin", "marketplace", "upgrade", "engram"]]);
    expect(calls).toContainEqual(["/fake/codex", ["plugin", "add", "engram@engram"]]);
  }
});

it.each([
  ["the dev channel", "opencode v0.0.0-dev-1407", false],
  ["a stable v2", "opencode v2.0.20", true],
])("runs opencode upgrade only outside %s", async (_label, version, upgrades) => {
  // Real fake binary: both the version check and the dev-channel check read its --version.
  const bin = path.join(root, "opencode-bin");
  fs.writeFileSync(bin, `#!/bin/sh\necho "${version}"\n`, { mode: 0o755 });
  vi.spyOn(detection, "lookPath").mockImplementation((command) => command === "browse" ? "/fake/browse" : null);
  const info = vi.spyOn(p.log, "info").mockImplementation(() => {});
  const calls: Array<[string, string[]]> = [];
  const execute = (target: string, args: string[]) => { calls.push([target, args]); return ""; };
  expect(await runInstall({ runtimes: ["opencode"], dryRun: false, yes: true, engramBin: "/fake/engram", execute,
    verifyEngram: async () => true,
    detect: () => ({ id: "opencode", name: "opencode", installed: true, binPath: bin, configDir: path.join(root, "opencode") }) })).toBe(0);
  expect(calls.some(([target, args]) => target === bin && args[0] === "upgrade")).toBe(upgrades);
  expect(calls).toContainEqual(["/fake/engram", ["setup", "opencode"]]);
  const notice = "OpenCode canal dev: se actualiza desde su app; Stack no ejecuta upgrade";
  if (upgrades) expect(info).not.toHaveBeenCalledWith(notice);
  else expect(info).toHaveBeenCalledWith(notice);
});

it("stops before Claude Code's Engram setup when the binary predates --allow-memory-writes", async () => {
  // Without the flag an older Engram opens its interactive menu instead of failing.
  vi.mocked(detection.engramVersion).mockReturnValue("3.6.2");
  const name = expectedEngramAssetName("3.6.2", process.platform, process.arch);
  vi.mocked(globalThis.fetch).mockResolvedValue(new Response(JSON.stringify({ tag_name: "v3.6.2", assets: [{
    name, state: "uploaded", size: 1, digest: `sha256:${"0".repeat(64)}`,
    browser_download_url: `https://github.com/Gentleman-Programming/engram/releases/download/v3.6.2/${name}`,
  }] })));
  const calls: Array<[string, string[]]> = [];
  const execute = (bin: string, args: string[]) => { calls.push([bin, args]); return ""; };
  const error = vi.spyOn(p.log, "error").mockImplementation(() => {});
  expect(await runInstall({ runtimes: ["claude-code"], dryRun: false, yes: true, engramBin: "/fake/engram", execute, verifyEngram: async () => true,
    detect: () => ({ id: "claude-code", name: "claude-code", installed: true, binPath: "/fake/claude-code", configDir: path.join(root, ".claude") }) })).toBe(1);
  expect(error).toHaveBeenCalledWith(expect.stringContaining("versión no verificable o anterior a 3.7.0"));
  // It stops before the runtime update, configuration and backups, not just before Engram's setup.
  expect(calls).toEqual([]);
  expect(fs.existsSync(path.join(root, ".claude"))).toBe(false);
  expect(fs.existsSync(path.join(root, ".jorgex-stack", "backups"))).toBe(false);
});

it.each(["install", "update"] as const)("%s resolves an outdated Engram but makes no changes when the binary update is declined", async (command) => {
  const bin = path.join(root, "engram"); fs.writeFileSync(bin, "previous binary", { mode: 0o755 });
  vi.mocked(detection.engramVersion).mockReturnValue("1.19.0");
  const execute = vi.fn(() => "");
  const operation = command === "install" ? runInstall : runUpdate;
  expect(await operation({ runtimes: ["codex"], dryRun: false, yes: true, engramBin: bin, updateEngramBinary: false, execute,
    detect: () => ({ id: "codex", name: "Codex", installed: true, binPath: "/fake/codex", configDir: path.join(root, ".codex") }) })).toBe(1);
  expect(globalThis.fetch).toHaveBeenCalledOnce();
  expect(execute).not.toHaveBeenCalled();
  expect(fs.readFileSync(bin, "utf8")).toBe("previous binary");
  expect(fs.readdirSync(root)).toEqual(["engram"]);
});

it("replaces an outdated Engram after consent with a binary backup and no memory export", async () => {
  const bin = path.join(root, "engram"); fs.writeFileSync(bin, "previous binary", { mode: 0o755 });
  vi.mocked(detection.engramVersion).mockReturnValue("1.19.0");
  const fetchMock = vi.mocked(globalThis.fetch);
  const metadata = await (await fetchMock("")).text();
  fetchMock.mockReset().mockResolvedValueOnce(new Response(metadata)).mockResolvedValueOnce(new Response("", { status: 503 }));
  const execute = vi.fn(() => "");
  expect(await runInstall({ runtimes: ["codex"], dryRun: false, yes: true, engramBin: bin, updateEngramBinary: true, execute,
    detect: () => ({ id: "codex", name: "Codex", installed: true, binPath: "/fake/codex", configDir: path.join(root, ".codex") }) })).toBe(1);
  // Consent reached the download (stubbed to fail closed): the binary was backed up first and never exported.
  expect(fetchMock).toHaveBeenCalledTimes(2);
  expect(execute).not.toHaveBeenCalled();
  const backups = path.join(root, ".jorgex-stack", "backups");
  const [snapshot] = fs.readdirSync(backups);
  expect(fs.readdirSync(backups)).toEqual([expect.stringMatching(/-engram-binary$/)]);
  expect(fs.readFileSync(path.join(backups, snapshot!, "files", "0000-engram"), "utf8")).toBe("previous binary");
  expect(fs.readFileSync(bin, "utf8")).toBe("previous binary");
});

it("announces each native step by name and package, without other arguments or subprocess output", async () => {
  const step = vi.spyOn(p.log, "step").mockImplementation(() => {});
  const calls: string[][] = [];
  expect(await runUpdate({ runtimes: ["codex"], dryRun: false, yes: true, engramBin: "/fake/engram", verifyEngram: async () => true,
    execute: (_bin, args) => { calls.push(args); return "subprocess secret output"; },
    detect: () => ({ id: "codex", name: "Codex", installed: true, binPath: "/fake/codex", configDir: path.join(root, ".codex") }) })).toBe(0);
  const announced = step.mock.calls.map(([message]) => message);
  expect(announced).toEqual([
    "Paso nativo en curso: codex update",
    "Paso nativo en curso: engram setup codex",
    "Paso nativo en curso: codex plugin marketplace upgrade engram",
    "Paso nativo en curso: codex plugin add engram@engram",
  ]);
  expect(calls).toHaveLength(announced.length);
});

it("labels a native step with its package identifier and never with a path, a flag or what follows it", () => {
  const step = vi.spyOn(p.log, "step").mockImplementation(() => {});
  const run = announceNative(() => "");
  const label = (bin: string, args: string[]) => { step.mockClear(); run(bin, args); return step.mock.calls[0]![0]; };
  expect(label("/usr/bin/pi", ["install", "npm:pi-subagents"])).toBe("Paso nativo en curso: pi install npm:pi-subagents");
  expect(label("/usr/bin/pi", ["install", "npm:@gotgenes/pi-permission-system"])).toBe("Paso nativo en curso: pi install npm:@gotgenes/pi-permission-system");
  expect(label("/usr/bin/pi", ["remove", "npm:jorgex-pi@0.8.29"])).toBe("Paso nativo en curso: pi remove npm:jorgex-pi@0.8.29");
  expect(label("/usr/bin/pnpm", ["add", "@opencode/browse@latest"])).toBe("Paso nativo en curso: pnpm add @opencode/browse@latest");
  for (const unsafe of ["/home/user/.engram/export.json", "./local-package", "../sibling", "~/package", "C:\\Users\\user\\pkg", "npm:../escape", "export.json", "relative/path", "name@../escape", "TOKEN_value", "build2", "0123456789abcdef"]) {
    expect(label("/usr/bin/pi", ["install", unsafe])).toBe("Paso nativo en curso: pi install");
  }
  // A flag ends the label: its value and anything after it stay out, even a well-formed package.
  expect(label("/usr/bin/pnpm", ["add", "--global", "@opencode/browse@latest"])).toBe("Paso nativo en curso: pnpm add");
  expect(label("/usr/bin/pnpm", ["add", "@opencode/browse@latest", "--global"])).toBe("Paso nativo en curso: pnpm add @opencode/browse@latest");
  expect(label("/usr/bin/claude", ["mcp", "remove", "engram", "--scope", "user"])).toBe("Paso nativo en curso: claude mcp remove engram");
  // Only one identifier is shown; a second positional value is never appended.
  expect(label("/usr/bin/pi", ["install", "npm:pi-subagents", "npm:pi-web-access"])).toBe("Paso nativo en curso: pi install npm:pi-subagents");
});

it("update resolves a current Engram without export/download and delegates the host to its native updater", async () => {
  const calls: string[][] = [];
  expect(await runUpdate({ runtimes: ["codex"], dryRun: false, yes: true, engramBin: "/fake/engram", execute: (_bin, args) => { calls.push(args); return ""; },
    verifyEngram: async () => true,
    detect: () => ({ id: "codex", name: "Codex", installed: true, binPath: "/fake/codex", configDir: path.join(root, ".codex") }) })).toBe(0);
  expect(globalThis.fetch).toHaveBeenCalledOnce();
  expect(calls).toContainEqual(["update"]);
  expect(calls.some((args) => args[0] === "export" || args.includes("@openai/codex@latest"))).toBe(false);
});

it("does not turn an incomplete official setup into MCP-only success", async () => {
  const execute = vi.fn(() => "");
  const status = vi.fn();
  expect(await runInstall({ runtimes: ["codex"], dryRun: false, yes: true, engramBin: "/fake/engram", execute,
    verifyEngram: async () => false, onRuntimeStatus: status,
    detect: () => ({ id: "codex", name: "Codex", installed: true, binPath: "/fake/codex", configDir: path.join(root, ".codex") }) })).toBe(1);
  expect(status).toHaveBeenCalledWith("codex", "failed");
  expect(fs.existsSync(path.join(root, ".codex", "agents"))).toBe(false);
});

it("doctor is read-only and checks the same Pi projection rather than a private receipt", async () => {
  const { runDoctor } = await import("../src/doctor.js");
  expect(await runInstall({ runtimes: ["pi"], targetDir: root, dryRun: false, yes: true })).toBe(0);
  const file = path.join(root, ".jorgex-stack", "manifest.json");
  const before = fs.readFileSync(file, "utf8");
  expect(await runDoctor({ runtimes: ["pi"], targetDir: root })).toBe(0);
  expect(fs.readFileSync(file, "utf8")).toBe(before);
  expect(await runInstall({ runtimes: ["pi"], targetDir: root, dryRun: false, yes: true })).toBe(0);
  expect(fs.readFileSync(file, "utf8")).toBe(before);
});

it("preserves foreign files even when equal and blocks linked projection ancestors", async () => {
  const configDir = path.join(root, "pi-agent"); fs.mkdirSync(path.join(configDir, "extensions"), { recursive: true });
  const foreign = path.join(configDir, "extensions", "jorgex-header.ts");
  fs.copyFileSync(path.resolve("stack/assets/pi/jorgex-header.ts"), foreign);
  expect(await runInstall({ runtimes: ["pi"], targetDir: root, dryRun: false, yes: true })).toBe(0);
  expect(readManifest(path.join(root, ".jorgex-stack", "manifest.json")).runtimes.pi?.owned).not.toContain(foreign);
  const destination = path.join(root, "foreign"); fs.mkdirSync(destination);
  fs.rmSync(path.join(configDir, "extensions"), { recursive: true }); fs.symlinkSync(destination, path.join(configDir, "extensions"), "dir");
  expect(await runInstall({ runtimes: ["pi"], targetDir: root, dryRun: false, yes: true })).toBe(1);
  expect(fs.readdirSync(destination)).toEqual([]);
});
