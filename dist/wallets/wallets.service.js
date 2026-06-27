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
var WalletsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const wallet_entity_1 = require("../entities/wallet.entity");
const transaction_entity_1 = require("../entities/transaction.entity");
const enums_1 = require("../common/enums");
let WalletsService = WalletsService_1 = class WalletsService {
    constructor(walletRepo, transactionRepo, dataSource) {
        this.walletRepo = walletRepo;
        this.transactionRepo = transactionRepo;
        this.dataSource = dataSource;
        this.logger = new common_1.Logger(WalletsService_1.name);
    }
    async applyTransactionEvent(event) {
        await this.dataSource.transaction(async (manager) => {
            const txRepo = manager.getRepository(transaction_entity_1.TransactionEntity);
            const walletRepo = manager.getRepository(wallet_entity_1.WalletEntity);
            const transaction = await txRepo.findOne({
                where: { id: event.transactionId },
            });
            if (!transaction) {
                throw new common_1.NotFoundException(`Transaction ${event.transactionId} not found`);
            }
            if (transaction.status === enums_1.TransactionStatus.COMPLETED) {
                this.logger.warn(`Transaction ${event.transactionId} already completed — skipping`);
                return;
            }
            const sender = await walletRepo.findOne({
                where: { id: event.senderWalletId },
                lock: { mode: 'pessimistic_write' },
            });
            const receiver = await walletRepo.findOne({
                where: { id: event.receiverWalletId },
                lock: { mode: 'pessimistic_write' },
            });
            if (!sender || !receiver) {
                throw new common_1.NotFoundException('Sender or receiver wallet not found');
            }
            if (sender.currency !== event.currency || receiver.currency !== event.currency) {
                throw new common_1.BadRequestException('Currency mismatch between wallets and transaction');
            }
            const senderBalance = parseFloat(sender.balance);
            const amount = parseFloat(event.amount);
            if (senderBalance < amount) {
                await txRepo.update(event.transactionId, { status: enums_1.TransactionStatus.FAILED });
                throw new common_1.BadRequestException(`Insufficient balance on wallet ${sender.id}`);
            }
            const newSenderBalance = (senderBalance - amount).toFixed(4);
            const newReceiverBalance = (parseFloat(receiver.balance) + amount).toFixed(4);
            await walletRepo.update(sender.id, { balance: newSenderBalance });
            await walletRepo.update(receiver.id, { balance: newReceiverBalance });
            await txRepo.update(event.transactionId, { status: enums_1.TransactionStatus.COMPLETED });
            this.logger.log(`Applied ledger movement tx=${event.transactionId} amount=${event.amount} ${event.currency}`);
        });
    }
    findByUserId(userId) {
        return this.walletRepo.find({
            where: { userId },
            order: { currency: 'ASC' },
        });
    }
    async findByIdForUser(walletId, userId) {
        const wallet = await this.walletRepo.findOne({ where: { id: walletId } });
        if (!wallet) {
            throw new common_1.NotFoundException('Wallet not found');
        }
        if (wallet.userId !== userId) {
            throw new common_1.ForbiddenException('You do not own this wallet');
        }
        return wallet;
    }
    async createWallet(userId, dto) {
        const currency = dto.currency.toUpperCase();
        const existing = await this.walletRepo.findOne({ where: { userId, currency } });
        if (existing) {
            throw new common_1.ConflictException(`${currency} wallet already exists`);
        }
        const wallet = this.walletRepo.create({
            userId,
            currency,
            balance: '0.0000',
        });
        return this.walletRepo.save(wallet);
    }
    async getPortfolioSummary(userId) {
        const wallets = await this.findByUserId(userId);
        const priceMap = {
            BTC: 67250,
            ETH: 3450,
            USD: 1,
            AERO: 1.42,
        };
        const totalUsdEstimate = wallets.reduce((sum, w) => {
            const price = priceMap[w.currency] ?? 1;
            return sum + parseFloat(w.balance) * price;
        }, 0);
        return {
            totalWallets: wallets.length,
            balances: wallets,
            totalUsdEstimate: parseFloat(totalUsdEstimate.toFixed(2)),
        };
    }
};
exports.WalletsService = WalletsService;
exports.WalletsService = WalletsService = WalletsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(wallet_entity_1.WalletEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(transaction_entity_1.TransactionEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.DataSource])
], WalletsService);
//# sourceMappingURL=wallets.service.js.map