import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard(
  'jwt',
) {

  canActivate(
    context: any,
  ) {

    console.log(
      'JWT GUARD EXECUTED',
    );

    return super.canActivate(
      context,
    );
  }

  handleRequest(
    err: any,
    user: any,
  ) {

    if (
      err ||
      !user
    ) {

      throw new UnauthorizedException(
        'Invalid or expired token',
      );
    }

    return user;
  }
}