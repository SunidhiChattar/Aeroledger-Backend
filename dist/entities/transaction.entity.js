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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionEntity = void 0;
const typeorm_1 = require("typeorm");
const enums_1 = require("../common/enums");
const wallet_entity_1 = require("./wallet.entity");
let TransactionEntity = class TransactionEntity {
};
exports.TransactionEntity = TransactionEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], TransactionEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'sender_wallet_id', type: 'uuid' }),
    __metadata("design:type", String)
], TransactionEntity.prototype, "senderWalletId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => wallet_entity_1.WalletEntity, { onDelete: 'RESTRICT' }),
    (0, typeorm_1.JoinColumn)({ name: 'sender_wallet_id' }),
    __metadata("design:type", wallet_entity_1.WalletEntity)
], TransactionEntity.prototype, "senderWallet", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'receiver_wallet_id', type: 'uuid' }),
    __metadata("design:type", String)
], TransactionEntity.prototype, "receiverWalletId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => wallet_entity_1.WalletEntity, { onDelete: 'RESTRICT' }),
    (0, typeorm_1.JoinColumn)({ name: 'receiver_wallet_id' }),
    __metadata("design:type", wallet_entity_1.WalletEntity)
], TransactionEntity.prototype, "receiverWallet", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 18, scale: 4 }),
    __metadata("design:type", String)
], TransactionEntity.prototype, "amount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], TransactionEntity.prototype, "currency", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: enums_1.TransactionStatus,
        default: enums_1.TransactionStatus.PENDING,
    }),
    __metadata("design:type", String)
], TransactionEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'idempotency_key', type: 'varchar', length: 64, nullable: true, unique: true }),
    __metadata("design:type", Object)
], TransactionEntity.prototype, "idempotencyKey", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', default: {} }),
    __metadata("design:type", Object)
], TransactionEntity.prototype, "metadata", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at', type: 'timestamptz' }),
    __metadata("design:type", Date)
], TransactionEntity.prototype, "createdAt", void 0);
exports.TransactionEntity = TransactionEntity = __decorate([
    (0, typeorm_1.Entity)('transactions'),
    (0, typeorm_1.Index)('idx_transactions_sender_created', ['senderWalletId', 'createdAt']),
    (0, typeorm_1.Index)('idx_transactions_receiver_created', ['receiverWalletId', 'createdAt']),
    (0, typeorm_1.Index)('idx_transactions_status_created', ['status', 'createdAt']),
    (0, typeorm_1.Index)('idx_transactions_currency_created', ['currency', 'createdAt']),
    (0, typeorm_1.Index)('idx_transactions_sender_receiver_created', [
        'senderWalletId',
        'receiverWalletId',
        'createdAt',
    ])
], TransactionEntity);
//# sourceMappingURL=transaction.entity.js.map