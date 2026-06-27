import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WalletEntity } from '../entities/wallet.entity';
import { TransactionEntity } from '../entities/transaction.entity';
import { WalletsService } from './wallets.service';
import { WalletsHttpController } from './wallets-http.controller';
import { WalletsKafkaController } from './wallets-kafka.controller';

@Module({
  imports: [TypeOrmModule.forFeature([WalletEntity, TransactionEntity])],
  controllers: [WalletsHttpController],
  providers: [WalletsService],
  exports: [WalletsService],
})
export class WalletsModule {}

@Module({
  imports: [WalletsModule],
  controllers: [WalletsKafkaController],
})
export class WalletsMicroserviceModule {}
