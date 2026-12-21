import {
  CanActivate,
  createParamDecorator,
  ExecutionContext,
  ForbiddenException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import { User } from '../users/users.store.js';
import { COOKIE, SessionService } from './session.service.js';

type AuthedRequest = Request & { user?: User };

@Injectable()
export class SessionGuard implements CanActivate {
  constructor(@Inject(SessionService) private readonly sessions: SessionService) {}

  async canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest<AuthedRequest>();
    const token = req.cookies?.[COOKIE];
    const user = token ? await this.sessions.read(token) : null;
    if (!user) throw new UnauthorizedException('not_signed_in');
    req.user = user;
    return true;
  }
}

/** Use after SessionGuard: a temporary PIN must be replaced first. */
@Injectable()
export class OwnPinGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    const { user } = context.switchToHttp().getRequest<AuthedRequest>();
    if (user?.mustChangePin) throw new ForbiddenException('change_pin_first');
    return true;
  }
}

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    const { user } = context.switchToHttp().getRequest<AuthedRequest>();
    if (user?.role !== 'admin') throw new ForbiddenException('admin_only');
    return true;
  }
}

export const CurrentUser = createParamDecorator(
  (_: unknown, context: ExecutionContext) => context.switchToHttp().getRequest<AuthedRequest>().user,
);
