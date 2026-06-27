import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { UserEntity, WalletEntity, TransactionEntity } from '../entities';

export const buildTypeOrmConfig = (config: ConfigService): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: config.get<string>('DB_HOST', 'localhost'),
  port: config.get<number>('DB_PORT', 5432),
  username: config.get<string>('DB_USER', 'aeroledger'),
  password: config.get<string>('DB_PASSWORD', 'aeroledger'),
  database: config.get<string>('DB_NAME', 'aeroledger'),
  entities: [UserEntity, WalletEntity, TransactionEntity],
  synchronize: config.get<string>('NODE_ENV') !== 'production' && config.get<string>('DB_SYNC') === 'true',
  logging: config.get<string>('NODE_ENV') !== 'production',
});
