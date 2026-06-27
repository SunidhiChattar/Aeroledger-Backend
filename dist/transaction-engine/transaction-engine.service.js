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
var TransactionEngineService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionEngineService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const microservices_1 = require("@nestjs/microservices");
const typeorm_2 = require("typeorm");
const uuid_1 = require("uuid");
const transaction_entity_1 = require("../entities/transaction.entity");
const wallet_entity_1 = require("../entities/wallet.entity");
const enums_1 = require("../common/enums");
const wallets_service_1 = require("../wallets/wallets.service");
let TransactionEngineService = TransactionEngineService_1 = class TransactionEngineService {
    constructor(transactionRepo, walletRepo, walletsService, kafkaClient) {
        this.transactionRepo = transactionRepo;
        this.walletRepo = walletRepo;
        this.walletsService = walletsService;
        this.kafkaClient = kafkaClient;
        this.logger = new common_1.Logger(TransactionEngineService_1.name);
        this.kafkaConnected = false;
    }
    async onModuleInit() {
        if (!this.kafkaClient) {
            return;
        }
        try {
            await this.kafkaClient.connect();
            this.kafkaConnected = true;
            this.logger.log('Kafka producer connected');
        }
        catch (err) {
            this.logger.warn('Kafka unavailable — using synchronous ledger processing');
        }
    }
    async createTransaction(dto, userId) {
        if (dto.senderWalletId === dto.receiverWalletId) {
            throw new common_1.BadRequestException('Sender and receiver wallets must differ');
        }
        const sender = await this.walletRepo.findOne({ where: { id: dto.senderWalletId } });
        if (!sender || sender.userId !== userId) {
            throw new common_1.ForbiddenException('You do not own the sender wallet');
        }
        const receiver = await this.walletRepo.findOne({ where: { id: dto.receiverWalletId } });
        if (!receiver) {
            throw new common_1.NotFoundException('Receiver wallet not found');
        }
        if (sender.currency !== receiver.currency || sender.currency !== dto.currency.toUpperCase()) {
            throw new common_1.BadRequestException('All wallets must share the same currency');
        }
        const transaction = this.transactionRepo.create({
            id: (0, uuid_1.v4)(),
            senderWalletId: dto.senderWalletId,
            receiverWalletId: dto.receiverWalletId,
            amount: dto.amount,
            currency: dto.currency.toUpperCase(),
            status: enums_1.TransactionStatus.PENDING,
            idempotencyKey: dto.idempotencyKey ?? null,
            metadata: { initiatedBy: userId },
        });
        const saved = await this.transactionRepo.save(transaction);
        const event = this.buildEvent(saved);
        if (this.kafkaConnected && this.kafkaClient) {
            this.kafkaClient.emit(enums_1.KafkaTopic.TransactionCreated, event);
            this.logger.log(`Published ${enums_1.KafkaTopic.TransactionCreated} for tx ${saved.id}`);
        }
        await this.walletsService.applyTransactionEvent(event);
        return this.transactionRepo.findOneOrFail({ where: { id: saved.id } });
    }
    async findByUserId(userId) {
        const wallets = await this.walletRepo.find({ where: { userId } });
        const walletIds = wallets.map((w) => w.id);
        if (walletIds.length === 0) {
            return [];
        }
        return this.transactionRepo.find({
            where: [
                { senderWalletId: (0, typeorm_2.In)(walletIds) },
                { receiverWalletId: (0, typeorm_2.In)(walletIds) },
            ],
            order: { createdAt: 'DESC' },
            take: 100,
        });
    }
    async findAll(limit = 100) {
        return this.transactionRepo.find({
            order: { createdAt: 'DESC' },
            take: limit,
        });
    }
    buildEvent(saved) {
        return {
            eventType: 'transaction.created',
            transactionId: saved.id,
            senderWalletId: saved.senderWalletId,
            receiverWalletId: saved.receiverWalletId,
            amount: saved.amount,
            currency: saved.currency,
            idempotencyKey: saved.idempotencyKey,
            createdAt: saved.createdAt.toISOString(),
        };
    }
};
exports.TransactionEngineService = TransactionEngineService;
exports.TransactionEngineService = TransactionEngineService = TransactionEngineService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(transaction_entity_1.TransactionEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(wallet_entity_1.WalletEntity)),
    __param(3, (0, common_1.Optional)()),
    __param(3, (0, common_1.Inject)('KAFKA_SERVICE')),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        wallets_service_1.WalletsService,
        microservices_1.ClientKafka])
], TransactionEngineService);
//# sourceMappingURL=transaction-engine.service.js.map