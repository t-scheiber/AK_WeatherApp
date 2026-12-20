// These demos have flat dependency trees. Stop if the imported lock changes.
const assert = require("node:assert/strict");
const { packages } = require("./package-lock.json");
const imported = Bun.JSONC.parse(require("node:fs").readFileSync("bun.lock", "utf8")).packages;
const paths = Object.keys(packages).filter(Boolean);
assert.equal(Object.keys(imported).length, paths.length);
for (const path of paths) {
  const name = path.slice("node_modules/".length);
  assert.equal(path, "node_modules/" + name);
  const { version, integrity } = packages[path];
  assert.match(integrity, /^sha512-/);
  assert.equal(imported[name][0], name + "@" + version);
  assert.equal(imported[name].at(-1), integrity);
  assert.equal(require("./" + path + "/package.json").version, version);
}
