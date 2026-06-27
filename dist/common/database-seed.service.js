"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var DatabaseSeedService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseSeedService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const bcrypt = require("bcryptjs");
const user_entity_1 = require("../entities/user.entity");
const wallet_entity_1 = require("../entities/wallet.entity");
const enums_1 = require("../common/enums");
let DatabaseSeedService = DatabaseSeedService_1 = class DatabaseSeedService {
    constructor(userRepo, walletRepo) {
        this.userRepo = userRepo;
        this.walletRepo = walletRepo;
        this.logger = new common_1.Logger(DatabaseSeedService_1.name);
    }
    async onModuleInit() {
        await this.seedDemoUsers();
    }
    async seedDemoUsers() {
        const demos = [
            {
                email: 'trader@aeroledger.io',
                password: 'Password123!',
                role: enums_1.UserRole.Trader,
                kycStatus: enums_1.KycStatus.APPROVED,
                wallets: { BTC: '0.5420000', ETH: '12.5000', USD: '25000.0000', AERO: '1200.0000' },
            },
            {
                email: 'admin@aeroledger.io',
                password: 'Password123!',
                role: enums_1.UserRole.ComplianceAdmin,
                kycStatus: enums_1.KycStatus.APPROVED,
                wallets: { BTC: '1.0000000', ETH: '5.0000', USD: '50000.0000', AERO: '500.0000' },
            },
        ];
        for (const demo of demos) {
            const exists = await this.userRepo.findOne({ where: { email: demo.email } });
            if (exists) {
                continue;
            }
            const user = this.userRepo.create({
                email: demo.email,
                passwordHash: await bcrypt.hash(demo.password, 12),
                role: demo.role,
                kycStatus: demo.kycStatus,
            });
            const saved = await this.userRepo.save(user);
            for (const [currency, balance] of Object.entries(demo.wallets)) {
                await this.walletRepo.save(this.walletRepo.create({ userId: saved.id, currency, balance }));
            }
            this.logger.log(`Seeded demo user: ${demo.email}`);
        }
    }
};
exports.DatabaseSeedService = DatabaseSeedService;
exports.DatabaseSeedService = DatabaseSeedService = DatabaseSeedService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.UserEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(wallet_entity_1.WalletEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], DatabaseSeedService);
//# sourceMappingURL=database-seed.service.js.map