import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { UserEntity } from '../entities/user.entity';
import { WalletEntity } from '../entities/wallet.entity';
import { KycStatus, UserRole } from '../common/enums';
import { AuthResponse, LoginDto, RegisterDto } from './dto/auth.dto';
import { JwtPayload } from './decorators/current-user.decorator';

const SUPPORTED_CURRENCIES = ['BTC', 'ETH', 'USD', 'AERO'] as const;

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
    @InjectRepository(WalletEntity)
    private readonly walletRepo: Repository<WalletEntity>,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto): Promise<AuthResponse> {
    const existing = await this.userRepo.findOne({ where: { email: dto.email.toLowerCase() } });
    if (existing) {
      throw new ConflictException('Email already registered');
    }

    const passwordHash = await bcrypt.hash(dto.password, 12);
    const user = this.userRepo.create({
      email: dto.email.toLowerCase(),
      passwordHash,
      role: dto.role ?? UserRole.Trader,
      kycStatus: KycStatus.PENDING,
    });

    const saved = await this.userRepo.save(user);
    await this.createStarterWallets(saved.id);

    return this.buildAuthResponse(saved);
  }

  async login(dto: LoginDto): Promise<AuthResponse> {
    const user = await this.userRepo.findOne({
      where: { email: dto.email.toLowerCase() },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const valid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.buildAuthResponse(user);
  }

  async getProfile(userId: string): Promise<Omit<UserEntity, 'passwordHash'>> {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    const { passwordHash: _, ...profile } = user;
    return profile as Omit<UserEntity, 'passwordHash'>;
  }

  private buildAuthResponse(user: UserEntity): AuthResponse {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
      kycStatus: user.kycStatus,
    };

    return {
      accessToken: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        kycStatus: user.kycStatus,
      },
    };
  }

  private async createStarterWallets(userId: string): Promise<void> {
    const starterBalances: Record<string, string> = {
      BTC: '0.2500000',
      ETH: '2.5000',
      USD: '10000.0000',
      AERO: '500.0000',
    };

    for (const currency of SUPPORTED_CURRENCIES) {
      const wallet = this.walletRepo.create({
        userId,
        currency,
        balance: starterBalances[currency],
      });
      await this.walletRepo.save(wallet);
    }
  }
}
