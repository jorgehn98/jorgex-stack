import path from "node:path";
import fs from "node:fs";
import os from "node:os";
import { pathToFileURL } from "node:url";
import { describe, expect, it } from "vitest";
import { readTomlSection, removeMarkdownSection, removeTomlSection, upsertMarkdownSection, upsertTomlSection } from "../src/lib/filemerge.js";
import { removeNativeHooks } from "../src/lib/hooks-format.js";
import { loadCanonicalMcp } from "../src/lib/canonical.js";
import { opencodeAdapter } from "../src/adapters/opencode.js";
import { claudeCodeAdapter } from "../src/adapters/claude-code.js";
import { codexAdapter } from "../src/adapters/codex.js";
import { stackRoot } from "../src/lib/paths.js";


describe("removeMarkdownSection", () => {
  it("install → uninstall deja el contenido del usuario intacto", () => {
    // T43 provider-only: el ejemplo ya no usa la sección Stack retirada;
    // writing-style sigue gestionada y preserva contenido ajeno.
    const user = "# Mis notas\n\nContenido propio.\n";
    let doc = upsertMarkdownSection(user, "system-prompt", "PROMPT DEL STACK");
    doc = upsertMarkdownSection(doc, "writing-style", "ESTILO");
    let out = removeMarkdownSection(doc, "system-prompt");
    out = removeMarkdownSection(out, "writing-style");
    expect(out).toContain("Contenido propio.");
    expect(out).not.toContain("PROMPT DEL STACK");
    expect(out).not.toContain("jorgex:");
  });

  it("devuelve vacío si el archivo solo contenía nuestras secciones", () => {
    const doc = upsertMarkdownSection(null, "system-prompt", "X");
    expect(removeMarkdownSection(doc, "system-prompt")).toBe("");
  });

  it("no-op si la sección no existe", () => {
    expect(removeMarkdownSection("# Doc\n", "nope")).toBe("# Doc\n");
  });
});

describe("removeTomlSection", () => {
  it("install → uninstall preserva la config del usuario", () => {
    const user = '# mi config\nmodel = "gpt-5.4"\n\n[mcp_servers.propio]\ncommand = "x"\n';
    let doc = upsertTomlSection(user, "mcp_servers.engram", 'command = "engram"');
    doc = upsertTomlSection(doc, "mcp_servers.context7", 'url = "u"');
    let out = removeTomlSection(doc, "mcp_servers.engram");
    out = removeTomlSection(out, "mcp_servers.context7");
    expect(out).toContain("# mi config");
    expect(out).toContain("[mcp_servers.propio]");
    expect(out).not.toContain("engram");
    expect(out).not.toContain("context7");
  });
});

describe("removeNativeHooks", () => {
  const own = 'node "/owned/script.cjs"';
  const commands = new Set([own]);
  it("retira solo comandos propios y preserva hooks ajenos en la misma entrada", () => {
    const foreign = { type: "command", command: "echo user" };
    const existing = JSON.stringify({ hooks: { PostToolUse: [{ matcher: "Bash", hooks: [{ type: "command", command: own }, foreign] }] }, model: "personal" });
    expect(JSON.parse(removeNativeHooks(existing, commands)!)).toEqual({ hooks: { PostToolUse: [{ matcher: "Bash", hooks: [foreign] }] }, model: "personal" });
  });
  it("limpia claves vacías sin reclamar un comando parecido", () => {
    expect(JSON.parse(removeNativeHooks(JSON.stringify({ hooks: { Stop: [{ hooks: [{ command: own }] }] } }), commands)!)).toEqual({});
    const foreign = JSON.stringify({ hooks: { Stop: [{ hooks: [{ command: own + " --user" }] }] } });
    expect(JSON.parse(removeNativeHooks(foreign, commands)!)).toEqual(JSON.parse(foreign));
  });
});

describe("uninstall preserva Engram por defecto (D7)", () => {
  const MCP_SIN_ENGRAM = { servers: { context7: { transport: "http" as const, url: "https://mcp.context7.com/mcp" } } };

  it("planUnmerge de opencode con preserveEngram conserva mcp.engram y limpia registros file:// nuestros", () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "jx-engram-"));
    const pluginsDir = path.join(tmp, "plugins");
    const urls = ["engram.ts", "hooks.ts", "worktree.ts"].map((f) => pathToFileURL(path.join(pluginsDir, f)).href);
    fs.writeFileSync(
      path.join(tmp, "opencode.json"),
      JSON.stringify({
        mcp: {
          engram: { type: "local", command: ["engram", "mcp"] },
          context7: { type: "remote", url: "https://mcp.context7.com/mcp" },
        },
        plugin: ["@usuario/su-plugin-npm", ...urls],
      }),
    );

    const ctx = {
      stackDir: stackRoot(),
      configDir: tmp,
      engramBin: null,
      warnings: [],
      ownedMcpServers: new Set(["context7"]),
      ownedFiles: new Set([path.join(pluginsDir, "hooks.ts"), path.join(pluginsDir, "worktree.ts")]),
      preserveEngram: true,
    };
    const actions = opencodeAdapter.planUnmerge(MCP_SIN_ENGRAM, ctx);
    const configAction = actions.find((a) => a.target.endsWith("opencode.json"))!;
    const result = JSON.parse((configAction as { content: string }).content);

    expect(result.mcp.engram).toBeDefined();
    expect(result.mcp.context7).toBeUndefined();
    // Retira solo registros propios de los plugins retirados; Engram y paquetes ajenos permanecen.
    expect(result.plugin).toEqual(["@usuario/su-plugin-npm", urls[0]]);

    fs.rmSync(tmp, { recursive: true, force: true });
  });
});

describe("T43 provider-only: uninstall sin sección Stack y con oficial preservado", () => {
  it("el inventario gestionado excluye engram-protocol; el oficial se preserva", async () => {
    const { SYSTEM_PROMPT_SECTIONS } = await import("../src/lib/system-prompt-sections.js");
    expect(SYSTEM_PROMPT_SECTIONS).not.toContain("engram-protocol");
    // Context7 se retiró; browser/writing-style siguen gestionados.
    expect(SYSTEM_PROMPT_SECTIONS).not.toContain("context7");
    expect(SYSTEM_PROMPT_SECTIONS).toContain("writing-style");
    const { removeSystemPromptSections } = await import("../src/lib/system-prompt-sections.js");
    const legacy = [
      "# Usuario\n",
      "<!-- jorgex:system-prompt -->",
      "base",
      "<!-- /jorgex:system-prompt -->",
      "",
    ].join("\n");
    expect(removeSystemPromptSections(legacy)).not.toContain("jorgex:engram-protocol");
  });
});
