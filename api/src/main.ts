import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { MongooseModule } from '@nestjs/mongoose';
import { MongoAudioStore } from './audio/audio.mongo.js';
import { AudioStore } from './audio/audio.store.js';
import { AppModule } from './app.module.js';
import { setupApp } from './setup-app.js';
import { MongoUsersStore } from './users/mongo.store.js';
import { UsersStore } from './users/users.store.js';

async function bootstrap() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not set');

  const database = MongooseModule.forRoot(uri, {
    dbName: 'deutsch_b2',
    serverSelectionTimeoutMS: 8000,
    retryAttempts: 2,
  });
  const app = await NestFactory.create(
    AppModule.register(
      [
        { provide: UsersStore, useClass: MongoUsersStore },
        { provide: AudioStore, useClass: MongoAudioStore },
      ],
      [database],
    ),
  );
  setupApp(app);
  await app.listen(process.env.PORT ?? 4000);
}
void bootstrap();
