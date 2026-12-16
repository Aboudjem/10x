import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { renderChooser } from "../scripts/build-site.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(readFileSync(join(ROOT, ".claude-plugin/marketplace.json"), "utf8"));
const data = JSON.parse(readFileSync(join(ROOT, "site/tools.json"), "utf8"));
const page = readFileSync(join(ROOT, "site/index.html"), "utf8");

test("every listed plugin is in exactly one chooser group", () => {
  const grouped = data.groups.flatMap((g) => g.tools);
  assert.deepEqual([...grouped].sort(), manifest.plugins.map((p) => p.name).sort());
  assert.equal(new Set(grouped).size, grouped.length);
});

test("each chooser entry installs from the repo the manifest lists", () => {
  for (const p of manifest.plugins) {
    assert.equal(data.tools[p.name].repo, p.source.repo.split("/")[1], p.name);
  }
});

test("each entry has a job, a when, a not-for, a prompt, a real output and a limit", () => {
  for (const [name, t] of Object.entries(data.tools)) {
    for (const k of ["job", "when", "not_for", "prompt", "output", "limit"]) assert.ok(t[k] && t[k].length > 5, `${name}.${k}`);
    assert.ok(t.job.length <= 120, `${name}: job is longer than one short sentence`);
  }
});

test("the page is generated from tools.json and is up to date", () => {
  const r = spawnSync(process.execPath, [join(ROOT, "scripts/build-site.mjs"), "--check"], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  assert.ok(page.includes(renderChooser(data, manifest)));
});

test("the page needs no script, opens every section by id and has no em dash", () => {
  assert.doesNotMatch(page, /<script/i);
  for (const g of data.groups) assert.match(page, new RegExp(`href="#${g.id}"`));
  assert.ok(!page.includes("\u2014") && !JSON.stringify(data).includes("\u2014"));
  assert.equal((page.match(/<section[^>]*id="check-app"/g) || []).length, 1, "duplicate section");
  assert.match(page, /prefers-reduced-motion/);
  assert.match(page, /prefers-color-scheme: light/);
});

test("a broken tools.json fails the build (negative control)", () => {
  const bad = structuredClone(data);
  delete bad.tools.sniff;
  assert.throws(() => renderChooser(bad, manifest), /sniff is missing/);
});

test("a version pin change does not make the page stale (the sync bot edits only marketplace.json)", () => {
  const bumped = structuredClone(manifest);
  for (const p of bumped.plugins) p.version = "99.0.0";
  assert.equal(renderChooser(data, bumped), renderChooser(data, manifest));
});
