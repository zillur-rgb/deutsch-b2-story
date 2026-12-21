import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { setupApp } from './setup-app.js';
import { MemoryUsersStore } from './users/memory.store.js';
import { UsersStore } from './users/users.store.js';

/** Local development without MongoDB. Data is lost on restart. */
async function bootstrap() {
  const app = await NestFactory.create(AppModule.register({ provide: UsersStore, useClass: MemoryUsersStore }));
  setupApp(app);
  await app.listen(process.env.PORT ?? 4000);
}
void bootstrap();
