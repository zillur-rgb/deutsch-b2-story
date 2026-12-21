import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AudioStore, MemoryAudioStore } from './audio/audio.store.js';
import { AppModule } from './app.module.js';
import { setupApp } from './setup-app.js';
import { MemoryUsersStore } from './users/memory.store.js';
import { UsersStore } from './users/users.store.js';

/** Local development without MongoDB. Data is lost on restart. */
async function bootstrap() {
  const app = await NestFactory.create(AppModule.register([
      { provide: UsersStore, useClass: MemoryUsersStore },
      { provide: AudioStore, useClass: MemoryAudioStore },
    ]));
  setupApp(app);
  await app.listen(process.env.PORT ?? 4000);
}
void bootstrap();
