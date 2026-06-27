"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionEngineModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const microservices_1 = require("@nestjs/microservices");
const config_1 = require("@nestjs/config");
const transaction_entity_1 = require("../entities/transaction.entity");
const wallet_entity_1 = require("../entities/wallet.entity");
const transaction_engine_service_1 = require("./transaction-engine.service");
const transaction_engine_controller_1 = require("./transaction-engine.controller");
const auth_module_1 = require("../auth/auth.module");
const wallets_module_1 = require("../wallets/wallets.module");
const kafka_config_1 = require("../common/kafka.config");
let TransactionEngineModule = class TransactionEngineModule {
};
exports.TransactionEngineModule = TransactionEngineModule;
exports.TransactionEngineModule = TransactionEngineModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            auth_module_1.AuthModule,
            wallets_module_1.WalletsModule,
            typeorm_1.TypeOrmModule.forFeature([transaction_entity_1.TransactionEntity, wallet_entity_1.WalletEntity]),
            microservices_1.ClientsModule.registerAsync([
                {
                    name: 'KAFKA_SERVICE',
                    imports: [config_1.ConfigModule],
                    inject: [config_1.ConfigService],
                    useFactory: (config) => (0, kafka_config_1.buildKafkaProducerOptions)(config),
                },
            ]),
        ],
        controllers: [transaction_engine_controller_1.TransactionEngineController],
        providers: [transaction_engine_service_1.TransactionEngineService],
        exports: [transaction_engine_service_1.TransactionEngineService],
    })
], TransactionEngineModule);
//# sourceMappingURL=transaction-engine.module.js.map