"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const auth_module_1 = require("./auth/auth.module");
const transaction_engine_module_1 = require("./transaction-engine/transaction-engine.module");
const wallets_module_1 = require("./wallets/wallets.module");
const users_module_1 = require("./users/users.module");
const database_config_1 = require("./common/database.config");
const database_seed_service_1 = require("./common/database-seed.service");
const user_entity_1 = require("./entities/user.entity");
const wallet_entity_1 = require("./entities/wallet.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: database_config_1.buildTypeOrmConfig,
            }),
            typeorm_1.TypeOrmModule.forFeature([user_entity_1.UserEntity, wallet_entity_1.WalletEntity]),
            auth_module_1.AuthModule,
            transaction_engine_module_1.TransactionEngineModule,
            wallets_module_1.WalletsModule,
            users_module_1.UsersModule,
        ],
        providers: [database_seed_service_1.DatabaseSeedService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map