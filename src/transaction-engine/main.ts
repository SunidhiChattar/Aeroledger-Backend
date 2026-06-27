import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TransactionEngineModule } from './transaction-engine.module';
import { buildTypeOrmConfig } from '../common/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: buildTypeOrmConfig,
    }),
    TransactionEngineModule,
  ],
})
class TransactionEngineAppModule {}

async function bootstrap(): Promise<void> {
  const appContext = await NestFactory.createApplicationContext(TransactionEngineAppModule);
  const config = appContext.get(ConfigService);
  await appContext.close();

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    TransactionEngineAppModule,
    {
      transport: Transport.KAFKA,
      options: {
        client: {
          clientId: config.get<string>('KAFKA_CLIENT_ID', 'aeroledger-tx-engine'),
          brokers: config.get<string>('KAFKA_BROKERS', 'localhost:9092').split(','),
        },
        consumer: {
          groupId: config.get<string>('KAFKA_TX_ENGINE_GROUP', 'aeroledger-tx-engine'),
        },
      },
    },
  );

  await app.listen();
  console.log('Transaction Engine Microservice is listening on Kafka');
}

bootstrap();
