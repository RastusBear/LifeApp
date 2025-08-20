import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class SimpleAuthGuard implements CanActivate {
  private readonly TOKEN = 'cortimarucortimaru'; // 👈 put in .env if you want

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    if (authHeader === `Bearer ${this.TOKEN}`) {
      return true; // ✅ allow request
    }

    throw new UnauthorizedException('Invalid token');
  }
}
