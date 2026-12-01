#!/usr/bin/env node
/**
 * Turn a Minecraft version JSON into the classpath.json that index.html reads.
 *
 * A launcher stores the file at:
 *   .minecraft/versions/1.20.1/1.20.1.json
 *
 * Usage:
 *   node tools/make-classpath.mjs ~/.minecraft/versions/1.20.1/1.20.1.json \
 *     minecraft/classpath.json
 *
 * The output lists the client jar first, then every library that has a
 * downloads.artifact.path. Native-only entries and duplicate paths are
 * dropped. Paths are rewritten to /app/minecraft/... so CheerpJ can read them
 * from the served directory.
 *
 * This does not download anything and does not include Minecraft assets or the
 * client jar. Supply those yourself, in compliance with the Minecraft EULA.
 */

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const [, , input, output = "minecraft/classpath.json"] = process.argv;

if (!input) {
  console.error(
    "usage: node tools/make-classpath.mjs <version.json> [classpath.json]"
  );
  process.exit(2);
}

let version;
try {
  version = JSON.parse(await readFile(input, "utf8"));
} catch (error) {
  console.error(`error: cannot read ${input}: ${error.message}`);
  process.exit(1);
}

if (!Array.isArray(version.libraries)) {
  console.error(`error: ${input} has no "libraries" array`);
  process.exit(1);
}

const seen = new Set();
const entries = ["/app/minecraft/client.jar"];

function add(entry) {
  if (seen.has(entry)) return;
  seen.add(entry);
  entries.push(entry);
}

for (const library of version.libraries) {
  const artifactPath = library?.downloads?.artifact?.path;
  if (typeof artifactPath !== "string" || artifactPath.length === 0) continue;

  // Natives are platform .so/.dll/.dylib files and cannot run in the browser;
  // they are replaced by natives/*.js in this repository.
  if (/[\\/]natives-/.test(artifactPath) || /natives/i.test(library.name ?? "")) {
    continue;
  }

  add(`/app/minecraft/libraries/${artifactPath.replaceAll("\\", "/")}`);
}

await writeFile(output, JSON.stringify(entries, null, 2) + "\n", "utf8");

console.log(`Wrote ${entries.length} entries to ${path.resolve(output)}`);
console.log(`  client jar: ${entries[0]}`);
console.log("Place the jar files at the matching /app/minecraft/... paths.");
