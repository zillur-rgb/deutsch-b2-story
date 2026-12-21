import { DynamicModule, Module, Provider, Type } from '@nestjs/common';
import { AuthController } from './auth/auth.controller.js';
import { AuthService } from './auth/auth.service.js';
import { AdminGuard, OwnPinGuard, SessionGuard } from './auth/guards.js';
import { SessionService } from './auth/session.service.js';
import { HealthController } from './health.controller.js';
import { ProgressController } from './progress/progress.controller.js';
import { AdminController } from './users/admin.controller.js';

@Module({})
export class AppModule {
  static register(store: Provider, imports: (Type | DynamicModule)[] = []): DynamicModule {
    return {
      module: AppModule,
      imports,
      controllers: [AuthController, AdminController, ProgressController, HealthController],
      providers: [store, AuthService, SessionService, SessionGuard, OwnPinGuard, AdminGuard],
    };
  }
}
