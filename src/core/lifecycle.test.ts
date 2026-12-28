import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

test("plugin entry point refreshes the indicator when Workspaces toggles without an active layout", async () => {
  const callbacks = new Map<string, () => void>();
  const status = { text: "", addClass() {}, addEventListener() {}, setText(text: string) { this.text = text; } };
  const workspaces = { enabled: false, instance: {} };
  class Plugin {
    app = {
      internalPlugins: { plugins: { workspaces } },
      workspace: { onLayoutReady() {}, on(_event: string, callback: () => void) { callbacks.set("layout", callback); } },
    };
    async loadData() { return {}; }
    addStatusBarItem() { return status; }
    addRibbonIcon() {}
    addCommand() {}
    addSettingTab() {}
    registerDomEvent() {}
    registerEvent() {}
    registerInterval() {}
  }
  const module = { exports: {} as { default: new () => { onload(): Promise<void> } } };
  runInNewContext(readFileSync("main.js", "utf8"), {
    module,
    require: () => ({ Plugin, PluginSettingTab: class {}, Modal: class {}, FuzzySuggestModal: class {}, getLanguage: () => "en" }),
    document: {},
    window: { innerWidth: 800, innerHeight: 600, setInterval: () => 1 },
  });
  const plugin = new module.exports.default();
  await plugin.onload();
  callbacks.get("layout")?.();
  assert.equal(status.text, "Workspaces: disconnected");
  workspaces.enabled = true;
  callbacks.get("layout")?.();
  assert.equal(status.text, "Workspace: none");
  workspaces.enabled = false;
  callbacks.get("layout")?.();
  assert.equal(status.text, "Workspaces: disconnected");
});
