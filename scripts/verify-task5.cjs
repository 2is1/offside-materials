// Integration checks use only a fresh PostgreSQL schema and never modify application data.
const assert = require('node:assert/strict');
const { createRequire } = require('node:module');
const { randomUUID } = require('node:crypto');
const { readFileSync, readdirSync, mkdirSync, writeFileSync } = require('node:fs');
const { resolve, join } = require('node:path');
const root = resolve(__dirname, '..');
const backend = join(root, 'offside-backend');
const requireBackend = createRequire(join(backend, 'package.json'));
requireBackend('dotenv').config({ path: join(backend, '.env'), quiet: true });
requireBackend('reflect-metadata');
const { Client } = requireBackend('pg');
const { NestFactory } = requireBackend('@nestjs/core');
const { ValidationPipe } = requireBackend('@nestjs/common');
const { AppModule } = require(join(backend, 'dist/src/app/app.module'));
const { PrismaService } = require(join(backend, 'dist/src/prisma/prisma.service'));
const { ApiExceptionFilter } = require(join(backend, 'dist/src/common/api-exception.filter'));
const { LogsService } = require(join(backend, 'dist/src/logs/logs.service'));
const { VersionsService } = require(join(backend, 'dist/src/versions/versions.service'));

async function main() {
  const originalUrl = process.env.DATABASE_URL;
  const schema = `offside_task5_${randomUUID().replaceAll('-', '')}`;
  assert.match(schema, /^offside_task5_[a-f0-9]{32}$/);
  const db = new Client({ connectionString: originalUrl });
  let app;
  let checks = 0;
  await db.connect();
  try {
    assert.equal((await db.query('SHOW server_encoding')).rows[0].server_encoding, 'UTF8');
    await db.query(`CREATE SCHEMA "${schema}"`);
    await db.query(`SET search_path TO "${schema}"`);
    const migrationRoot = join(backend, 'prisma/migrations');
    for (const dir of readdirSync(migrationRoot, { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name).sort()) {
      const sql = readFileSync(join(migrationRoot, dir, 'migration.sql'), 'utf8').replace('CREATE SCHEMA IF NOT EXISTS "public";', '');
      assert(!/(?:"public"|\bpublic)\s*\./i.test(sql), 'Migration must not escape the isolated schema');
      await db.query(sql);
    }
    const url = new URL(originalUrl);
    url.searchParams.set('schema', schema);
    process.env.DATABASE_URL = url.toString();
    process.env.CORS_ORIGINS = 'http://127.0.0.1:5173,http://localhost:5173,http://127.0.0.1:5175';
    delete process.env.SUPER_ADMIN_USERNAME;
    delete process.env.FCM_PROJECT_ID;
    // Backend release discovery resolves its bundled files from its working directory.
    process.chdir(backend);
    app = await NestFactory.create(AppModule, { logger: false });
    app.enableCors({ origin: process.env.CORS_ORIGINS.split(','), credentials: true });
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    app.useGlobalFilters(new ApiExceptionFilter(app.get(LogsService)));
    await app.listen(process.argv.includes('--serve') ? 3000 : 0, '127.0.0.1');
    const base = await app.getUrl();
    const prisma = app.get(PrismaService);
    async function call(method, path, body, auth, expected = 200) {
      const headers = { 'Content-Type': 'application/json', Origin: 'http://127.0.0.1:5173' };
      if (auth?.cookie) { headers.Cookie = auth.cookie; headers.Origin = 'http://127.0.0.1:5173'; }
      else if (auth?.token) headers.Authorization = `Bearer ${auth.token}`;
      const response = await fetch(base + path, { method, headers, ...(body !== undefined ? { body: JSON.stringify(body) } : {}) });
      const text = await response.text();
      let data;
      try { data = text ? JSON.parse(text) : undefined; } catch { data = text; }
      assert.equal(response.status, expected, `${method} ${path}: ${JSON.stringify(data)}`);
      checks++;
      return { data, response };
    }
    const get = async (path, auth, expected = 200) => (await call('GET', path, undefined, auth, expected)).data;
    const post = async (path, body, auth, expected = 201) => (await call('POST', path, body, auth, expected)).data;
    const put = async (path, body, auth, expected = 200) => (await call('PUT', path, body, auth, expected)).data;
    const patch = async (path, body, auth, expected = 200) => (await call('PATCH', path, body, auth, expected)).data;
    const register = (name, platform = 'Android') => post('/auth/register', { username: name, email: `${name}@example.test`, password: 'StrongTask5Password123!', alias: name === 'owner' ? 'مدیر جام' : name, platform });
    const owner = await register('owner');
    const player = await register('player');
    const admin = await register('admin', 'iOS');
    const outsider = await register('outsider');
    const webLogin = await call('POST', '/auth/login', { username: 'owner', password: 'StrongTask5Password123!', platform: 'Frontend' }, undefined, 201);
    const web = { cookie: webLogin.response.headers.get('set-cookie').split(';')[0] };
    const future = new Date(Date.now() + 86400000 * 30).toISOString();
    const tournament = await post('/tournaments', {
      name: 'جام پیش‌بینی — Offside', timezone: 'Asia/Tehran', startsAt: future,
      customStructure: {
        teams: [{ key: 'red', name: 'پرسپولیس', shortName: 'قرمز' }, { key: 'blue', name: 'استقلال', shortName: 'آبی' }],
        rounds: [{ key: 'final', name: 'دیدار نهایی', order: 1, type: 'Knockout', startsAt: future }],
        matches: [{ key: 'final-match', roundKey: 'final', homeTeamKey: 'red', awayTeamKey: 'blue', startsAt: future }],
        rules: 'قوانین مسابقه: نتیجه را پیش‌بینی کنید.',
      },
    }, owner);
    const code = tournament.code;
    const member = await post(`/tournaments/${code}/predictors`, { alias: 'بازیکن', realName: 'بازیکن' }, owner);
    await post(`/tournaments/join/${tournament.inviteCode}`, { tournamentUserCode: member.code }, player);
    const adminMember = await post(`/tournaments/${code}/predictors`, { alias: 'مدیر', realName: 'مدیر' }, owner);
    await post(`/tournaments/join/${tournament.inviteCode}`, { tournamentUserCode: adminMember.code }, admin);
    await patch(`/tournaments/members/${adminMember.code}/role`, { role: 'Admin' }, owner);
    const initial = await get(`/tournaments/${code}/updates`, player);
    assert.equal(initial.length, 1);
    assert(initial[0].body.includes('exactScorePoints'));
    assert(Number.isFinite(Date.parse(initial[0].updateDateTime)));
    await get(`/tournaments/${code}/updates`, outsider, 403);

    // Existing points must change, including a Persian participant alias, when rules change.
    const detail = await get(`/tournaments/${code}`, owner);
    const match = detail.matches[0];
    await prisma.match.update({ where: { code: match.code }, data: { status: 'Finished', homeScore: 2, awayScore: 1 } });
    await prisma.prediction.create({ data: { tournamentCode: code, matchCode: match.code, tournamentUserCode: member.code, homeScore: 2, awayScore: 1, predictionType: 'ExactScore' } });
    await put(`/tournaments/${code}/scoring`, { exactScorePoints: 12 }, owner);
    assert.equal((await prisma.tournamentUser.findUnique({ where: { code: member.code } })).points, 17);
    const updates = await get(`/tournaments/${code}/updates`, player);
    assert.equal(updates.length, 2);
    assert(Date.parse(updates[0].updateDateTime) >= Date.parse(updates[1].updateDateTime));
    const notice = (await get('/users/me/notifications', player)).find(item => item.type === 'TournamentUpdate');
    assert(notice, 'Scoring change must create a tournament update notification');
    assert.match(notice.body, /^Tournament جام پیش‌بینی — Offside is updated on .+ and can be seen in the Tournament Updates section\.$/);
    assert(notice.deepLink.includes(code) && notice.deepLink.includes('updates'));

    const messagePath = `/tournaments/${code}/updates/message`;
    await post(messagePath, { body: 'Admin cannot publish this', expiresAt: future }, admin, 403);
    await post(messagePath, { body: 'Invalid expiry', expiresAt: 'invalid' }, owner, 400);
    await post(messagePath, { body: 'Expired', expiresAt: '2000-01-01T00:00:00Z' }, owner, 400);
    const firstMessage = await post(messagePath, { body: 'پیام مهم مسابقه', expiresAt: future }, owner);
    assert.equal((await get(messagePath, player)).code, firstMessage.code);
    await post(`${messagePath}/${firstMessage.code}/dismiss`, {}, player);
    assert.equal((await get(messagePath, player)) ?? null, null);
    assert.equal((await get(messagePath, admin)).code, firstMessage.code);
    const replacement = await post(messagePath, { body: 'پیام جدید', expiresAt: future }, owner);
    assert.equal((await get(messagePath, player)).code, replacement.code);
    assert.equal(await prisma.tournamentMessage.count({ where: { tournamentCode: code } }), 1);
    await prisma.tournamentMessage.update({ where: { code: replacement.code }, data: { expiresAt: new Date(0) } });
    assert.equal((await get(messagePath, player)) ?? null, null);

    await get(`/logs?tournamentCode=${code}`, player, 403);
    await get(`/logs?tournamentCode=${code}`, outsider, 403);
    const logs = await get(`/logs?tournamentCode=${code}&tag=update&platform=Android&section=Scoring%20Rules&user=${owner.user.code}`, admin);
    assert(logs.length > 0, 'All log filters must select the scoring log');
    assert(logs.every(log => log.tournamentCode === code && log.tag === 'update' && log.platform === 'Android' && log.actorUserCode === owner.user.code && log.section === 'Scoring Rules'));
    assert.equal(logs[0].actorAlias, 'مدیر جام');
    assert.equal(logs[0].actorAdminType, 'SupremeAdmin');
    assert(Number.isFinite(Date.parse(logs[0].createdAt)));
    assert.equal((await get(`/logs?tournamentCode=${code}&from=2100-01-01`, owner)).length, 0);
    await post('/logs/errors', { details: 'Task 5 mobile exception', section: 'Integration', tournamentCode: code, platform: 'Backend' }, player);
    const errors = await get(`/logs?tournamentCode=${code}&tag=error&platform=Android&section=Integration`, admin);
    assert(errors.length > 0, 'Client error must be stored using the authenticated device platform');

    await prisma.session.updateMany({ data: { updatedAt: new Date(0) } });
    await post('/presence/heartbeat', { clientId: 'mobile-a' }, owner);
    await post('/presence/heartbeat', { clientId: 'mobile-b' }, owner);
    await post('/presence/heartbeat', { clientId: 'web-a' }, web);
    const presence = await get('/presence', owner);
    assert(presence.web >= 1 && presence.mobile >= 1);
    assert(presence.mobile < 2, 'Presence counts users rather than duplicate clients');
    await call('DELETE', '/presence/heartbeat', { clientId: 'mobile-a' }, owner);
    assert.equal((await get('/presence', owner)).mobile, 1);
    await call('DELETE', '/presence/heartbeat', { clientId: 'mobile-b' }, owner);
    assert.equal((await get('/presence', owner)).mobile, 0);

    const release = await get('/versions');
    const expectedVersions = JSON.parse(readFileSync(join(root, 'versions.json'), 'utf8'));
    assert.equal(release.reactWeb, expectedVersions.reactWeb);
    assert.equal(release.reactNative, expectedVersions.reactNative);
    assert(release.updates.includes(expectedVersions.reactWeb));
    assert.equal((await get('/users/me/version-acknowledgement', owner)).acknowledged, false);
    await post('/users/me/version-acknowledgement', { reactWeb: release.reactWeb, reactNative: release.reactNative }, owner);
    assert.equal((await get('/users/me/version-acknowledgement', owner)).acknowledged, true);
    assert.equal((await get('/users/me/version-acknowledgement', web)).acknowledged, false, 'Platform acknowledgements stay independent');
    assert.equal((await get('/users/me/version-acknowledgement', player)).acknowledged, false, 'User acknowledgements stay independent');
    const versionsService = app.get(VersionsService);
    const currentRelease = versionsService.current.bind(versionsService);
    const nextPatch = version => version.split('.').map((number, index) => Number(number) + (index === 2 ? 1 : 0)).join('.');
    try {
      versionsService.current = () => ({ ...release, reactWeb: nextPatch(release.reactWeb) });
      assert.equal((await get('/users/me/version-acknowledgement', owner)).acknowledged, false, 'A web version increase must reset the mobile notice');
      versionsService.current = () => ({ ...release, reactNative: nextPatch(release.reactNative) });
      assert.equal((await get('/users/me/version-acknowledgement', owner)).acknowledged, false, 'A native version increase must reset the mobile notice');
    } finally { versionsService.current = currentRelease; }

    // Real files, rendered with Persian names and direction, must be returned to both clients.
    const artifacts = join(root, '.task5-verification');
    mkdirSync(artifacts, { recursive: true });
    for (const format of ['PDF', 'JPG']) {
      const file = await post(`/tournaments/${code}/exports`, { format, rtl: true }, owner);
      const bytes = Buffer.from(file.base64, 'base64');
      assert(bytes.length > 1000);
      assert.equal(file.mimeType, format === 'PDF' ? 'application/pdf' : 'image/jpeg');
      if (format === 'PDF') assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
      else assert.equal(bytes.subarray(0, 3).toString('hex'), 'ffd8ff');
      writeFileSync(join(artifacts, `tournament-rtl.${format.toLowerCase()}`), bytes);
    }
    console.log(`Task 5 integration: ${checks} HTTP checks passed, UTF8/Persian persisted, real RTL PDF/JPG reports generated.`);
    if (process.argv.includes('--serve')) {
      console.log(`Disposable browser QA server: ${base}. Synthetic account: owner / StrongTask5Password123! Enter q to stop and remove its isolated schema.`);
      await new Promise(done => { process.once('SIGINT', done); process.stdin.once('data', done); process.stdin.resume(); });
      process.stdin.pause();
    }
  } finally {
    if (app) await app.close();
    await db.query('ROLLBACK');
    if (/^offside_task5_[a-f0-9]{32}$/.test(schema)) await db.query(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`);
    await db.end();
    process.env.DATABASE_URL = originalUrl;
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
