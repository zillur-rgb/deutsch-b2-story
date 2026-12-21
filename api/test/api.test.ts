import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { setupApp } from '../src/setup-app.js';
import { MemoryUsersStore } from '../src/users/memory.store.js';
import { UsersStore } from '../src/users/users.store.js';

let app: INestApplication;
const http = () => app.getHttpServer();

beforeAll(async () => {
  process.env.SETUP_CODE = 'test-setup-code';
  const module = await Test.createTestingModule({
    imports: [AppModule.register({ provide: UsersStore, useClass: MemoryUsersStore })],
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

    await anna.put('/api/progress/episodes').send({ episodeId: 'l1-e1', score: 4, total: 5 }).expect(204);
    await anna.put('/api/progress/episodes').send({ episodeId: 'a.b', score: 1, total: 1 }).expect(400);
    await anna.put('/api/progress/words').send({ words: { beruf: { box: 1, due: new Date().toISOString() } } }).expect(204);
    const progress = await anna.get('/api/progress').expect(200);
    expect(progress.body.episodes['l1-e1'].score).toBe(4);
    expect(progress.body.words.beruf.box).toBe(1);

    // A PIN reset by the admin ends the old session.
    await boss.post(`/api/admin/users/${annaId}/pin`).send({ pin: '902173' }).expect(204);
    await anna.get('/api/progress').expect(401);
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
