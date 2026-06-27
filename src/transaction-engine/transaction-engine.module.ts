import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientsModule } from '@nestjs/microservices';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TransactionEntity } from '../entities/transaction.entity';
import { WalletEntity } from '../entities/wallet.entity';
import { TransactionEngineService } from './transaction-engine.service';
import { TransactionEngineController } from './transaction-engine.controller';
import { AuthModule } from '../auth/auth.module';
import { WalletsModule } from '../wallets/wallets.module';
import { buildKafkaProducerOptions } from '../common/kafka.config';

@Module({
  imports: [
    ConfigModule,
    AuthModule,
    WalletsModule,
    TypeOrmModule.forFeature([TransactionEntity, WalletEntity]),
    ClientsModule.registerAsync([
      {
        name: 'KAFKA_SERVICE',
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (config: ConfigService) => buildKafkaProducerOptions(config),
      },
    ]),
  ],
  controllers: [TransactionEngineController],
  providers: [TransactionEngineService],
  exports: [TransactionEngineService],
})
export class TransactionEngineModule {}
