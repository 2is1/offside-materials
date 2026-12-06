// Canonical release inputs live beside the three application repositories.
// Run after editing versions.json / updates.txt; CI can use --check without writes.
const { readFileSync, writeFileSync } = require('node:fs');
const { resolve, join } = require('node:path');
const assert = require('node:assert/strict');

const root = resolve(__dirname, '..');
const check = process.argv.includes('--check');
const versions = JSON.parse(readFileSync(join(root, 'versions.json'), 'utf8'));
for (const key of ['reactWeb', 'reactNative']) {
  assert.match(versions[key], /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/, `${key} must be a stable semantic version`);
}
const notes = readFileSync(join(root, 'updates.txt'), 'utf8').replace(/\r\n/g, '\n');
for (const version of new Set(Object.values(versions))) {
  assert(notes.split('\n').some(line => line === version || line.startsWith(`${version} `)), `updates.txt must describe ${version}`);
}
const mismatches = [];
function synchronize(relative, content) {
  const file = join(root, relative);
  let current;
  try { current = readFileSync(file, 'utf8'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  if (current?.replace(/\r\n/g, '\n') === content.replace(/\r\n/g, '\n')) return;
  if (check) mismatches.push(relative);
  else writeFileSync(file, content);
}
for (const app of ['offside-backend', 'offside-frontend', 'offside-mobile']) {
  synchronize(`${app}/versions.json`, `${JSON.stringify(versions, null, 2)}\n`);
  synchronize(`${app}/updates.txt`, notes);
  const relative = `${app}/package.json`;
  const pkg = JSON.parse(readFileSync(join(root, relative), 'utf8'));
  pkg.version = app === 'offside-mobile' ? versions.reactNative : versions.reactWeb;
  synchronize(relative, `${JSON.stringify(pkg, null, 2)}\n`);
}
// Keep native marketing versions and monotonically increasing build numbers aligned.
const [major, minor, patch] = versions.reactNative.split('.').map(Number);
assert(major < 2000 && minor < 1000 && patch < 1000, 'Mobile version exceeds native build number range');
const build = Math.max(1, major * 1000000 + minor * 1000 + patch);
const android = 'offside-mobile/android/app/build.gradle';
synchronize(android, readFileSync(join(root, android), 'utf8')
  .replace(/versionCode \d+/, `versionCode ${build}`)
  .replace(/versionName "[^"]+"/, `versionName "${versions.reactNative}"`));
const ios = 'offside-mobile/ios/Offside.xcodeproj/project.pbxproj';
synchronize(ios, readFileSync(join(root, ios), 'utf8')
  .replace(/CURRENT_PROJECT_VERSION = [^;]+;/g, `CURRENT_PROJECT_VERSION = ${build};`)
  .replace(/MARKETING_VERSION = [^;]+;/g, `MARKETING_VERSION = ${versions.reactNative};`));
if (mismatches.length) {
  console.error(`Release data is out of sync: ${mismatches.join(', ')}. Run node scripts/sync-release.cjs.`);
  process.exitCode = 1;
} else console.log(check ? 'Release versions and update notes are consistent.' : 'Release versions and update notes synchronized.');
