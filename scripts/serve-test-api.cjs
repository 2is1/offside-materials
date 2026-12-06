// Shared disposable fixture API for web and native end-to-end tests.
const { resolve } = require('node:path');
const { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } = require('node:fs');
const assert = require('node:assert/strict');
const { startTestApi, seedTestApi } = require('../offside-backend/test/support/test-api.cjs');

async function main() {
  const output = resolve(__dirname, '../.task7-verification');
  if (process.argv.includes('--stop')) {
    const fixture = JSON.parse(readFileSync(resolve(output, 'fixture.json'), 'utf8'));
    assert.match(fixture.schema, /^offside_task7_[a-f0-9]{32}$/);
    assert(Number.isSafeInteger(fixture.pid) && fixture.pid > 0, 'Fixture server must support the file shutdown signal.');
    writeFileSync(resolve(output, `stop-${fixture.schema}.json`), JSON.stringify({ pid: fixture.pid }));
    console.log('Requested fixture shutdown and disposable-schema cleanup.');
    return;
  }
  const api = await startTestApi({ port: Number(process.env.TEST_API_PORT || 3000), host: process.env.TEST_API_HOST || '127.0.0.1', origins: ['http://127.0.0.1:5173', 'http://localhost:5173', 'http://127.0.0.1:5177'] });
  const stopFile = resolve(output, `stop-${api.schema}.json`);
  try {
    const fixture = await seedTestApi(api);
    mkdirSync(output, { recursive: true });
    writeFileSync(resolve(output, 'fixture.json'), JSON.stringify({ base: api.base, schema: api.schema, pid: process.pid, ...fixture }, null, 2));
    console.log(`Disposable API ready at ${api.base}. Synthetic accounts: owner/player/admin/super/outsider; password: ${fixture.password}.`);
    console.log('Fixture identifiers: .task7-verification/fixture.json. Stop with Ctrl+C, input, or node scripts/serve-test-api.cjs --stop to clean up the schema.');
    await new Promise(done => {
      const finish = () => {
        clearInterval(timer);
        process.removeListener('SIGINT', finish);
        process.removeListener('SIGTERM', finish);
        process.stdin.removeListener('data', finish);
        done();
      };
      const timer = setInterval(() => { if (existsSync(stopFile)) finish(); }, 500);
      process.once('SIGINT', finish);
      process.once('SIGTERM', finish);
      process.stdin.once('data', finish);
      process.stdin.resume();
    });
    process.stdin.pause();
  } finally {
    await api.close();
    rmSync(stopFile, { force: true });
  }
}
main().catch(error => { console.error(error.stack); process.exitCode = 1; });
