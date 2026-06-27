import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { TransactionEngineModule } from './transaction-engine/transaction-engine.module';
import { WalletsModule } from './wallets/wallets.module';
import { UsersModule } from './users/users.module';
import { buildTypeOrmConfig } from './common/database.config';
import { DatabaseSeedService } from './common/database-seed.service';
import { UserEntity } from './entities/user.entity';
import { WalletEntity } from './entities/wallet.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: buildTypeOrmConfig,
    }),
    TypeOrmModule.forFeature([UserEntity, WalletEntity]),
    AuthModule,
    TransactionEngineModule,
    WalletsModule,
    UsersModule,
  ],
  providers: [DatabaseSeedService],
})
export class AppModule {}
