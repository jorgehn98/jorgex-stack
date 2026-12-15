import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { claudeCodeAdapter } from "../src/adapters/claude-code.js";
import type { InstallContext } from "../src/adapters/types.js";
import { loadCanonicalMcp } from "../src/lib/canonical.js";
import { stackRoot } from "../src/lib/paths.js";



describe("claudeCodeAdapter.planMainConfig: mcpServers", () => {
  let tmp: string;
  let configDir: string;
  let mainFile: string;
  beforeEach(() => {
    tmp = fs.mkdtempSync(path.join(os.tmpdir(), "jx-cc-mcp-"));
    configDir = path.join(tmp, ".claude");
    // El adapter escribe el MCP de scope user en el hermano <configDir>.json.
    mainFile = path.join(tmp, ".claude.json");
  });
  afterEach(() => {
    fs.rmSync(tmp, { recursive: true, force: true });
  });

  type Server = { type?: string; command?: string; url?: string; headers?: Record<string, string> };
  const makeCtx = (overrides: Partial<InstallContext> = {}): InstallContext => ({
    stackDir: stackRoot(),
    configDir,
    engramBin: "/opt/engram",
    warnings: [],
    ...overrides,
  });
  const run = (ctx: InstallContext): { content: string; servers: Record<string, Server> } => {
    const [action] = claudeCodeAdapter.planMainConfig(loadCanonicalMcp(stackRoot()), ctx);
    const content = (action as { content: string }).content;
    return { content, servers: (JSON.parse(content) as { mcpServers: Record<string, Server> }).mcpServers };
  };

  it("deja Engram íntegramente al setup oficial", () => {
    const { servers } = run(makeCtx());
    expect(servers.engram).toBeUndefined();
  });

  it("con plugin oficial activo y MCP oficial exacto preserva bytes sin reclamar ownership (idempotente)", () => {
    // Plugin oficial presente (registry v2 engram@engram) + MCP exacto de
    // `engram setup claude-code`. El plugin NO trae MCP bundled: el setup
    // registra un MCP user separado que el sync debe preservar.
    fs.mkdirSync(path.join(configDir, "plugins"), { recursive: true });
    fs.writeFileSync(
      path.join(configDir, "plugins", "installed_plugins.json"),
      JSON.stringify({ version: 2, plugins: { "engram@engram": [{ scope: "user", version: "0.1.3" }] } }),
    );
    const engramBin = "/opt/engram";
    const previous = {
      mcpServers: {
        engram: { type: "stdio", command: engramBin, args: ["mcp", "--tools=agent"] },
        ajeno: { type: "http", url: "https://x" },
      },
    };
    fs.writeFileSync(mainFile, JSON.stringify(previous));
    const ctx = makeCtx({ engramBin, ownedMcpServers: new Set(["engram"]) });
    const [action] = claudeCodeAdapter.planMainConfig(loadCanonicalMcp(stackRoot()), ctx);
    if (action?.kind !== "write") throw new Error("Expected a config write");
    const servers = (JSON.parse(action.content) as { mcpServers: Record<string, unknown> }).mcpServers;
    // La proyección no posee ni reescribe el registro oficial.
    expect(servers["engram"]).toEqual(previous.mcpServers.engram);
    expect(servers["ajeno"]).toEqual(previous.mcpServers.ajeno);
    expect(action.mcpOwnership?.some((change) => change.server === "engram")).not.toBe(true);
    // Idempotente tras el setup oficial real: el siguiente sync no muta.
    fs.writeFileSync(mainFile, action.content);
    const ctx2 = makeCtx({ engramBin, ownedMcpServers: new Set() });
    const [action2] = claudeCodeAdapter.planMainConfig(loadCanonicalMcp(stackRoot()), ctx2);
    if (action2?.kind !== "write") throw new Error("Expected a config write");
    expect(action2.content).toBe(action.content);
    expect((JSON.parse(action2.content) as { mcpServers: Record<string, unknown> }).mcpServers["engram"]).toEqual(
      previous.mcpServers.engram,
    );
  });

  it("con plugin oficial activo y MCP ausente no lo recrea (setup incompleto lo cubre doctor/install)", () => {
    fs.mkdirSync(path.join(configDir, "plugins"), { recursive: true });
    fs.writeFileSync(
      path.join(configDir, "plugins", "installed_plugins.json"),
      JSON.stringify({ version: 2, plugins: { "engram@engram": [{ scope: "user", version: "0.1.3" }] } }),
    );
    fs.writeFileSync(mainFile, JSON.stringify({ mcpServers: { ajeno: { type: "http", url: "https://x" } } }));
    const ctx = makeCtx({ engramBin: "/opt/engram" });
    const { servers } = run(ctx);
    expect(servers["engram"]).toBeUndefined();
    expect(servers["ajeno"]).toEqual({ type: "http", url: "https://x" });
  });

  it("con plugin oficial activo y MCP foráneo lo preserva", () => {
    fs.mkdirSync(path.join(configDir, "plugins"), { recursive: true });
    fs.writeFileSync(
      path.join(configDir, "plugins", "installed_plugins.json"),
      JSON.stringify({ version: 2, plugins: { "engram@engram": [{ scope: "user", version: "0.1.3" }] } }),
    );
    const foreign = { type: "stdio", command: "/foreign/bin", args: ["mcp", "--tools=agent"] };
    fs.writeFileSync(
      mainFile,
      JSON.stringify({ mcpServers: { engram: foreign, ajeno: { type: "http", url: "https://x" } } }),
    );
    const ctx = makeCtx({ engramBin: "/opt/engram", ownedMcpServers: new Set(["engram"]) });
    const [action] = claudeCodeAdapter.planMainConfig(loadCanonicalMcp(stackRoot()), ctx);
    if (action?.kind !== "write") throw new Error("Expected a config write");
    const servers = (JSON.parse(action.content) as { mcpServers: Record<string, unknown> }).mcpServers;
    expect(servers["engram"]).toEqual(foreign);
    expect(servers["ajeno"]).toEqual({ type: "http", url: "https://x" });
  });

  it("sin binario de Engram no fabrica un registro MCP paralelo", () => {
    const ctx = makeCtx({ engramBin: null });
    const { servers } = run(ctx);
    expect(servers.engram).toBeUndefined();
  });

  it("upsert quirúrgico: preserva servers MCP ajenos al stack", () => {
    fs.writeFileSync(mainFile, JSON.stringify({ mcpServers: { ajeno: { type: "http", url: "https://x" } } }));
    const { servers } = run(makeCtx());
    expect(servers.ajeno).toEqual({ type: "http", url: "https://x" });
    expect(servers.engram).toBeUndefined();
  });

  it.each(["[]", '{"broken": UNTRUSTED_CONFIG_VALUE}'])("rechaza la raíz MCP inválida sin mostrar contenido: %s", (raw) => {
    fs.writeFileSync(mainFile, raw);
    let message = "";
    try { claudeCodeAdapter.planMainConfig(loadCanonicalMcp(stackRoot()), makeCtx()); } catch (error) { message = String(error); }
    expect(message).toMatch(/MCP/);
    expect(message).not.toContain("UNTRUSTED_CONFIG_VALUE");
    expect(fs.readFileSync(mainFile, "utf8")).toBe(raw);
  });

  it.each([
    { label: "contenedor array", config: { mcpServers: [] as unknown[] } },
    { label: "contenedor null", config: { mcpServers: null } },
  ])("rechaza el $label porque no es un objeto MCP verificable", ({ config }) => {
    const previous = JSON.stringify(config, null, 2) + "\n";
    fs.writeFileSync(mainFile, previous);

    expect(() => claudeCodeAdapter.planMainConfig(loadCanonicalMcp(stackRoot()), makeCtx()))
      .toThrow(/mcp|object|array/i);
    expect(fs.readFileSync(mainFile, "utf8")).toBe(previous);
  });
});

describe("claudeCodeAdapter.planMainConfig: permissions por defecto", () => {
  let tmp: string;
  let configDir: string;
  let settingsFile: string;

  const makeCtx = (overrides: Partial<InstallContext> = {}): InstallContext => ({
    stackDir: stackRoot(),
    configDir,
    engramBin: "/opt/engram",
    warnings: [],
    ...overrides,
  });

  const run = (ctx: InstallContext): { content: string; settings: Record<string, unknown>; warnings: string[] } => {
    const [action] = claudeCodeAdapter.planMainConfig(loadCanonicalMcp(stackRoot()), ctx).filter((action) => action.target.endsWith("settings.json"));
    const content = (action as { content: string }).content;
    return { content, settings: JSON.parse(content) as Record<string, unknown>, warnings: [...ctx.warnings] };
  };

  beforeEach(() => {
    tmp = fs.mkdtempSync(path.join(os.tmpdir(), "jx-cc-perm-"));
    configDir = path.join(tmp, ".claude");
    settingsFile = path.join(configDir, "settings.json");
    fs.mkdirSync(configDir, { recursive: true });
  });

  afterEach(() => {
    fs.rmSync(tmp, { recursive: true, force: true });
  });

  it("la config fresca trabaja sin prompts y deniega únicamente secretos", () => {
    const { settings, warnings } = run(makeCtx());
    expect(settings).not.toHaveProperty("hooks");
    expect(settings).not.toHaveProperty("skipDangerousModePermissionPrompt");
    expect(settings.attribution).toEqual({ commit: "", pr: "" });
    expect(settings.env).toEqual({ ENGRAM_NUDGE_COOLDOWN_SECS: "3600" });

    const permissions = settings.permissions as { defaultMode?: string; allow?: string[]; ask?: string[]; deny: string[] };
    expect(permissions.defaultMode).toBe("auto");
    expect(permissions.ask ?? []).toEqual([]);
    expect(permissions.deny.every((rule) => /^(Read|Edit)\(\/\/\*\*\//.test(rule))).toBe(true);
    const secrets = [".env", ".env.local", ".env.*.local", ".env.dev", ".env.development", ".env.production", ".env.prod", ".env.staging", ".env.test", ".ssh/**", ".aws/credentials", ".npmrc", ".git-credentials", "id_rsa", "id_ed25519", "*.pem", "*.key"];
    expect(permissions.deny).toEqual(["Read", "Edit"].flatMap((tool) => secrets.map((secret) => `${tool}(//**/${secret})`)));
    expect(warnings.join("\n")).toMatch(/auto mode/);
  });

  it("ningún deny fresco alcanza .env.example: Claude no admite excepciones posteriores", () => {
    const { settings } = run(makeCtx());
    const { deny } = settings.permissions as { deny: string[] };
    // Un comodín `.env.*` bloquearía también el ejemplo; las variantes se enumeran.
    expect(deny.filter((rule) => /\.env\.\*\)$/.test(rule))).toEqual([]);
    expect(deny.filter((rule) => rule.includes("example"))).toEqual([]);
  });

  it.each(['{"other":true}', "{}", '{\n    "permissions": { "deny": [] },\n    "z": 1\n}\n'])("la config existente %j se conserva byte a byte", (existing) => {
    fs.writeFileSync(settingsFile, existing);
    expect(run(makeCtx()).content).toBe(existing);
  });

  it("la config no vacía sin permissions no recibe permissions", () => {
    fs.writeFileSync(settingsFile, JSON.stringify({ other: true }));

    const { settings } = run(makeCtx());

    expect(settings.other).toBe(true);
    expect(settings).not.toHaveProperty("permissions");
  });

  it("preserva permisos custom y no auto-migra el legacy exacto", () => {
    fs.writeFileSync(
      settingsFile,
      JSON.stringify({
        permissions: {
          allow: ["Bash", "Edit"],
          deny: ["Bash(shred:*)"],
        },
        hooks: { existing: [] },
      }),
    );

    const custom = run(makeCtx());
    expect(custom.settings.permissions).toEqual({ allow: ["Bash", "Edit"], deny: ["Bash(shred:*)"] });
    expect(custom.settings).toHaveProperty("hooks");

    fs.writeFileSync(
      settingsFile,
      JSON.stringify({
        permissions: {
          allow: ["Bash", "Edit", "Write", "WebFetch", "WebSearch"],
          ask: ["Bash(rm:*)", "Bash(rmdir:*)", "Bash(del:*)", "Bash(git push --force:*)"],
          deny: ["Bash(format:*)", "Bash(mkfs:*)", "Bash(dd:*)", "Bash(shred:*)", "Read(./.env)", "Read(./.env.*)"],
        },
      }),
    );

    const legacy = run(makeCtx());
    expect(legacy.settings.permissions).toEqual({
      allow: ["Bash", "Edit", "Write", "WebFetch", "WebSearch"],
      ask: ["Bash(rm:*)", "Bash(rmdir:*)", "Bash(del:*)", "Bash(git push --force:*)"],
      deny: ["Bash(format:*)", "Bash(mkfs:*)", "Bash(dd:*)", "Bash(shred:*)", "Read(./.env)", "Read(./.env.*)"],
    });
  });
});
