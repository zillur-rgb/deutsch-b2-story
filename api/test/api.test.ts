import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AudioStore, MemoryAudioStore } from '../src/audio/audio.store.js';
import { CAST, duration, join16, noise, toMp3, trim } from '../src/audio/speech.service.js';
import { speakable } from '../src/audio/speakable.js';
import { VOICES } from '../src/audio/voices.js';
import { AppModule } from '../src/app.module.js';
import { setupApp } from '../src/setup-app.js';
import { MemoryUsersStore } from '../src/users/memory.store.js';
import { UsersStore } from '../src/users/users.store.js';

let app: INestApplication;
const http = () => app.getHttpServer();

beforeAll(async () => {
  process.env.SETUP_CODE = 'test-setup-code';
  const module = await Test.createTestingModule({
    imports: [AppModule.register([
        { provide: UsersStore, useClass: MemoryUsersStore },
        { provide: AudioStore, useClass: MemoryAudioStore },
      ])],
  }).compile();
  app = module.createNestApplication();
  setupApp(app);
  await app.init();
});
afterAll(() => app.close());

describe('accounts', () => {
  const admin = () => request.agent(http());
  let boss: ReturnType<typeof admin>;
  let annaId: string;

  it('creates the first admin only with the setup code', async () => {
    boss = admin();
    const body = { username: 'Zillur', pin: '482915', setupCode: 'nope' };
    await boss.post('/api/auth/setup').send(body).expect(403);
    const res = await boss.post('/api/auth/setup').send({ ...body, setupCode: 'test-setup-code' }).expect(201);
    expect(res.body).toMatchObject({ username: 'zillur', role: 'admin' });
    await boss.post('/api/auth/setup').send({ ...body, setupCode: 'test-setup-code' }).expect(409);
  });

  it('rejects weak or malformed PINs', async () => {
    for (const pin of ['123456', '111111', '12345', 'abcdef']) {
      await boss.post('/api/admin/users').send({ username: 'weak', pin }).expect(400);
    }
  });

  it('makes a new learner replace the temporary PIN', async () => {
    annaId = (await boss.post('/api/admin/users').send({ username: 'anna', pin: '739104' }).expect(201)).body.id;
    await boss.post('/api/admin/users').send({ username: 'anna', pin: '739104' }).expect(409);
    const anna = request.agent(http());
    await anna.post('/api/auth/login').send({ username: 'anna', pin: '739104' }).expect(200);
    await anna.get('/api/progress').expect(403);
    await anna.post('/api/auth/pin').send({ currentPin: '739104', newPin: '285046' }).expect(200);
    await anna.get('/api/progress').expect(200);
    await anna.get('/api/admin/users').expect(403);

    await anna.put('/api/progress/episodes').send({ episodeId: 'l1-e1', score: 4, total: 5, xp: 60, day: '2026-12-21' }).expect(204);
    await anna.put('/api/progress/episodes').send({ episodeId: 'l1-e2', score: 1, total: 1, xp: 30, day: '2026-12-21' }).expect(204);
    await anna.put('/api/progress/episodes').send({ episodeId: 'a.b', score: 1, total: 1 }).expect(400);
    await anna.put('/api/progress/words').send({ words: { beruf: { box: 1, due: new Date().toISOString() } } }).expect(204);
    const progress = await anna.get('/api/progress').expect(200);
    expect(progress.body.episodes['l1-e1'].score).toBe(4);
    expect(progress.body.words.beruf.box).toBe(1);
    expect(progress.body.xp).toBe(90);
    expect(progress.body.days).toEqual(['2026-12-21']);

    // A PIN reset by the admin ends the old session.
    await boss.post(`/api/admin/users/${annaId}/pin`).send({ pin: '902173' }).expect(204);
    await anna.get('/api/progress').expect(401);
  });

  it('lets people sign up only with the invite code', async () => {
    const neu = request.agent(http());
    const body = { invite: 'family-2027', username: 'Rafi', password: 'sicher-lernen' };
    await neu.post('/api/auth/register').send(body).expect(403); // no code set yet
    await request(http()).post('/api/admin/invite').send({ code: 'family-2027' }).expect(401);
    await boss.post('/api/admin/invite').send({ code: 'family-2027' }).expect(200);
    expect((await boss.get('/api/admin/invite').expect(200)).body.code).toBe('family-2027');
    await neu.post('/api/auth/register').send({ ...body, invite: 'wrong' }).expect(403);
    await neu.post('/api/auth/register').send({ ...body, password: '12345678' }).expect(400);
    const res = await neu.post('/api/auth/register').send(body).expect(201);
    expect(res.body).toMatchObject({ username: 'rafi', role: 'learner', mustChangePin: false, profile: null });
    await neu.post('/api/auth/register').send(body).expect(409);

    const profile = { track: 'own', first: 'Rafi', last: 'Rahman', form: 'm', job: 'software', years: 4 };
    await neu.post('/api/auth/profile').send({ ...profile, first: '<b>' }).expect(400);
    await neu.post('/api/auth/profile').send({ ...profile, job: 'x' }).expect(400);
    expect((await neu.post('/api/auth/profile').send(profile).expect(200)).body.profile).toMatchObject(profile);
    expect((await neu.get('/api/auth/me').expect(200)).body.profile.job).toBe('software');

    await request(http()).post('/api/auth/login').send({ username: 'rafi', pin: 'sicher-lernen' }).expect(200);
    await boss.post('/api/admin/invite').send({ code: null }).expect(200);
    await request(http()).post('/api/auth/register').send({ ...body, username: 'other' }).expect(403);
  });

  it('locks an account after five wrong PINs', async () => {
    const login = (pin: string) => request(http()).post('/api/auth/login').send({ username: 'anna', pin });
    for (let i = 0; i < 4; i++) await login('000001').expect(401);
    await login('000001').expect(429);
    await login('902173').expect(429);
    await boss.post(`/api/admin/users/${annaId}/pin`).send({ pin: '615382' }).expect(204);
    await login('615382').expect(200);
  });

  it('does not reveal unknown usernames and protects private routes', async () => {
    await request(http()).post('/api/auth/login').send({ username: 'ghost', pin: '482915' }).expect(401);
    await request(http()).get('/api/progress').expect(401);
    await request(http()).get('/api/auth/me').set('Cookie', 'sid=garbage').expect(401);
  });
});

describe('audio', () => {
  it('needs a session and a known voice, and says when natural voices are off', async () => {
    delete process.env.GEMINI_API_KEY;
    process.env.SPEECH = 'off';
    expect((await request(http()).get('/api/audio/status').expect(200)).body).toEqual({ natural: false, engine: null });
    await request(http()).get('/api/audio?v=Kore&t=Hallo').expect(401);
    const me = request.agent(http());
    await me.post('/api/auth/login').send({ username: 'zillur', pin: '482915' }).expect(200);
    await me.get('/api/audio?v=Robot&t=Hallo').expect(400);
    await me.get('/api/audio?v=Kore&t=Hallo').expect(503);
  });

  it('has a speaker for every voice and joins pieces with pauses', () => {
    expect(Object.keys(CAST).sort()).toEqual([...VOICES].sort());
    const tone = Float32Array.from({ length: 44100 }, (_, i) => (i > 8000 && i < 36000 ? Math.sin(i / 10) : 0));
    expect(trim(tone).length).toBeLessThan(35000);
    const one = join16([{ pcm: tone, pause: 0 }], 1);
    const two = join16([{ pcm: tone, pause: 0.5 }, { pcm: tone, pause: 0 }], 1);
    expect(two.length - 2 * one.length).toBeGreaterThan(10000);
    const mp3 = toMp3(one);
    expect(mp3.length).toBeGreaterThan(3000);
    expect(mp3[0]).toBe(0xff);
    expect([...noise(5, 7)]).toEqual([...noise(5, 7)]);
    // A rushed phrase gets more time, a calm one stays as it is.
    expect(duration(1, { text: 'Hier im Café um vier.', pause: 0, item: false }, 1)).toBeGreaterThan(1.3);
    expect(duration(4, { text: 'Hier im Café um vier.', pause: 0, item: false }, 1)).toBe(4);
  });

  it.each([
    ['du sprichst, der Herbst, die Pflanze', 'du sprichst.|der Herbst.|die Pflanze.'],
    ['ein Buch – zwei Bücher', 'ein Buch.|zwei Bücher.'],
    ['Ich kaufe Brot, Milch und Eier.', 'Ich kaufe Brot, Milch und Eier.'],
    ['Super. Wo treffen wir uns?', 'Super.|Wo treffen wir uns?'],
    ['Moment … dieses Kabel war lose. 😊', 'Moment,|dieses Kabel war lose.'],
    ['Stühle (Plural)', 'Stühle.'],
    ['Ich kann die Stelle am 1. Juli antreten.', 'Ich kann die Stelle am ersten Juli antreten.'],
    ['24. Dezember', 'vierundzwanzigster Dezember.'],
    ['Das macht 27,50 Euro.', 'Das macht siebenundzwanzig Euro fünfzig.'],
    ['Um 10:30 Uhr und um 1 Uhr.', 'Um zehn Uhr dreißig und um ein Uhr.'],
    ['Von 1998 bis 2019 in Raum 204.', 'Von neunzehnhundertachtundneunzig bis zweitausendneunzehn in Raum zweihundertvier.'],
    ['Der Notruf ist 112.', 'Der Notruf ist eins eins zwei.'],
    ['Wie hast du für B2 gelernt?', 'Wie hast du für Beh-zwei gelernt?'],
    ['die Wohnung + die Tür = die Wohnungstür', 'die Wohnung plus die Tür.|die Wohnungstür.'],
  ])('prepares "%s" for speaking', (text, pieces) => {
    expect(speakable(text).map((p) => p.text).join('|')).toBe(pieces);
  });

  it('generates a clip once and serves it from the cache', async () => {
    process.env.GEMINI_API_KEY = 'test-key';
    const pcm = Buffer.alloc(4800);
    let calls = 0;
    const realFetch = globalThis.fetch;
    globalThis.fetch = (async (_url: string, init: RequestInit) => {
      calls++;
      expect(JSON.parse(String(init.body)).contents[0].parts[0].text).toBe('Guten Morgen!');
      return new Response(
        JSON.stringify({ candidates: [{ content: { parts: [{ inlineData: { mimeType: 'audio/L16;codec=pcm;rate=24000', data: pcm.toString('base64') } }] } }] }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      );
    }) as typeof fetch;
    try {
      const me = request.agent(http());
      await me.post('/api/auth/login').send({ username: 'zillur', pin: '482915' }).expect(200);
      for (let i = 0; i < 2; i++) {
        const res = await me.get('/api/audio').query({ v: 'Achird', t: 'Guten Morgen!' }).buffer(true).expect(200);
        expect(res.headers['content-type']).toContain('audio/wav');
        expect(res.body.subarray(0, 4).toString()).toBe('RIFF');
        expect(res.body.length).toBe(44 + 4800);
      }
      expect(calls).toBe(1);
    } finally {
      globalThis.fetch = realFetch;
      delete process.env.GEMINI_API_KEY;
    }
  });
});
