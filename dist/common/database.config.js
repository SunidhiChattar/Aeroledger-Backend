"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildTypeOrmConfig = void 0;
const entities_1 = require("../entities");
const buildTypeOrmConfig = (config) => ({
    type: 'postgres',
    host: config.get('DB_HOST', 'localhost'),
    port: config.get('DB_PORT', 5432),
    username: config.get('DB_USER', 'aeroledger'),
    password: config.get('DB_PASSWORD', 'aeroledger'),
    database: config.get('DB_NAME', 'aeroledger'),
    entities: [entities_1.UserEntity, entities_1.WalletEntity, entities_1.TransactionEntity],
    synchronize: config.get('NODE_ENV') !== 'production' && config.get('DB_SYNC') === 'true',
    logging: config.get('NODE_ENV') !== 'production',
});
exports.buildTypeOrmConfig = buildTypeOrmConfig;
//# sourceMappingURL=database.config.js.map