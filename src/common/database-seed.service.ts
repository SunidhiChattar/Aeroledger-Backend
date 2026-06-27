import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { UserEntity } from '../entities/user.entity';
import { WalletEntity } from '../entities/wallet.entity';
import { KycStatus, UserRole } from '../common/enums';

@Injectable()
export class DatabaseSeedService implements OnModuleInit {
  private readonly logger = new Logger(DatabaseSeedService.name);

  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
    @InjectRepository(WalletEntity)
    private readonly walletRepo: Repository<WalletEntity>,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.seedDemoUsers();
  }

  private async seedDemoUsers(): Promise<void> {
    const demos = [
      {
        email: 'trader@aeroledger.io',
        password: 'Password123!',
        role: UserRole.Trader,
        kycStatus: KycStatus.APPROVED,
        wallets: { BTC: '0.5420000', ETH: '12.5000', USD: '25000.0000', AERO: '1200.0000' },
      },
      {
        email: 'admin@aeroledger.io',
        password: 'Password123!',
        role: UserRole.ComplianceAdmin,
        kycStatus: KycStatus.APPROVED,
        wallets: { BTC: '1.0000000', ETH: '5.0000', USD: '50000.0000', AERO: '500.0000' },
      },
    ];

    for (const demo of demos) {
      const exists = await this.userRepo.findOne({ where: { email: demo.email } });
      if (exists) {
        continue;
      }

      const user = this.userRepo.create({
        email: demo.email,
        passwordHash: await bcrypt.hash(demo.password, 12),
        role: demo.role,
        kycStatus: demo.kycStatus,
      });
      const saved = await this.userRepo.save(user);

      for (const [currency, balance] of Object.entries(demo.wallets)) {
        await this.walletRepo.save(
          this.walletRepo.create({ userId: saved.id, currency, balance }),
        );
      }

      this.logger.log(`Seeded demo user: ${demo.email}`);
    }
  }
}
