import { DynamicModule, Module, Provider, Type } from '@nestjs/common';
import { AudioController } from './audio/audio.controller.js';
import { SpeechService } from './audio/speech.service.js';
import { TtsService } from './audio/tts.service.js';
import { AuthController } from './auth/auth.controller.js';
import { AuthService } from './auth/auth.service.js';
import { AdminGuard, OwnPinGuard, SessionGuard } from './auth/guards.js';
import { SessionService } from './auth/session.service.js';
import { HealthController } from './health.controller.js';
import { ProgressController } from './progress/progress.controller.js';
import { AdminController, InviteController } from './users/admin.controller.js';

@Module({})
export class AppModule {
  static register(stores: Provider[], imports: (Type | DynamicModule)[] = []): DynamicModule {
    return {
      module: AppModule,
      imports,
      controllers: [AuthController, AudioController, AdminController, InviteController, ProgressController, HealthController],
      providers: [...stores, TtsService, SpeechService, AuthService, SessionService, SessionGuard, OwnPinGuard, AdminGuard],
    };
  }
}
