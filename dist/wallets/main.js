"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const microservices_1 = require("@nestjs/microservices");
const config_1 = require("@nestjs/config");
const common_1 = require("@nestjs/common");
const config_2 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const wallets_module_1 = require("./wallets.module");
const database_config_1 = require("../common/database.config");
let WalletsAppModule = class WalletsAppModule {
};
WalletsAppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_2.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_2.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: database_config_1.buildTypeOrmConfig,
            }),
            wallets_module_1.WalletsMicroserviceModule,
        ],
    })
], WalletsAppModule);
async function bootstrap() {
    const appContext = await core_1.NestFactory.createApplicationContext(WalletsAppModule);
    const config = appContext.get(config_1.ConfigService);
    await appContext.close();
    const app = await core_1.NestFactory.createMicroservice(WalletsAppModule, {
        transport: microservices_1.Transport.KAFKA,
        options: {
            client: {
                clientId: config.get('KAFKA_CLIENT_ID', 'aeroledger-wallets'),
                brokers: config.get('KAFKA_BROKERS', 'localhost:9092').split(','),
            },
            consumer: {
                groupId: config.get('KAFKA_WALLETS_GROUP', 'aeroledger-wallets'),
            },
        },
    });
    await app.listen();
    console.log('Wallets Microservice is listening on Kafka');
}
bootstrap();
//# sourceMappingURL=main.js.map