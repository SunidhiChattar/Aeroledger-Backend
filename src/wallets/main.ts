import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WalletsMicroserviceModule } from './wallets.module';
import { buildTypeOrmConfig } from '../common/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: buildTypeOrmConfig,
    }),
    WalletsMicroserviceModule,
  ],
})
class WalletsAppModule {}

async function bootstrap(): Promise<void> {
  const appContext = await NestFactory.createApplicationContext(WalletsAppModule);
  const config = appContext.get(ConfigService);
  await appContext.close();

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(WalletsAppModule, {
    transport: Transport.KAFKA,
    options: {
      client: {
        clientId: config.get<string>('KAFKA_CLIENT_ID', 'aeroledger-wallets'),
        brokers: config.get<string>('KAFKA_BROKERS', 'localhost:9092').split(','),
      },
      consumer: {
        groupId: config.get<string>('KAFKA_WALLETS_GROUP', 'aeroledger-wallets'),
      },
    },
  });

  await app.listen();
  console.log('Wallets Microservice is listening on Kafka');
}

bootstrap();
