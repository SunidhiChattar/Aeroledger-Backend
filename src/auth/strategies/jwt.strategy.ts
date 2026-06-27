import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { JwtPayload } from '../decorators/current-user.decorator';
import { UserRole } from '../../common/enums';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET', 'aeroledger-dev-secret'),
    });
  }

  validate(payload: JwtPayload): JwtPayload {
    if (!payload.sub || !payload.role) {
      throw new UnauthorizedException('Invalid JWT payload: missing sub or role');
    }

    if (!Object.values(UserRole).includes(payload.role)) {
      throw new UnauthorizedException(`Invalid role claim: ${payload.role}`);
    }

    return {
      sub: payload.sub,
      email: payload.email,
      role: payload.role,
      kycStatus: payload.kycStatus,
    };
  }
}
