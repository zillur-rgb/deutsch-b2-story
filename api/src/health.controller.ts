import { Controller, Get, Inject } from '@nestjs/common';
import { UsersStore } from './users/users.store.js';

@Controller('health')
export class HealthController {
  constructor(@Inject(UsersStore) private readonly store: UsersStore) {}

  @Get()
  async health() {
    await this.store.count(); // fails when the database is unreachable
    return { ok: true };
  }
}
